import React from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import s from "./Features.module.scss";
import FeatureBlock from "../common/FeatureBlock/FeatureBlock";
import {faKey} from "@fortawesome/free-solid-svg-icons";
import {faPeopleCarry} from "@fortawesome/free-solid-svg-icons";
import {faCalculator} from "@fortawesome/free-solid-svg-icons";

const headerTitle = "Наши преимущества";

const Features = (props) => {
    return (
        <section className="about page" id="ABOUT">
            <div className="container">
                <div className="row">
                    <div className="col-lg-10 offset-lg-1">
                        <SectionHeader title={headerTitle} />
                    </div>
                </div>
                <div className={`row ${s.contentWrapper}`}>
                    <div className="col-lg-4">
                        <div>
                            <div>
                                <FeatureBlock faIcon={faKey}
                                              title={"Изготовление под ключ"}
                                              description={"Изготавливаем изделия от разработки проекта до установки."}
                                              align={"right"}/>
                                <FeatureBlock faIcon={faPeopleCarry}
                                              title={"Бесплатная доставка установка"}
                                              description={"Доверте эту работу нашим специалистам."}
                                              align={"right"}/>
                                <FeatureBlock faIcon={faCalculator}
                                              title={"Бесплатная разработка проекта"}
                                              description={"При условии заказа изделия у нас."}
                                              align={"right"}/>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-8 d-md-none d-lg-block">
                        <div className={s.parallax}>
                            <div className={s.parallax__inside}></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Features;
