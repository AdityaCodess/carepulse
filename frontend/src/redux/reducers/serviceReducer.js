const initialState = {
  items: [],
  loading: false,
  error: null,
};

export default function serviceReducer(state = initialState, action) {
  switch (action.type) {
    case "SERVICES_LOADING":
      return { ...state, loading: true, error: null };
    case "SERVICES_LOADED":
      return { ...state, loading: false, items: action.payload, error: null };
    case "SERVICES_ERROR":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}