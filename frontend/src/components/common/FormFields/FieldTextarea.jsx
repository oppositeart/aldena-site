import React from 'react';
import s from './FormFields.module.scss';
import {Field} from 'react-final-form';

const FieldTextarea = ({addClassName, name, placeholder, maxLength}) => {
    return (
        <Field
            name={name}
        >
            {({input, meta}) => {
                let clName = (meta.error && meta.touched) ? s.inputError : s.input;
                if (addClassName) {
                    clName += ' ' + addClassName;
                }

                return (
                    <textarea {...input} className={clName} placeholder={placeholder} maxLength={maxLength}/>
                );
            }}
        </Field>
    );
}

export default FieldTextarea;
