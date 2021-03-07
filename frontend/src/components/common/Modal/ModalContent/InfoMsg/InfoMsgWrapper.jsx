import s from "./InfoMsg.module.scss";
import React from "react";

const InfoMsgWrapper = ({handleClose, children}) => {
    return (
        <div className={s.info} aria-hidden="true">
            <div className={s.description}>
                {children}
            </div>
            <button className={s.btn} onClick={handleClose}>Вернуться к сайту</button>
        </div>
    );
}

export default InfoMsgWrapper;
