import React, {useEffect, useRef, useState} from "react";
import Carousel from "./Carousel";
import s from "./Carousel.module.scss";
import PhotoSwipe from 'react-photoswipe';
import 'react-photoswipe/lib/photoswipe.css';

// Images
import tmb_kitchen_01 from "Assets/images/portfolio/thumbnail/tmb_kitchen_01.jpg";
import lrg_kitchen_01 from "Assets/images/portfolio/large/lrg_kitchen_01.jpg";

const imagesInitialWidth = 635;
const imagesInitialHeight = 635;
const maxImageWidth = 415;

const items = [
    {
        src: lrg_kitchen_01,
        w: 960,
        h: 1280,
        title: "Img 1"
    },
    {
        src: lrg_kitchen_01,
        w: 960,
        h: 1280,
        title: "Img 2"
    },
];

const images = [
    '//placekitten.com/1500/500',
    '//placekitten.com/4000/3000',
    '//placekitten.com/800/1200',
    '//placekitten.com/1500/1500',
];
const options = {

}

const CarouselContainer = () => {
    const sliderRef = useRef(null);
    const [slideCount, setSlideCount] = useState(1);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setIsOpen(true);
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
        <>
        <Carousel
            naturalSlideWidth={calculateInitWidth(imagesInitialWidth)}
            naturalSlideHeight={imagesInitialHeight}
            slideCount={slideCount}
            imagesArr={[tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01]}
            ref={sliderRef} />
            <PhotoSwipe isOpen={isOpen} items={items} />
            </>
    );
}

export default CarouselContainer;
