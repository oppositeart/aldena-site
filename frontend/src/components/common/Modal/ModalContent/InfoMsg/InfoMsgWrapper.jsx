import s from "./InfoMsg.module.scss";
import React from "react";
import withStyleGreenBtn from "../../../../../hoc/withStyleGreenBtn/withStyleGreenBtn";

const StyledGreenBtn = withStyleGreenBtn('button');

const InfoMsgWrapper = ({handleClose, children}) => {
    return (
        <div className={s.info} aria-hidden="true">
            <div className={s.description}>
                {children}
            </div>
            <StyledGreenBtn className={s.btn} onClick={handleClose}>Вернуться к сайту
            </StyledGreenBtn>
        </div>
    );
}

export default InfoMsgWrapper;
