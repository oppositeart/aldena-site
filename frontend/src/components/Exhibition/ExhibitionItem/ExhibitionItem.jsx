import React, {useState} from "react";
import ExhibitionItemImg from "./ExhibitionItemImg/ExhibitionItemImg";
import {withModal} from "../../../hoc/Modal/withModal";
import s from "./ExhibitionItem.module.scss";

const ExhibitionItem = ({title,imgPhotoLrg, imgPhotoTmb, imgSizeLrg, imgSizeTmb, priceOld, priceNew, handleOpenPhotoSwipe}) => {
    const [btnSizeState, setBtnSizeState] = useState(true);

    const btnSizeClickHandler = () => {
        setBtnSizeState(!btnSizeState);
    }

    const handleClick = e => {
        e.preventDefault();
        e.stopPropagation();
        // Set image index which will be open
        handleOpenPhotoSwipe(btnSizeState ? 0 : 1);
    }

    const BtnOpenModal = withModal('button');
    return (
        <div className={s.item}>
            <div className={s.discount}>
                -14%
            </div>
            { btnSizeState
                ? <ExhibitionItemImg imgLrg={imgPhotoLrg} imgTmb={imgPhotoTmb} alt={"Распродажа"} handleClick={handleClick} />
                : < ExhibitionItemImg imgLrg={imgSizeLrg} imgTmb={imgSizeTmb} alt={"Размеры изделия"} handleClick={handleClick} />
            }
            <div className={s.title}>
                <h4>{title}</h4>
            </div>
            <div className={s.price}>
                <div className={s.price__old}>
                    <div className={s.price__line}></div>
                    <span>{priceOld}</span>
                    <span className={s.price__currency}> грн.</span>
                </div>
                <div className={s.price__new}>
                    <span>{priceNew}</span>
                    <span className={s.price__currency}> грн.</span>
                </div>
            </div>
            <div>
                <button className={s.btnSizes} onClick={btnSizeClickHandler}>
                    {btnSizeState ? "Размеры" : "Фото"}
                </button>
                <BtnOpenModal className={s.btnOrder}>Заказать</BtnOpenModal>
            </div>
        </div>
    );
}

export default ExhibitionItem;
