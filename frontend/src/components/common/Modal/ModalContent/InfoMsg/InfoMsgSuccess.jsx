import InfoMsgWrapper from "./InfoMsgWrapper";
import React from "react";
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const InfoMsgSuccess = ({closeClickHandler}) => {
    return (
        <InfoMsgWrapper closeClickHandler={closeClickHandler}>
            <p>
                <FontAwesomeIcon icon={faCheck} size="sm" /> Спасибо, Ваш заказ оформлен!
            </p>
            <p>Менеджер свяжется с Вами для уточнения деталей.</p>
        </InfoMsgWrapper>
    );
}

export default InfoMsgSuccess;
