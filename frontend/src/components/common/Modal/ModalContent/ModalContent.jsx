// Styles
import s from "../Modal.module.scss";

import React from "react";
import MsgForm from "./MsgForm/MsgForm";

const ModalContent = ({closeClickHandler}) => {
    return (
        <main className={s.content} id="modal-1-content">
            <div className={s.formInputs}>
                <p className={s.formInputs__title}>
                    Оставьте заявку и наш менеджер свяжется с Вами для уточнения деталей заказа.
                </p>
                {/*<input type="text" className="modal__input" id="order-name" placeholder="Имя*"*/}
                {/*       maxLength="30" data-validation-failed="Введите имя*" />*/}
                {/*    <input type="tel" className="modal__input" id="order-phone"*/}
                {/*           placeholder="Номер телефона*" maxLength="17"*/}
                {/*           data-validation-failed="Введите номер телефона*" />*/}
                {/*        <button className="modal__btn modal__btn-order">Продолжить</button>*/}
                {/*        <button className="modal__btn" onClick={closeClickHandler}*/}
                {/*                aria-label="Close this dialog window">Отмена*/}
                {/*        </button>*/}
            </div>
            <MsgForm closeClickHandler={closeClickHandler}/>
            <div className={`${s.form} modal__form-failed modal__form-hidden`} aria-hidden="true">
                <div className="modal__description-status">
                    <p>
                        <i className='fa fa-wrench'></i> Ошибка соединения с сервером...
                    </p>
                    <p>
                        Попробуйте обновить страницу, и повторить заказ.
                    </p>
                </div>
                <button className="modal__btn modal__btn-primary" onClick={closeClickHandler}>Вернуться к сайту
                </button>
            </div>
        </main>
    );
}

export default ModalContent;
