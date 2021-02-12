import {takeEvery, put, call} from "redux-saga/effects";
import modalActionCreators from "../actionCreators/modalActionCreators";
import MODAL_ACTIONS from "../actions/modalActions";
import {contactAPI} from "../../api/api";

// Worker
function* workerSendForm(action) {
    try {
        const response = yield call(contactAPI.sendData, action.payload.name, action.payload.phone);
        if (response.data && response.data.info && response.data.info === "success") {
            yield put(modalActionCreators.sendModalSuccess());
        }
    } catch (e) {
        console.log('API Response error');
    }
    yield put(modalActionCreators.nextModalStage());
}

// Watcher
function* sendFormSaga() {
    yield takeEvery(MODAL_ACTIONS.SEND_MODAL, workerSendForm);
}

export default sendFormSaga;
