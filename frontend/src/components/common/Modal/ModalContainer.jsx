import React from "react";
import Modal from "./Modal";
import {connect} from "react-redux";
import modalActionCreators from "../../../store/actionCreators/modalActionCreators";
import formActionCreators from '../../../store/actionCreators/formActionCreators';

const ModalContainer = (props) => {
    const {extraField, closeModal, afterCloseAnimModal, sendForm, ...passThroughProps} = props;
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
        sendForm({...values, ...extraField}, [
            {action: modalActionCreators.nextModalStage}
        ]);
    }

    return (
        <Modal handleClose={handleClose} handleAfterCloseAnim={handleAfterCloseAnim} handleSendForm={handleSendForm} {...passThroughProps} />
    );
}

const mapStateToProps = state => ({
    isOpen: state.modalReducer.isOpen,
    stage: state.modalReducer.stage,
    header: state.modalReducer.header,
    extraField: state.modalReducer.extraField,
    isSuccess: state.formReducer.isSuccess,
    isPending: state.formReducer.isPending
})

export default connect(
    mapStateToProps,
    {
        closeModal: modalActionCreators.closeModal,
        afterCloseAnimModal: modalActionCreators.afterCloseAnimModal,
        sendForm: formActionCreators.sendForm
    }
)(ModalContainer);
