import createReducer from "../createReducer";
import MODAL_ACTIONS from "../actions/modalActions";

const initialState = {
    isOpen: false,
    stage: 0,
    send: {},
    isSuccess: false,
    isPending: false
}

const openModal = (state) => {
    return {
        ...state,
        isOpen: true
    }
}
const closeModal = (state) => {
    return {
        ...initialState,
        stage: state.stage
    }
}
const afterCloseAnimModal = (state) => {
    return {
        ...state,
        stage: initialState.stage
    }
}
const sendModal = (state) => {
    return {
        ...state,
        isPending: true
    }
}
const sendModalSuccess = (state) => {
    return {
        ...state,
        isSuccess: true,
        isPending: false
    }
}
const nextModalStage = (state) => {
    return {
        ...state,
        stage: state.stage + 1,
        isPending: false
    }
}

export default createReducer(initialState, {
    [MODAL_ACTIONS.OPEN_MODAL]: openModal,
    [MODAL_ACTIONS.CLOSE_MODAL]: closeModal,
    [MODAL_ACTIONS.AFTER_CLOSE_ANIM_MODAL]: afterCloseAnimModal,
    [MODAL_ACTIONS.SEND_MODAL]: sendModal,
    [MODAL_ACTIONS.SEND_MODAL_SUCCESS]: sendModalSuccess,
    [MODAL_ACTIONS.NEXT_MODAL_STAGE]: nextModalStage
});
