import React from "react";
import s from "./FeatureBlock.module.scss";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";

const FeatureBlock = ({faIcon, title, description}) => {
    return (
        <div className={s.content}>
            <div className={s.icon}>
                <FontAwesomeIcon icon={faIcon} />
            </div>
            <h3 className={s.title}>{title}</h3>
            <p className={s.description}>{description}</p>
        </div>
    );
}

export default FeatureBlock;
