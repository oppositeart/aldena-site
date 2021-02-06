import React from "react";
import s from "./ContactForm.module.scss";

const ContactForm = ({closeClickHandler}) => {
    return (
        <div>
            <p className={s.description}>
                Оставьте заявку и наш менеджер свяжется с Вами для уточнения деталей заказа.
            </p>
            <input className={s.input} type="text" id="order-name" placeholder="Имя*"
                   maxLength="30" data-validation-failed="Введите имя*" />
            <input className={s.input} type="tel" id="order-phone"
                   placeholder="Номер телефона*" maxLength="17"
                   data-validation-failed="Введите номер телефона*" />
            <button className={s.btnNext}>Продолжить</button>
            <button className={s.btn} onClick={closeClickHandler}
                    aria-label="Close this dialog window">Отмена
            </button>
        </div>
    );
}

export default ContactForm;
