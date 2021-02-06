import s from "./ContactForm.module.scss";
import React from "react";
import withStyleGreenBtn from "../../../../../hoc/withStyleGreenBtn/withStyleGreenBtn";

const StyledGreenBtn = withStyleGreenBtn('button');

const ContactForm = ({closeClickHandler}) => {
    return (
        <div className={s.content}>
            <p className={s.description}>
                Оставьте заявку и наш менеджер свяжется с Вами для уточнения деталей заказа.
            </p>
            <input className={s.input} type="text" id="order-name" placeholder="Имя*"
                   maxLength="30" data-validation-failed="Введите имя*" />
            <input className={s.input} type="tel" id="order-phone"
                   placeholder="Номер телефона*" maxLength="17"
                   data-validation-failed="Введите номер телефона*" />
            <StyledGreenBtn>Продолжить</StyledGreenBtn>
            <StyledGreenBtn className={s.btnTransp} onClick={closeClickHandler}
                    aria-label="Закрыть диалоговое окно">Отмена
            </StyledGreenBtn>
        </div>
    );
}

export default ContactForm;
