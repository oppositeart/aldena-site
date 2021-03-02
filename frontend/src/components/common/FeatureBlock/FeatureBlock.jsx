import React from "react";
import s from "./FeatureBlock.module.scss";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const FeatureBlock = ({faIcon, iconSize="1x", title, description, align="left"}) => {
    const alignClass = align === "left" ? "" : s.right;
    return (
        <div className={`${s.content} ${alignClass}`}>
            <div className={`${s.icon} ${alignClass}`}>
                <FontAwesomeIcon icon={faIcon} size={iconSize} />
            </div>
            <h3 className={s.title}>{title}</h3>
            <p className={s.description}>{description}</p>
        </div>
    );
}

export default FeatureBlock;
