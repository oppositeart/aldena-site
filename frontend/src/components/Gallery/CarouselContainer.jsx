import React, {useEffect, useRef, useState} from "react";
import Carousel from "./Carousel";
import s from "./Carousel.module.scss";

// Images
import tmb_kitchen_01 from "Assets/images/portfolio/thumbnail/tmb_kitchen_01.jpg";

const imagesInitialWidth = 635;
const imagesInitialHeight = 635;
const maxImageWidth = 415;

const CarouselContainer = () => {
    const sliderRef = useRef(null);
    const [slideCount, setSlideCount] = useState(1);

    useEffect(() => {
        window.addEventListener("resize", onResize);
        onResize();
        return () => {
            window.removeEventListener("resize", onResize)
        }
    }, []);

    const onResize = () => {
        const sliderWidth = sliderRef.current.getBoundingClientRect().width;
        if (sliderWidth < imagesInitialWidth) {
            setSlideCount(1);
        } else {
            setSlideCount(Math.ceil(sliderWidth / maxImageWidth));
        }
    }
    // Add padding from CSS
    const calculateInitWidth = (initWidth) => {
        return initWidth + parseInt(s._padding);
    }

    return (
        <Carousel
            naturalSlideWidth={calculateInitWidth(imagesInitialWidth)}
            naturalSlideHeight={imagesInitialHeight}
            slideCount={slideCount}
            images={[tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01]}
            ref={sliderRef} />
    );
}

export default CarouselContainer;
