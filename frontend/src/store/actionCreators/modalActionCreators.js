import MODAL_ACTIONS from "../actions/modalActions";

const openModal = () => {
    return {
        type: MODAL_ACTIONS.OPEN_MODAL
    }
}
const closeModal = () => ({
    type: MODAL_ACTIONS.CLOSE_MODAL
})

const modalActionCreators = {
    openModal,
    closeModal
}

export default modalActionCreators;
