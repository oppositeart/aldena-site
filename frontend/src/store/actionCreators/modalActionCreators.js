import MODAL_ACTIONS from "../actions/modalActions";

const openModal = (header, extraField) => ({
    type: MODAL_ACTIONS.OPEN_MODAL,
    header,
    extraField
})
const closeModal = () => ({
    type: MODAL_ACTIONS.CLOSE_MODAL
})
const afterCloseAnimModal = () => ({
    type: MODAL_ACTIONS.AFTER_CLOSE_ANIM_MODAL
})
const nextModalStage = () => ({
    type: MODAL_ACTIONS.NEXT_MODAL_STAGE
})

const modalActionCreators = {
    openModal,
    closeModal,
    afterCloseAnimModal,
    nextModalStage
}

export default modalActionCreators;
