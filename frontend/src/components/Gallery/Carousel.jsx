import React from "react";
import {CarouselProvider, Slider, Slide, DotGroup, Image} from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import s from "./Carousel.module.scss";

import CarouselDots from "./CarouselDots";

const Carousel = React.forwardRef(({naturalSlideWidth, naturalSlideHeight, slideCount, imagesArr}, sliderRef) => {
    return (
        <CarouselProvider
            naturalSlideWidth={naturalSlideWidth}
            naturalSlideHeight={naturalSlideHeight}
            totalSlides={imagesArr.length}
            visibleSlides={slideCount}
        >
            <div ref={sliderRef}>
                <Slider>
                    {imagesArr.map((img, indx) => {
                        return (
                            <Slide key={indx} innerClassName={s.image} index={indx}>
                                <Image src={img} />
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
