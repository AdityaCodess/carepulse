const initialState = {
  items: [],
  loading: false,
  error: null,
  selectedYear: "all",
};

export default function appointmentReducer(state = initialState, action) {
  switch (action.type) {
    case "APPOINTMENTS_LOADING":
      return { ...state, loading: true, error: null };
    case "APPOINTMENTS_LOADED":
      return { ...state, loading: false, items: action.payload, error: null };
    case "APPOINTMENT_CREATED":
      return {
        ...state,
        loading: false,
        items: [action.payload, ...state.items],
        error: null,
      };
    case "APPOINTMENTS_YEAR_FILTER":
      return { ...state, selectedYear: action.payload };
    case "APPOINTMENTS_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}