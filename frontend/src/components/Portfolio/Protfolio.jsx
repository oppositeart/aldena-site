import React from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import GalleryContainer from "../Gallery/GalleryContainer";
import CallToAction from '../common/CallToAction/CallToAction';
import PortfolioHeaderDescription from './ProtfolioHeaderDescription';

const headerTitle = "Наши работы";

const Portfolio = () => {
    return (
        <section id="portfolio">
            <div className="container">
                <div className="row">
                    <div className="col-lg-10 offset-lg-1">
                        <SectionHeader
                            title={headerTitle}
                            description={
                                <PortfolioHeaderDescription />
                            }
                        />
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
