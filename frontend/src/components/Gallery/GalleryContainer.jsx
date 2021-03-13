import React, {useEffect, useRef, useState} from "react";
import Carousel from "./Carousel/Carousel";
import s from "./Carousel/Carousel.module.scss";
import PhotoSwipe from 'react-photoswipe-2';
import 'react-photoswipe-2/lib/photoswipe.css';
import {connect} from 'react-redux';

const sliderImgInitialWidth = 635;
const sliderImgInitialHeight = 635;
const maxImageWidth = 415;

const options = {
    shareEl: false
}

const GalleryContainer = ({imagesArr}) => {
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
        if (sliderWidth < sliderImgInitialWidth) {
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
                naturalSlideWidth={calculateInitWidth(sliderImgInitialWidth)}
                naturalSlideHeight={sliderImgInitialHeight}
                slideCount={slideCount}
                imagesArr={imagesArr.map(img => img.thumb)}
                ref={sliderRef}
                handleImageClick={handleImageClick}
            />
            <PhotoSwipe
                isOpen={isOpen}
                options={options}
                items={
                    imagesArr.map(img => ({
                            src: img.large,
                            w: img.largeW,
                            h: img.largeH
                        }))
                }
                onClose={handlePhotoSwipeClose}
            />
        </>
    );
}

const mapStateToProps = state => {
    return {
        imagesArr: state.galleryReducer.imagesSrc
    }
}

export default connect(mapStateToProps)(GalleryContainer);
