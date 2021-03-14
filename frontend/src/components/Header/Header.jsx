// Styles
import s from './Header.module.scss';

import React from "react";
import logo from "Assets/images/logo_white.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";

const btnRequestLink = '#calculate';
const btnExploreLink = '#about';

class Header extends React.Component {
    constructor(props){
        super(props);
        this.containerRef = React.createRef();
        this.onResize = this.onResize.bind(this);
    }
    componentDidMount() {
        this.fillScreenHeight();
        window.addEventListener("resize", this.onResize);
    }

    componentWillUnmount() {
        window.removeEventListener("resize", this.onResize);
    }

    onResize() {
        this.fillScreenHeight();
    }

    // Made height of the component to fit window height
    fillScreenHeight() {
        let padding = (window.innerHeight - this.containerRef.current.getBoundingClientRect().height) / 2;
        padding = padding > 0 ? padding + 'px' : 0;
        this.containerRef.current.style.marginTop = padding;
        this.containerRef.current.style.marginBottom = padding;
    }


    render() {
        return (
            <header className={`header ${s.parallax} page`} id="HOME">
                {/*Parallax div with bg*/}
                <div className={s.parallax__inside}></div>
                <div className={s.contentWrapper}>
                    <div className="container" ref={this.containerRef}>
                        <div className="row">
                            <div className="col-lg-12">
                                {/*Logo*/}
                                <div className="text-center">
                                    <img width="125" height="auto" src={logo} alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col- col-lg-8">
                                {/*Content*/}
                                <div className={s.content}>
                                    <h1 className={s.content__title}>Aldena</h1>
                                    <h2 className={s.content__description}>Кухни Вашей мечты в Харькове</h2>
                                    <div className={s.buttons}>
                                        <a className={`${s.btnRequest} btn wow fadeInLeft`} href={btnRequestLink}>Рассчитать цену кухни</a>
                                        <a className={`${s.btnExplore} btn wow fadeInRight`} href={btnExploreLink}>
                                            Ознакомиться подробнее
                                            <FontAwesomeIcon className={s.btnExplore__icon} icon={faAngleDown} size="lg" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col- offset-lg-1 col-lg-4">
                                <div className="home-iphone">

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        );
    }
}

export default Header;
