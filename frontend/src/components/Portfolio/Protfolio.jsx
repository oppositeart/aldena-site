import React from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import CarouselContainer from "../Gallery/CarouselContainer";

const headerTitle = "Наши работы";
const headerDescription = "Благодаря подбору качественных материалов, интересных цветовых решений, " +
    "оригинальных форм и отделок, а также качественной работе мастеров. " +
    "Кухни компании «Альдена» наилучшим образом дополнят индивидуальность вашего дома.";

const Portfolio = () => {
    return (
        <section className="apps_screen page" id="PORTFOLIO">
            <div className="container">
                <div className="row">
                    <div className="col-lg-10 offset-lg-1">
                        <SectionHeader title={headerTitle} description={headerDescription} />
                    </div>
                </div>
            </div>
            <div className="container-fluid">
                <div className="row">
                    <CarouselContainer />
                </div>
            </div>
        </section>
    );
}

export default Portfolio;
