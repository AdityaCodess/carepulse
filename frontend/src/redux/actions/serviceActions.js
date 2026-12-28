import api from "../../services/api";

export const fetchServices = () => async (dispatch) => {
  dispatch({ type: "SERVICES_LOADING" });
  try {
    const { data } = await api.get("/services");
    dispatch({ type: "SERVICES_LOADED", payload: data.services || data });
  } catch (err) {
    const message = err.response?.data?.message || "Failed to load services.";
    dispatch({ type: "SERVICES_ERROR", payload: message });
  }
};