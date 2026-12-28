import api from "../../services/api";
import { showToast } from "./authActions";

export const fetchAppointments = (year = "all") => async (dispatch) => {
  dispatch({ type: "APPOINTMENTS_LOADING" });
  try {
    const query = year && year !== "all" ? `?year=${year}` : "";
    const { data } = await api.get(`/appointments${query}`);
    dispatch({ type: "APPOINTMENTS_LOADED", payload: data.appointments || data });
  } catch (err) {
    const message = err.response?.data?.message || "Failed to load appointments.";
    dispatch({ type: "APPOINTMENTS_ERROR", payload: message });
  }
};

export const createAppointment = (formData) => async (dispatch) => {
  dispatch({ type: "APPOINTMENTS_LOADING" });
  try {
    const { data } = await api.post("/appointments", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    dispatch({ type: "APPOINTMENT_CREATED", payload: data.appointment || data });
    dispatch(showToast("success", "Appointment booked successfully."));
    return true;
  } catch (err) {
    const message = err.response?.data?.message || "Could not book appointment.";
    dispatch({ type: "APPOINTMENTS_ERROR", payload: message });
    dispatch(showToast("error", message));
    return false;
  }
};

export const setYearFilter = (year) => ({
  type: "APPOINTMENTS_YEAR_FILTER",
  payload: year,
});