import React from "react";
import s from "./ExhibitionItemImg.module.scss";

function ExhibitionItemImg({imgLrg, imgTmb, alt, handleClick}) {
    return (
        <div>
            <a href={imgLrg} onClick={handleClick}>
                <img className={s.image} src={imgTmb} alt={alt}/>
            </a>
        </div>
    );
}

export default ExhibitionItemImg;
