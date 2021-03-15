import React from "react";
import modalActionCreators from "../../store/actionCreators/modalActionCreators";
import {connect} from "react-redux";

const mapDispatchToProps = dispatch => ({
    openModal: (header, extraField) => dispatch(modalActionCreators.openModal(header, extraField))
});

export const withModal = (Component) => {
    const componentWithModal = (props) => {
        const {extraField, openModal, children, ...passThroughProps } = props;
        const handleClick = () => {
            openModal(null, extraField);
        }
        return <Component onClick={handleClick} {...passThroughProps}>{children}</Component>
    }
    const componentWithModalState = connect(null, mapDispatchToProps)(componentWithModal);
    return componentWithModalState;
}
