import s from "./ContactForm.module.scss";
import React from "react";
import withStyleGreenBtn from "../../../../../hoc/withStyleGreenBtn/withStyleGreenBtn";
import {Field, Form} from "react-final-form";
import formatStringByPattern from "format-string-by-pattern";

const StyledGreenBtn = withStyleGreenBtn('button');

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const onSubmit = async values => {
    await sleep(300)
    window.alert(JSON.stringify(values, 0, 2))
}

const formatPhonePattern = (anyString) => {
    let onlyNumbers = anyString.replace(/[^\d]/g, '');

    const firstChar = onlyNumbers.charAt(0);
    if (firstChar && firstChar !== "3") {
        if (firstChar === "8") {
            onlyNumbers = "3" + onlyNumbers;
        }
        else {
            onlyNumbers = "38" + onlyNumbers;
        }
    }

    return formatStringByPattern ('+38(000)999-99-99', onlyNumbers);
};

const formatOnlyLetters = (anyString) => (
    anyString.replace(/[^a-zA-Zа-яА-Я]/g, '')
)

// Validators
const validateRequired = (value) => (value ? undefined : 'Заполните поле');
const validatePhone = (value) => (value && value.length === 17 ? undefined : 'Заполните поле');

const ContactForm = ({closeClickHandler}) => {
    return (
        <Form
            onSubmit={onSubmit}
            render={({handleSubmit, form, submitting, pristine}) => (
                <form className={s.content} onSubmit={handleSubmit}>
                    <p className={s.description}>
                        Оставьте заявку и наш менеджер свяжется с Вами для уточнения деталей заказа.
                    </p>
                    <Field
                        name="name"
                        parse={formatOnlyLetters}
                        validate={validateRequired}
                    >
                        {({ input, meta }) => {
                            const clName = (meta.error && meta.touched) ? s.inputError : s.input;
                            const plsHolder = (meta.error && meta.touched) ? "Введите Ваше имя*" : "Имя*";

                            return (
                                <>
                                    <input {...input} className={clName} type="text" placeholder={plsHolder} maxLength="30" />
                                </>
                            );
                        }}
                    </Field>
                    <Field
                        name="phone"
                        parse={value => formatPhonePattern(value)}
                        validate={validatePhone}
                    >
                        {({ input, meta }) => {
                            const clName = (meta.error && meta.touched) ? s.inputError : s.input;
                            const plsHolder = (meta.error && meta.touched) ? "Введите номер телефона*" : "Номер телефона*";

                            return (
                                <>
                                    <input {...input} className={clName} type="tel" placeholder={plsHolder} maxLength="17" />
                                </>
                            );
                        }}
                    </Field>
                    <StyledGreenBtn type="submit" disabled={submitting}>Продолжить</StyledGreenBtn>
                    <StyledGreenBtn type="button"
                                    className={s.btnTransp}
                                    onClick={e => {
                                        form.reset();
                                        closeClickHandler(e);
                                    }}
                                    aria-label="Закрыть диалоговое окно">Отмена
                    </StyledGreenBtn>
                </form>
            )}
        />
    );
}

export default ContactForm;
