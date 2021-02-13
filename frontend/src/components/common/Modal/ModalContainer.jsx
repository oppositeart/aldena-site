import React from "react";
import Modal from "./Modal";
import {connect} from "react-redux";
import modalActionCreators from "../../../store/actionCreators/modalActionCreators";

const ModalContainer = (props) => {
    const {closeModal, afterCloseAnimModal, sendModal, ...passThroughProps} = props;
    const handleClose = (e) => {
        // Prevent multiply event triggering cause bubbling
        if (e.currentTarget === e.target) {
            closeModal();
        }
    }
    const handleAfterCloseAnim = (e) => {
        // Prevent multiply event triggering cause bubbling
        if (e.currentTarget === e.target) {
            afterCloseAnimModal();
        }
    }
    const handleSendForm = (values) => {
        sendModal(values);
    }

    return (
        <Modal handleClose={handleClose} handleAfterCloseAnim={handleAfterCloseAnim} handleSendForm={handleSendForm} {...passThroughProps} />
    );
}

const mapStateToProps = state => ({
    isOpen: state.modalReducer.isOpen,
    stage: state.modalReducer.stage,
    isSuccess: state.modalReducer.isSuccess,
    isPending: state.modalReducer.isPending
})

export default connect(
    mapStateToProps,
    {
        closeModal: modalActionCreators.closeModal,
        afterCloseAnimModal: modalActionCreators.afterCloseAnimModal,
        sendModal: modalActionCreators.sendModal
    }
)(ModalContainer);
