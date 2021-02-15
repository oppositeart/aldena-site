// Styles
import s from "./SectionHeader.module.scss";

import React from "react";

function SectionHeader({title, description}) {
    return (
        <div className={s.content}>
            <h2 className={s.content__title}>{title}</h2>
            {description && <p className={s.content__description}>{description}</p>}
        </div>
    );
}

export default SectionHeader;
