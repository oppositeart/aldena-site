import React from 'react';
import s from './FormFields.module.scss';
import {Field} from 'react-final-form';
import {lengthSetup} from '../../../utils/validators/validators';
import {formatWithPhonePattern} from '../../../utils/formatInputs/formatInputs';

const formatPhonePattern = formatWithPhonePattern;

const FieldPhone = ({addClassName, name, placeholder, maxLength}) => {
    const validateLength = lengthSetup(maxLength);

    return (
        <Field
            name={name}
            parse={formatPhonePattern}
            validate={validateLength}
        >
            {({input, meta}) => {
                let clName = (meta.error && meta.touched) ? s.inputError : s.input;
                if (addClassName) {
                    clName += ' ' + addClassName;
                }

                return (
                    <input {...input} className={clName} type='tel' placeholder={placeholder} maxLength={maxLength}/>
                );
            }}
        </Field>
    );
}

export default FieldPhone;
