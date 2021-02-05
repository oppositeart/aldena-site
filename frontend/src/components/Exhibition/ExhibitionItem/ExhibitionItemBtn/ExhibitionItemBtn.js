// Styles
import s from "./ExhibitionItemBtn.module.scss";

import React from "react";

export const BTN_COLOR_GRAY = "gray";
export const BTN_COLOR_GREEN = "green";

const ExhibitionItemBtn = ({textDefault, clickHandler, color, ...props}) => {
    return (
        <button className={`btn ${s.btn} ${s[color]}`} onClick={clickHandler}>
            {textDefault}
        </button>
    );
}

export default ExhibitionItemBtn;
