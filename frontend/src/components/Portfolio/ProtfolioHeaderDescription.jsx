import React from "react";
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faInstagram} from '@fortawesome/free-brands-svg-icons';
import s from './ProtfolioHeaderDescription.module.scss';

const PortfolioHeaderDescription = () => {
    return (
        <>
            Благодаря подбору качественных материалов, интересных цветовых решений,
            оригинальных форм и отделок, а также качественной работе мастеров.
            Кухни компании «Альдена» наилучшим образом дополнят индивидуальность вашего дома.<br />
            Смотрите больше работ в нашем <a className={s.link} href="https://www.instagram.com/aldena.mebel" target="_blank" rel="noreferrer">Instagram'е</a>. <FontAwesomeIcon icon={faInstagram} />
        </>
    );
}

export default PortfolioHeaderDescription;
