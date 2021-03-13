import lrg_kitchen_01 from "Assets/images/portfolio/large/lrg_kitchen_01.jpg";
import lrg_kitchen_03 from "Assets/images/portfolio/large/lrg_kitchen_03.jpg";
import lrg_kitchen_04 from "Assets/images/portfolio/large/lrg_kitchen_04.jpg";
import lrg_kitchen_05 from "Assets/images/portfolio/large/lrg_kitchen_05.jpg";
import lrg_kitchen_06 from "Assets/images/portfolio/large/lrg_kitchen_06.jpg";
import lrg_kitchen_07 from "Assets/images/portfolio/large/lrg_kitchen_07.jpg";
import lrg_kitchen_08 from "Assets/images/portfolio/large/lrg_kitchen_08.jpg";
import lrg_kitchen_09 from "Assets/images/portfolio/large/lrg_kitchen_09.jpg";
import lrg_kitchen_10 from "Assets/images/portfolio/large/lrg_kitchen_10.jpg";
import lrg_kitchen_11 from "Assets/images/portfolio/large/lrg_kitchen_11.jpg";

import tmb_kitchen_01 from "Assets/images/portfolio/thumbnail/tmb_kitchen_01.jpg";
import tmb_kitchen_03 from "Assets/images/portfolio/thumbnail/tmb_kitchen_03.jpg";
import tmb_kitchen_04 from "Assets/images/portfolio/thumbnail/tmb_kitchen_04.jpg";
import tmb_kitchen_05 from "Assets/images/portfolio/thumbnail/tmb_kitchen_05.jpg";
import tmb_kitchen_06 from "Assets/images/portfolio/thumbnail/tmb_kitchen_06.jpg";
import tmb_kitchen_07 from "Assets/images/portfolio/thumbnail/tmb_kitchen_07.jpg";
import tmb_kitchen_08 from "Assets/images/portfolio/thumbnail/tmb_kitchen_08.jpg";
import tmb_kitchen_09 from "Assets/images/portfolio/thumbnail/tmb_kitchen_09.jpg";
import tmb_kitchen_10 from "Assets/images/portfolio/thumbnail/tmb_kitchen_10.jpg";
import tmb_kitchen_11 from "Assets/images/portfolio/thumbnail/tmb_kitchen_11.jpg";

const initialState = {
    imagesSrc: [
        {
            large: lrg_kitchen_01,
            thumb: tmb_kitchen_01,
            largeW: 960,
            largeH: 1280
        },
        {
            large: lrg_kitchen_03,
            thumb: tmb_kitchen_03,
            largeW: 1980,
            largeH: 1485
        },
        {
            large: lrg_kitchen_04,
            thumb: tmb_kitchen_04,
            largeW: 1280,
            largeH: 960
        },
        {
            large: lrg_kitchen_05,
            thumb: tmb_kitchen_05,
            largeW: 1980,
            largeH: 1468
        },
        {
            large: lrg_kitchen_06,
            thumb: tmb_kitchen_06,
            largeW: 1980,
            largeH: 1449
        },
        {
            large: lrg_kitchen_07,
            thumb: tmb_kitchen_07,
            largeW: 1980,
            largeH: 1479
        },
        {
            large: lrg_kitchen_08,
            thumb: tmb_kitchen_08,
            largeW: 1980,
            largeH: 1468
        },
        {
            large: lrg_kitchen_09,
            thumb: tmb_kitchen_09,
            largeW: 1280,
            largeH: 1741
        },
        {
            large: lrg_kitchen_10,
            thumb: tmb_kitchen_10,
            largeW: 1980,
            largeH: 1465
        },
        {
            large: lrg_kitchen_11,
            thumb: tmb_kitchen_11,
            largeW: 1980,
            largeH: 1847
        }
    ]
}

const galleryReducer = (state = initialState) => {
    return state;
}

export default galleryReducer;
