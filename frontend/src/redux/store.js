import { legacy_createStore as createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import authReducer from "./reducers/authReducer";
import appointmentReducer from "./reducers/appointmentReducer";
import serviceReducer from "./reducers/serviceReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  appointments: appointmentReducer,
  services: serviceReducer,
});

const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;