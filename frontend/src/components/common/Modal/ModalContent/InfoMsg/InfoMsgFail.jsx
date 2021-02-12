import InfoMsgWrapper from "./InfoMsgWrapper";
import React from "react";
import {faWrench} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const InfoMsgFail = (props) => {
    return (
        <InfoMsgWrapper {...props}>
            <p>
                <FontAwesomeIcon icon={faWrench} size="sm" /> Ошибка соединения с сервером...
            </p>
            <p>Попробуйте обновить страницу, и повторить заказ.</p>
        </InfoMsgWrapper>
    );
}

export default InfoMsgFail;
