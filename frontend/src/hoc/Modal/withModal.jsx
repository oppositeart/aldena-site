import React from "react";
import modalActionCreators from "../../store/actionCreators/modalActionCreators";
import {connect} from "react-redux";

const mapDispatchToProps = dispatch => ({
    openModal: () => dispatch(modalActionCreators.openModal())
});

export const withModal = (Component) => {
    const componentWithModal = (props) => {
        const {openModal, children, ...passThroughProps } = props;
        return <Component onClick={openModal} {...passThroughProps}>{children}</Component>
    }
    const componentWithModalState = connect(null, mapDispatchToProps)(componentWithModal);
    return componentWithModalState;
}
