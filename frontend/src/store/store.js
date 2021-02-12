import {combineReducers, createStore, compose, applyMiddleware} from "redux";
import modalReducer from "./reducers/modalReducer";
import createSagaMiddleware from "redux-saga";
import {watchSendForm} from "./sagas/sendFormSaga";

const reducers = combineReducers({
    modalReducer
});

const sagaMiddleware = createSagaMiddleware();
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(reducers, composeEnhancers(applyMiddleware(sagaMiddleware)));
sagaMiddleware.run(watchSendForm);

export default store;
