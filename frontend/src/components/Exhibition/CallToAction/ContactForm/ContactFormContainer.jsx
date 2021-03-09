import React from 'react';
import ContactForm from './ContactForm';
import {connect} from 'react-redux';
import formActionCreators from '../../../../store/actionCreators/formActionCreators';
import modalActionCreators from '../../../../store/actionCreators/modalActionCreators';

const ContactFormContainer = ({sendForm, isPending}) => {
    const handleOnSubmit = (values) => {
        // Passed callBack actions
        sendForm(values, [
            {
                action: modalActionCreators.nextModalStage
            },
            {
                action: modalActionCreators.openModal,
                value: 'Получить консультацию'
            }
        ]);
    }

    return (
        <ContactForm handleOnSubmit={handleOnSubmit} isPending={isPending} />
    );
}

const mapStateToProps = (state) => ({
    isPending: state.formReducer.isPending,
})

export default connect(
    mapStateToProps,
    {
        sendForm: formActionCreators.sendForm
    }
)(ContactFormContainer);
