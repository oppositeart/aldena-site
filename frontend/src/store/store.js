import {combineReducers, createStore, compose, applyMiddleware} from "redux";
import modalReducer from "./reducers/modalReducer";
import createSagaMiddleware from "redux-saga";
import sendFormSaga from "./sagas/sendFormSaga";
import formReducer from './reducers/formReducer';
import galleryReducer from './reducers/galleryReducer';
import photoSwipeReducer from './reducers/photoSwipeReducer';
import exhibitionReducer from './reducers/exhibitionReducer';

const reducers = combineReducers({
    modalReducer,
    formReducer,
    galleryReducer,
    photoSwipeReducer,
    exhibitionReducer
});

const sagaMiddleware = createSagaMiddleware();
const composeEnhancers = (process.env.NODE_ENV === 'development' && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) || compose;
const store = createStore(reducers, composeEnhancers(applyMiddleware(sagaMiddleware)));
sagaMiddleware.run(sendFormSaga);

export default store;
