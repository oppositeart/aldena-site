import createReducer from "../createReducer";
import MODAL_ACTIONS from "../actions/modalActions";

const initialState = {
    isOpen: false,
    stage: 0,
    send: {},
    isSuccess: false
}

const openModal = (state) => {
    return {
        ...state,
        isOpen: true
    }
}
const closeModal = (state) => {
    return initialState
}
const nextModalStage = (state) => {
    return {
        ...state,
        stage: state.stage + 1
    }
}
const sendModalSuccess = (state) => {
    return {
        ...state,
        isSuccess: true
    }
}

export default createReducer(initialState, {
    [MODAL_ACTIONS.OPEN_MODAL]: openModal,
    [MODAL_ACTIONS.CLOSE_MODAL]: closeModal,
    [MODAL_ACTIONS.NEXT_MODAL_STAGE]: nextModalStage,
    [MODAL_ACTIONS.SEND_MODAL_SUCCESS]: sendModalSuccess
});
