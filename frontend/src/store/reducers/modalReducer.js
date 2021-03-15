import createReducer from "../createReducer";
import MODAL_ACTIONS from "../actions/modalActions";

const initialState = {
    isOpen: false,
    stage: 0,
    header: 'Оформление заявки',
    extraField: {}
}

const openModal = (state, action) => {
    return {
        ...state,
        isOpen: true,
        header: action.header ? action.header : initialState.header,
        extraField: action.extraField ? {...state.extraField, ...action.extraField} : initialState.extraField
    }
}
const closeModal = (state) => {
    return {
        ...state,
        isOpen: false
    }
}
const afterCloseAnimModal = (state) => {
    return {
        ...initialState
    }
}
const nextModalStage = (state) => {
    return {
        ...state,
        stage: state.stage + 1
    }
}

export default createReducer(initialState, {
    [MODAL_ACTIONS.OPEN_MODAL]: openModal,
    [MODAL_ACTIONS.CLOSE_MODAL]: closeModal,
    [MODAL_ACTIONS.AFTER_CLOSE_ANIM_MODAL]: afterCloseAnimModal,
    [MODAL_ACTIONS.NEXT_MODAL_STAGE]: nextModalStage
});
