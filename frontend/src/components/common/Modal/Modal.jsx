// Styles
import s from "./Modal.module.scss";

import React, {useEffect, useRef} from "react";
import MicroModal from "micromodal";
import ModalContent from "./ModalContent/ModalContent";

const usePrevious = value => {
    const ref = useRef(null);
    useEffect(() => {
        ref.current = value;
    });
    return ref.current;
}

const Modal = (props) => {
    const {isOpen, handleClose, handleAfterCloseAnim, header, ...passThroughProps} = props;
    const modalId = "micromodal";

    // Use miromodal API
    const showModal = () => {
        MicroModal.show(modalId, {
            openClass: s.open,
            awaitCloseAnimation: true,
        });
    }
    const closeModal = () => {
        MicroModal.close(modalId);
    }

    const prevProps = usePrevious(isOpen);

    useEffect(() => {
        if (prevProps !== null) {
            if (isOpen && prevProps !== isOpen) {
                showModal();
            }
            if (!isOpen && prevProps !== isOpen) {
                closeModal();
            }
        }
    }, [isOpen, prevProps]);

    return (
        // Added onAnimationEnd event handler when window start to closing to prevent changes of window stage before it completely disappear
        <div className={s.micromodal} id={modalId} aria-hidden="true">
            <div className={s.micromodal__overlay} tabIndex="-1" onClick={handleClose} {...(!isOpen && {onAnimationEnd: handleAfterCloseAnim})}>
                <div className={s.micromodal__container} role="dialog" aria-modal="true" aria-labelledby="modal-1-title">
                    <header className={s.header}>
                        <h2 className={s.header__title} id="modal-1-title">
                            {header}
                        </h2>
                        <button className={s.closeBtn} aria-label="Close modal" onClick={handleClose}></button>
                    </header>
                    <ModalContent handleClose={handleClose} {...passThroughProps} />
                </div>
            </div>
        </div>
    );
}

export default Modal;
