import React from "react";
import modalActionCreators from "../store/actionCreators/modalActionCreators";
import {connect} from "react-redux";

const mapStateToProps = state => ({
    a: state.modalReducer.isOpen
});
const mapDispatchToProps = dispatch => ({
    openModal: () => dispatch(modalActionCreators.openModal())
});

export const withModal = (Component) => {
    const componentWithModal = (props) => {
        const {openModal, ...passThroughProps } = props;
        return <Component clickHandler={openModal} {...passThroughProps}/>
    }
    const componentWithModalState = connect(null, mapDispatchToProps)(componentWithModal);
    return componentWithModalState;
}
