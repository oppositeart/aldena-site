import React from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import GalleryContainer from "../Gallery/GalleryContainer";
import CallToAction from '../common/CallToAction/CallToAction';

const headerTitle = "Наши работы";
const headerDescription = "Благодаря подбору качественных материалов, интересных цветовых решений, " +
    "оригинальных форм и отделок, а также качественной работе мастеров. " +
    "Кухни компании «Альдена» наилучшим образом дополнят индивидуальность вашего дома.";

const Portfolio = () => {
    return (
        <section id="portfolio">
            <div className="container">
                <div className="row">
                    <div className="col-lg-10 offset-lg-1">
                        <SectionHeader title={headerTitle} description={headerDescription} />
                    </div>
                </div>
            </div>
            <div className="container-fluid">
                <div className="row">
                    <GalleryContainer />
                </div>
            </div>
            <CallToAction
                headerContent={
                    <>
                        <h3>Узнайте ориентировочную стоимость Вашей кухни!</h3>
                        <p>Заполните форму обратной связи и наш менеджер свяжется с Вами.</p>
                    </>
                }
                isExtended={true}
                customId={'calculate'}
            />
        </section>
    );
}

export default Portfolio;
