import React, {useEffect, useRef, useState} from "react";
import Carousel from "./Carousel";
import s from "./Carousel.module.scss";
import PhotoSwipe from 'react-photoswipe-2';
import 'react-photoswipe-2/lib/photoswipe.css';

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
        h: 1280
    },
    {
        src: lrg_kitchen_01,
        w: 960,
        h: 1280
    },
];

const options = {
    shareEl: false
}

const CarouselContainer = () => {
    const sliderRef = useRef(null);
    const [slideCount, setSlideCount] = useState(1);
    const [isOpen, setIsOpen] = useState(false);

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

    const handleImageClick = () => {
        setIsOpen(true);
    }
    const handlePhotoSwipeClose = () => {
        setIsOpen(false);
    }

    return (
        <>
            <Carousel
                naturalSlideWidth={calculateInitWidth(imagesInitialWidth)}
                naturalSlideHeight={imagesInitialHeight}
                slideCount={slideCount}
                imagesArr={[tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01, tmb_kitchen_01]}
                ref={sliderRef}
                handleImageClick={handleImageClick}
            />
            <PhotoSwipe
                isOpen={isOpen}
                options={options}
                items={items}
                onClose={handlePhotoSwipeClose}
            />
        </>
    );
}

export default CarouselContainer;
