import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import Signup from "../pages/Signup";
import api from "../services/api";

vi.mock("../services/api", () => ({
  default: {
    post: vi.fn(),
  },
}));

const mockAuthReducer = (
  state = { user: null, token: null, loading: false },
  action
) => state;

const renderSignup = () => {
  const store = createStore(
    combineReducers({ auth: mockAuthReducer }),
    applyMiddleware(thunk)
  );

  return render(
    <Provider store={store}>
      <GoogleOAuthProvider clientId="test-client-id">
        <MemoryRouter>
          <Signup />
        </MemoryRouter>
      </GoogleOAuthProvider>
    </Provider>
  );
};

describe("Signup Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders patient-only signup form without Doctor toggle", () => {
    renderSignup();
    expect(screen.getByText(/create your account/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /doctor/i })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: /send verification code/i })).toBeInTheDocument();
  });

  test("transitions to OTP verification step after sending code", async () => {
    api.post.mockResolvedValueOnce({ data: { message: "OTP sent successfully." } });

    renderSignup();

    fireEvent.change(screen.getByPlaceholderText(/aditya bhalla/i), {
      target: { value: "Riya Sharma" },
    });
    fireEvent.change(screen.getByPlaceholderText(/\+91 98765 43210/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
      target: { value: "riya@example.com" },
    });
    fireEvent.change(
  screen.getByPlaceholderText(/min 8 chars, 1 uppercase, 1 number/i),
  { target: { value: "Secret@123" } }
);
fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
  target: { value: "Secret@123" },
});

    fireEvent.click(screen.getByRole("button", { name: /send verification code/i }));

    await waitFor(() => {
      expect(api.post).toHaveBeenCalledWith("/auth/send-otp", {
        email: "riya@example.com",
      });
      expect(screen.getByPlaceholderText("123456")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: /verify & create account/i })).toBeDisabled();
    });
  });

  test("allows going back from OTP step to edit details", async () => {
    api.post.mockResolvedValueOnce({ data: { message: "OTP sent successfully." } });

    renderSignup();

    fireEvent.change(screen.getByPlaceholderText(/aditya bhalla/i), {
      target: { value: "Riya Sharma" },
    });
    fireEvent.change(screen.getByPlaceholderText(/\+91 98765 43210/i), {
      target: { value: "+91 98765 43210" },
    });
    fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
      target: { value: "riya@example.com" },
    });
    fireEvent.change(
  screen.getByPlaceholderText(/min 8 chars, 1 uppercase, 1 number/i),
  { target: { value: "Secret@123" } }
);
fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
  target: { value: "Secret@123" },
});
    fireEvent.click(screen.getByRole("button", { name: /send verification code/i }));

    const backBtn = await screen.findByText(/edit details/i);
    fireEvent.click(backBtn);

    expect(screen.getByRole("button", { name: /send verification code/i })).toBeInTheDocument();
  });
});