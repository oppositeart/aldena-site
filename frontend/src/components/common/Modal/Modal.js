// Styles
import s from "./Modal.module.scss";

import React, {useEffect, useRef} from "react";
import MicroModal from "micromodal";

const usePrevious = value => {
    const ref = useRef();
    useEffect(() => {
        ref.current = value;
    });
    return ref.current;
}

const Modal = ({isOpen, closeClickHandler}) => {
    const showModal = () => {
        MicroModal.show("modal-sale", {
            openClass: s.open
        });
    }
    const closeModal = () => {
        MicroModal.close("modal-sale");
    }

    const prevProps = usePrevious(isOpen);

    useEffect(() => {
        if (prevProps !== undefined) {
            if (isOpen && prevProps !== isOpen) {
                showModal();
            }
            if (!isOpen && prevProps !== isOpen) {
                closeModal();
            }
        }
    }, [isOpen]);

    return (
        <div className={s.micromodal} id="modal-sale" aria-hidden="true">
            <div className="modal__overlay" tabIndex="-1" onClick={closeClickHandler}>
                <div className="modal__container" role="dialog" aria-modal="true" aria-labelledby="modal-1-title">
                    <header className="modal__header">
                        <h2 className="modal__title" id="modal-1-title">
                            Оформление заявки
                        </h2>
                        <button className="modal__close" aria-label="Close modal" onClick={closeClickHandler}></button>
                    </header>
                    <main className="modal__content" id="modal-1-content">
                        <div className="modal__form-inputs">
                            <p className="modal__description">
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
                        <div className="modal__form modal__form-success modal__form-hidden" aria-hidden="true">
                            <div className="modal__description-status">
                                <p>
                                    <i className='fa fa-check'></i> Спасибо, Ваш заказ оформлен!
                                </p>
                                <p>
                                    Менеджер свяжется с Вами для уточнения деталей.
                                </p>
                            </div>
                            <button className="modal__btn modal__btn-primary" onClick={closeClickHandler}>Вернуться к сайту
                            </button>
                        </div>
                        <div className="modal__form modal__form-failed modal__form-hidden" aria-hidden="true">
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
                </div>
            </div>
        </div>
    );
}

export default Modal;
