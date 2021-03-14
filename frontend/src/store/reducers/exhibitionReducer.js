import lrg_kitchen_gray from "Assets/images/exhibition/photos/large/lrg_kitchen_hightech.jpg";

import tmb_kitchen_gray from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_hightech.jpg";

import lrg_kitchen_gray_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_hightech_sizes.jpg";

import tmb_kitchen_gray_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_hightech_sizes.jpg";

const initialState = {
    items: [
        {
            title: 'Кухня «Хай-тек»',
            photo: {
                large: lrg_kitchen_gray,
                thumb: tmb_kitchen_gray,
                largeW: 1980,
                largeH: 1485
            },
            size: {
                large: lrg_kitchen_gray_sizes,
                thumb: tmb_kitchen_gray_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 37000,
                new: 31999
            }
        },
        {
            title: 'Кухня «Хай-тек»',
            photo: {
                large: lrg_kitchen_gray,
                thumb: tmb_kitchen_gray,
                largeW: 1980,
                largeH: 1485
            },
            size: {
                large: lrg_kitchen_gray_sizes,
                thumb: tmb_kitchen_gray_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 37000,
                new: 31999
            }
        }
    ]
}

const exhibitionReducer = (state = initialState) => {
    return state;
}

export default exhibitionReducer;
