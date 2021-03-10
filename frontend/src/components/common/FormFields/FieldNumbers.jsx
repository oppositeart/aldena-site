import React from 'react';
import s from './FormFields.module.scss';
import {Field} from 'react-final-form';
import {formatWithOnlyNumbers} from '../../../utils/formatInputs/formatInputs';

const formatOnlyNumbers = formatWithOnlyNumbers;

const FieldNumbers = ({addClassName, name, placeholder, maxLength}) => {
    return (
        <Field
            name={name}
            parse={formatOnlyNumbers}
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

export default FieldNumbers;
