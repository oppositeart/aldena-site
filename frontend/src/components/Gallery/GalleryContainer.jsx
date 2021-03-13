import React, {useEffect, useRef, useState} from "react";
import Carousel from "./Carousel/Carousel";
import s from "./Carousel/Carousel.module.scss";
import PhotoSwipe from 'react-photoswipe-2';
import 'react-photoswipe-2/lib/photoswipe.css';
import {connect} from 'react-redux';
import photoSwipeActionCreators from '../../store/actionCreators/photoSwipeActionCreators';

const sliderImgInitialWidth = 635;
const sliderImgInitialHeight = 635;
const maxImageWidth = 415;

const options = {
    shareEl: false
}

const GalleryContainer = ({imagesArr, openPhotoSwipe, setPhotoSwipeItems}) => {
    const sliderRef = useRef(null);
    const [slideCount, setSlideCount] = useState(1);
    const [photoSwipeImages, setPhotoSwipeImages] = useState([]);

    useEffect(() => {
        window.addEventListener("resize", onResize);
        onResize();
        return () => {
            window.removeEventListener("resize", onResize)
        }
    }, []);

    useEffect(() => {
        setPhotoSwipeImages(
            imagesArr.map(img => ({
                src: img.large,
                w: img.largeW,
                h: img.largeH
            }))
        );
    }, [imagesArr]);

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

    const handleImageClick = (slideIndex) => {
        setPhotoSwipeItems(photoSwipeImages);
        openPhotoSwipe(slideIndex);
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
        </>
    );
}

const mapStateToProps = state => {
    return {
        imagesArr: state.galleryReducer.imagesSrc
    }
}

export default connect(mapStateToProps, {
    openPhotoSwipe: photoSwipeActionCreators.open,
    setPhotoSwipeItems: photoSwipeActionCreators.setItems
})(GalleryContainer);
