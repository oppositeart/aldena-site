// Styles
import s from "../Modal.module.scss";

import React from "react";
import InfoMsgSuccess from "./InfoMsg/InfoMsgSuccess";
import InfoMsgFail from "./InfoMsg/InfoMsgFail";
import ContactForm from "./ContactForm/ContactForm";

const ModalContent = ({closeClickHandler}) => {
    return (
        <main className={s.content} id="modal-1-content">
            <ContactForm closeClickHandler={closeClickHandler}/>
            {/*<InfoMsgSuccess closeClickHandler={closeClickHandler}/>*/}
            {/*<InfoMsgFail closeClickHandler={closeClickHandler}/>*/}
        </main>
    );
}

export default ModalContent;
