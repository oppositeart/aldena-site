import React from "react";
import s from "./ExhibitionItemImg.module.scss";

function ExhibitionItemImg({imgLrg, imgTmb, alt}) {
    return (
        <div>
            <a href={imgLrg} rel="photoSwipe">
                <img className={s.image} src={imgTmb} alt={alt}/>
            </a>
        </div>
    );
}

export default ExhibitionItemImg;
