import React from 'react';
import {Field, Form} from 'react-final-form';
import {lengthSetup, required} from '../../../../utils/validators/validators';
import s from './ContactForm.module.scss';
import {formatWithOnlyLetters, formatWithPhonePattern} from '../../../../utils/formatInputs/formatInputs';

// Format inputs
const formatPhonePattern = formatWithPhonePattern;
const formatOnlyLetters = formatWithOnlyLetters;

// Validators
const validateRequired = required;
const validateLength = lengthSetup(17);

const ContactForm = ({handleOnSubmit, isPending}) => {
    return (
        <Form
            onSubmit={handleOnSubmit}
            render={({handleSubmit}) => (
                <form onSubmit={handleSubmit}>
                    <div className='row'>
                        <div className='col-lg-3 offset-lg-1'>
                            <Field
                                name='name'
                                parse={formatOnlyLetters}
                                validate={validateRequired}
                            >
                                {({input, meta}) => {
                                    const clName = (meta.error && meta.touched) ? s.inputError : s.input;

                                    return (
                                        <input {...input} className={clName} type='text' placeholder='Введите Ваше Имя*' maxLength='30'/>
                                    );
                                }}
                            </Field>
                        </div>
                        <div className='col-lg-3'>
                            <Field
                                name='phone'
                                parse={formatPhonePattern}
                                validate={validateLength}
                            >
                                {({input, meta}) => {
                                    const clName = (meta.error && meta.touched) ? s.inputError : s.input;

                                    return (
                                        <input {...input} className={clName} type='tel' placeholder='Введите номер телефона*' maxLength='17'/>
                                    );
                                }}
                            </Field>
                        </div>
                        <div className='col-lg-4'>
                            <button type='submit' className={s.btnSubmit} disabled={isPending}>Получить
                                консультацию
                            </button>
                        </div>
                    </div>
                </form>
            )}
        />
    );
}

export default ContactForm;
