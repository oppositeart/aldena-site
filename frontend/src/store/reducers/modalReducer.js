import createReducer from "../createReducer";
import MODAL_ACTIONS from "../actions/modalActions";

const openModal = (state, action) => {
    return {
        ...state,
        isOpen: true
    }
}
const closeModal = (state, action) => {
    return {
        ...state,
        isOpen: false
    }
}

export default createReducer({isOpen: false}, {
    [MODAL_ACTIONS.OPEN_MODAL]: openModal,
    [MODAL_ACTIONS.CLOSE_MODAL]: closeModal
});
