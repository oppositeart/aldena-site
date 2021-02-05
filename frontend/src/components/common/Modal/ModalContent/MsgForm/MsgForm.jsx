// Styles
import s from "../../Modal.module.scss";

import React from "react";

const MsgForm = ({closeClickHandler}) => {
    return (
        <div className={`${s.form} modal__form-success modal__form-hidden`} aria-hidden="true">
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
    );
}

export default MsgForm;
