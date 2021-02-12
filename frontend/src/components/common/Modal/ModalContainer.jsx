import React from "react";
import Modal from "./Modal";
import {connect} from "react-redux";
import modalActionCreators from "../../../store/actionCreators/modalActionCreators";

const ModalContainer = ({isOpen, stage, isSuccess, closeModal, sendModal}) => {
    const closeHandler = (e) => {
        // Prevent multiply event triggering cause bubbling
        if (e.currentTarget === e.target) {
            closeModal();
        }
    }
    const handleSendForm = (values) => {
        sendModal(values);
    }

    return (
        <Modal isOpen={isOpen} stage={stage} isSuccess={isSuccess} handleClose={closeHandler} handleSendForm={handleSendForm} />
    );
}

const mapStateToProps = state => ({
    isOpen: state.modalReducer.isOpen,
    stage: state.modalReducer.stage,
    isSuccess: state.modalReducer.isSuccess
})

export default connect(
    mapStateToProps,
    {
        closeModal: modalActionCreators.closeModal,
        sendModal: modalActionCreators.sendModal
    }
)(ModalContainer);
