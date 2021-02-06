import s from "../Modal/ModalContent/ContactForm/ContactForm.module.scss";

const CustomBtn = () => {
    return (
        <button className={s.btn} onClick={closeClickHandler}
                aria-label="Close this dialog window">Отмена
        </button>
    );
}

export default CustomBtn;
