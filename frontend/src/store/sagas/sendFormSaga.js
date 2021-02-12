import {takeEvery, put, call} from "redux-saga/effects";
import modalActionCreators from "../actionCreators/modalActionCreators";
import MODAL_ACTIONS from "../actions/modalActions";
import {contactAPI} from "../../api/api";

function* workerSendForm(action) {
    const response = yield call(contactAPI.sendData(action.payload.name, action.payload.phone));
    console.log(response);
    if (response) {
        yield put(modalActionCreators.sendModalSuccess());
    }
    yield put(modalActionCreators.nextModalStage());
}

export function* watchSendForm() {
    yield takeEvery(MODAL_ACTIONS.SEND_MODAL, workerSendForm);
}
