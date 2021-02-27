import React, {useEffect, useRef} from "react";
import s from "./CarouselDots.module.scss";

const CarouselDots = (props) => {
    const containerRef = useRef(null);
    const sliderRef = useRef(null);

    useEffect(() => {
        moveSlider();
    });

    const moveSlider = () => {
        if (props.totalSlides <= 1) {
            return;
        }
        const width = (props.visibleSlides / props.totalSlides) * 100;
        sliderRef.current.style.width = width + "%";
        sliderRef.current.style.left = props.currentSlide / (props.totalSlides - props.visibleSlides) * (100 - width) + "%";
    }

    return (
        <div className={s.container} ref={containerRef}>
            <div className={s.slider} ref={sliderRef}>
            </div>
        </div>
    );
}

export default CarouselDots;
