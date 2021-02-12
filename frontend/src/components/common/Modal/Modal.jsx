// Styles
import s from "./Modal.module.scss";

import React, {useEffect, useRef} from "react";
import MicroModal from "micromodal";
import ModalContent from "./ModalContent/ModalContent";

const usePrevious = value => {
    const ref = useRef();
    useEffect(() => {
        ref.current = value;
    });
    return ref.current;
}

const Modal = ({isOpen, stage, isSuccess, handleClose, handleSendForm}) => {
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
            <div className={s.micromodal__overlay} tabIndex="-1" onClick={handleClose}>
                <div className={s.micromodal__container} role="dialog" aria-modal="true" aria-labelledby="modal-1-title">
                    <header className={s.header}>
                        <h2 className={s.header__title} id="modal-1-title">
                            Оформление заявки
                        </h2>
                        <button className={s.closeBtn} aria-label="Close modal" onClick={handleClose}></button>
                    </header>
                    <ModalContent stage={stage} isSuccess={isSuccess} handleClose={handleClose} handleSendForm={handleSendForm} />
                </div>
            </div>
        </div>
    );
}

export default Modal;
