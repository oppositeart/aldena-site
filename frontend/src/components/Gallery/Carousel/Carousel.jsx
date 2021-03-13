import React, {useState} from "react";
import {CarouselProvider, Slider, Slide, DotGroup, Image} from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import s from "./Carousel.module.scss";

import CarouselDots from "./CarouselDots";

const Carousel = React.forwardRef(({naturalSlideWidth, naturalSlideHeight, slideCount, imagesArr, handleImageClick}, sliderRef) => {
    const [isMouseMove, setMouseMove] = useState(false);
    const [isMouseDown, setMouseDown] = useState(false);

    // Check if event was click without dragging. If true call handleImageClick
    const handleMouseMove = () => {
        setMouseMove(true);
    }
    const handleMouseDown = () => {
        setMouseMove(false);
        setMouseDown(true);
    }
    const handleMouseUp = (indx) => {
        setMouseDown(false);
        !isMouseMove && handleImageClick(indx);
    }

    return (
        <CarouselProvider
            naturalSlideWidth={naturalSlideWidth}
            naturalSlideHeight={naturalSlideHeight}
            totalSlides={imagesArr.length}
            visibleSlides={slideCount}
            hasMasterSpinner={true}
            interval={5000}
            isPlaying={true}
        >
            <div ref={sliderRef}>
                <Slider className={s.slider}>
                    {imagesArr.map((img, indx) => {
                        return (
                            <Slide key={indx} innerClassName={s.slide} index={indx}>
                                <Image
                                    className={s.image}
                                    src={img}
                                    onMouseDown={handleMouseDown}
                                    onMouseUp={() => handleMouseUp(indx)}
                                    {...((isMouseDown &&!isMouseMove) && {onMouseMove: handleMouseMove})}
                                />
                            </Slide>
                        );
                    })}
                </Slider>
            </div>
            <DotGroup renderDots={(props) => <CarouselDots {...props} />} />
        </CarouselProvider>
    );
});

export default Carousel;
