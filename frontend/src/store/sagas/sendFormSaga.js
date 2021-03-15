import {takeEvery, put, call} from "redux-saga/effects";
import {contactAPI} from "../../api/api";
import FORM_ACTIONS from '../actions/formActions';
import formActionCreators from '../actionCreators/formActionCreators';

// Worker
function* workerSendForm(action) {
    let isSuccess = false;

    try {
        const response = yield call(contactAPI.sendData, action.payload.name, action.payload.phone, action.payload.square, action.payload.message);
        if (response.data && response.data.info && response.data.info === "success") {
            isSuccess = true;
        }
    } catch (e) {
        console.log('API Response error');
    }
    yield put(formActionCreators.responseResult(isSuccess));

    // Сonsistently execute actions from actionCreatorsList
    yield* action.actionCreatorsList.map(ac => {
        return put(ac.action(ac.value && ac.value));
    });
}

// Watcher
function* sendFormSaga() {
    yield takeEvery(FORM_ACTIONS.SEND, workerSendForm);
}

export default sendFormSaga;
