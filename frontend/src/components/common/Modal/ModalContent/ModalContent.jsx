import React from "react";
import InfoMsgSuccess from "./InfoMsg/InfoMsgSuccess";
import InfoMsgFail from "./InfoMsg/InfoMsgFail";
import ContactForm from "./ContactForm/ContactForm";

const ModalContent = ({stage, isSuccess, handleClose, handleSendForm}) => {
    const displayContent = () => {
        if (stage < 1) {
            return <ContactForm handleClose={handleClose} handleSendForm={handleSendForm}/>
        } else if (isSuccess) {
            return <InfoMsgSuccess handleClose={handleClose}/>
        }
        return <InfoMsgFail handleClose={handleClose}/>
    }

    return (
        <main>
            {displayContent()}
        </main>
    );
}

export default ModalContent;
