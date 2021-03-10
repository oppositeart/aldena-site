import React, {useState} from 'react';
import {connect} from 'react-redux';
import formActionCreators from '../../store/actionCreators/formActionCreators';
import modalActionCreators from '../../store/actionCreators/modalActionCreators';
import {Form} from 'react-final-form';

const withContactForm = (Component) => {
    const mapStateToProps = (state) => ({
        isPending: state.formReducer.isPending,
    })

    const ComponentWithContactForm = (props) => {
        const {sendForm, isPending, ...passThroughProps } = props;
        const [modalHeader, setModalHeader] = useState('');

        const handleOnSubmit = (values) => {
            // Passed callBack actions
            sendForm(values, [
                {
                    action: modalActionCreators.nextModalStage
                },
                {
                    action: modalActionCreators.openModal,
                    value: modalHeader
                }
            ]);
        }

        return (
            <Form
                onSubmit={handleOnSubmit}
                render={({handleSubmit}) => {
                    return <Component handleSubmit={handleSubmit} isPending={isPending} setModalHeader={setModalHeader} {...passThroughProps}/>
                }}
            />
        );
    }

    return connect(
        mapStateToProps,
        {
            sendForm: formActionCreators.sendForm
        }
    )(ComponentWithContactForm);
}

export default withContactForm;
