import React from 'react';
import {Field, Form} from 'react-final-form';
import {lengthSetup, required} from '../../../../utils/validators/validators';
import s from './ContactForm.module.scss';

const validateRequired = required;
const validateLength = lengthSetup(17);

const ContactForm = () => {
    return (
        <Form
            onSubmit={() => {}}
            render={({handleSubmit}) => (
                <form onSubmit={handleSubmit}>
                    <div className='row'>
                        <div className='col-lg-3 offset-lg-1'>
                            <Field
                                name='name'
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
                            <button type='submit' className={s.btnSubmit}>Получить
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
