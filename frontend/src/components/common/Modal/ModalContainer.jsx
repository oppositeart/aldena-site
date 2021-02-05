import React, { useEffect } from "react";
import Modal from "./Modal";
import {connect} from "react-redux";
import modalActionCreators from "../../../store/actionCreators/modalActionCreators";

const ModalContainer = ({isOpen, closeModal}) => {
    const closeClickHandler = (e) => {
        // Prevent multiply event triggering cause bubbling
        if (e.currentTarget === e.target) {
            closeModal();
        }
    }
    return (
        <Modal isOpen={isOpen} closeClickHandler={closeClickHandler} />
    );
}

const mapStateToProps = state => ({
    isOpen: state.modalReducer.isOpen
});
const mapDispatchToProps = dispatch => ({
    closeModal: () => dispatch(modalActionCreators.closeModal())
});

export default connect(mapStateToProps, mapDispatchToProps)(ModalContainer);
