import MODAL_ACTIONS from "../actions/modalActions";

const openModal = () => ({
    type: MODAL_ACTIONS.OPEN_MODAL
});
const closeModal = () => ({
    type: MODAL_ACTIONS.CLOSE_MODAL
})
const afterCloseAnimModal = () => ({
    type: MODAL_ACTIONS.AFTER_CLOSE_ANIM_MODAL
})
const sendModal = (payload) => ({
    type: MODAL_ACTIONS.SEND_MODAL,
    payload
})
const sendModalSuccess = () => ({
    type: MODAL_ACTIONS.SEND_MODAL_SUCCESS
});
const nextModalStage = () => ({
    type: MODAL_ACTIONS.NEXT_MODAL_STAGE
})

const modalActionCreators = {
    openModal,
    closeModal,
    afterCloseAnimModal,
    sendModal,
    sendModalSuccess,
    nextModalStage
}

export default modalActionCreators;
