// Styles
import s from "./ExhibitionItem.module.scss";

import React, {useState} from "react";
import ExhibitionItemImg from "./ExhibitionItemImg/ExhibitionItemImg";
import ExhibitionItemBtn, {BTN_COLOR_GRAY, BTN_COLOR_GREEN} from "./ExhibitionItemBtn/ExhibitionItemBtn";
import {withModal} from "../../../hoc/withModal";

const ExhibitionItem = ({title,imgPhotoLrg, imgPhotoTmb, imgSizeLrg, imgSizeTmb, priceOld, priceNew}) => {
    const [btnSizeState, setBtnSizeState] = useState(true);

    const btnSizeClickHandler = (e) => {
        setBtnSizeState(!btnSizeState);
    }

    const btnOrderClickHandler = () => {

    }
    const EnhancedComponent = withModal(ExhibitionItemBtn);
    return (
        <div className={s.item}>
            <div className={s.discount}>
                -14%
            </div>
            { btnSizeState
                ? <ExhibitionItemImg imgLrg={imgPhotoLrg} imgTmb={imgPhotoTmb} alt={"Распродажа"}/>
                : < ExhibitionItemImg imgLrg={imgSizeLrg} imgTmb={imgSizeTmb} alt={"Размеры изделия"} />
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
            <div className="sale_item__btn__container">
                {/*<ExhibitionItemBtn textDefault={btnSizeState ? "Размеры" : "Фото"} clickHandler={btnSizeClickHandler} color={BTN_COLOR_GRAY} />*/}
                {/*<ExhibitionItemBtn textDefault={"Заказать"} clickHandler={btnOrderClickHandler} color={BTN_COLOR_GREEN} />*/}
                <EnhancedComponent textDefault={"Заказать"} color={BTN_COLOR_GREEN} />
            </div>
        </div>
    );
}

export default ExhibitionItem;
