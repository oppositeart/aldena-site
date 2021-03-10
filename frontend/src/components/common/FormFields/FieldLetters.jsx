import React from 'react';
import s from './FormFields.module.scss';
import {Field} from 'react-final-form';
import {required} from '../../../utils/validators/validators';
import {formatWithOnlyLetters} from '../../../utils/formatInputs/formatInputs';

const formatOnlyLetters = formatWithOnlyLetters;
const validateRequired = required;

const FieldLetters = ({addClassName, name, placeholder, maxLength}) => {
    return (
        <Field
            name={name}
            parse={formatOnlyLetters}
            validate={validateRequired}
        >
            {({input, meta}) => {
                let clName = (meta.error && meta.touched) ? s.inputError : s.input;
                if (addClassName) {
                    clName += ' ' + addClassName;
                }

                return (
                    <input {...input} className={clName} type='text' placeholder={placeholder} maxLength={maxLength}/>
                );
            }}
        </Field>
    );
}

export default FieldLetters;
