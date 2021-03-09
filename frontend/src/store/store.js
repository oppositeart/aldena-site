import {combineReducers, createStore, compose, applyMiddleware} from "redux";
import modalReducer from "./reducers/modalReducer";
import createSagaMiddleware from "redux-saga";
import sendFormSaga from "./sagas/sendFormSaga";
import formReducer from './reducers/formReducer';

const reducers = combineReducers({
    modalReducer,
    formReducer
});

const sagaMiddleware = createSagaMiddleware();
const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
const store = createStore(reducers, composeEnhancers(applyMiddleware(sagaMiddleware)));
sagaMiddleware.run(sendFormSaga);

export default store;
