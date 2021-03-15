import React, {useEffect, useState} from "react";
import ExhibitionItemImg from "./ExhibitionItemImg/ExhibitionItemImg";
import {withModal} from "../../../hoc/Modal/withModal";
import s from "./ExhibitionItem.module.scss";

const ExhibitionItem = ({title,imgPhotoLrg, imgPhotoTmb, imgSizeLrg, imgSizeTmb, priceOld, priceNew, handleOpenPhotoSwipe}) => {
    const [btnSizeState, setBtnSizeState] = useState(true);
    const [discount, setDiscount] = useState(0);

    useEffect(() => {
        setDiscount(calcDiscount(priceOld, priceNew));
    }, [priceOld, priceNew]);

    const btnSizeClickHandler = () => {
        setBtnSizeState(!btnSizeState);
    }

    const handleClick = e => {
        e.preventDefault();
        e.stopPropagation();
        // Set image index which will be open
        handleOpenPhotoSwipe(btnSizeState ? 0 : 1);
    }

    const priceToString = (priceInt) => {
        let result = '';
        let numStr = priceInt.toString();
        for (let i = 0; i < numStr.length; i++) {
            result = numStr[(numStr.length - 1) - i] + (i !== 0 && i % 3 === 0 ? '\t ': '') + result;
        }
        return result;
    }

    const calcDiscount = (pOld, pNew) => {
        return Math.ceil((pOld - pNew) / pOld * 100) * -1;
    }

    const BtnOpenModal = withModal('button');
    return (
        <div className={s.item}>
            <div className={s.discount}>
                {discount + '%'}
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
                    <span>{priceToString(priceOld)}</span>
                    <span className={s.price__currency}> грн.</span>
                </div>
                <div className={s.price__new}>
                    <span>{priceToString(priceNew)}</span>
                    <span className={s.price__currency}> грн.</span>
                </div>
            </div>
            <div>
                <button className={s.btnSizes} onClick={btnSizeClickHandler}>
                    {btnSizeState ? "Размеры" : "Фото"}
                </button>
                <BtnOpenModal className={s.btnOrder} extraField={{message: title}}>Заказать</BtnOpenModal>
            </div>
        </div>
    );
}

export default ExhibitionItem;
