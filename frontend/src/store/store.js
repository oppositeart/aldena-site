import {combineReducers, createStore, compose} from "redux";
import modalReducer from "./reducers/modalReducer";

const reducers = combineReducers({
    modalReducer
});

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(reducers, composeEnhancers());

export default store;
