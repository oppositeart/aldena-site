// Large photos
import lrg_kitchen_hightech from "Assets/images/exhibition/photos/large/lrg_kitchen_hightech.jpg";
import lrg_kitchen_comfort from "Assets/images/exhibition/photos/large/lrg_kitchen_comfort.jpg";
import lrg_kitchen_vanguard from "Assets/images/exhibition/photos/large/lrg_kitchen_vanguard.jpg";
import lrg_kitchen_modern from "Assets/images/exhibition/photos/large/lrg_kitchen_modern.jpg";
import lrg_kitchen_provence from "Assets/images/exhibition/photos/large/lrg_kitchen_provence.jpg";
import lrg_kitchen_NY from "Assets/images/exhibition/photos/large/lrg_kitchen_NY.jpg";

// Thumbnail photos
import tmb_kitchen_hightech from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_hightech.jpg";
import tmb_kitchen_comfort from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_comfort.jpg";
import tmb_kitchen_vanguard from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_vanguard.jpg";
import tmb_kitchen_modern from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_modern.jpg";
import tmb_kitchen_provence from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_provence.jpg";
import tmb_kitchen_NY from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_NY.jpg";

// Large sizes images
import lrg_kitchen_hightech_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_hightech_sizes.jpg";
import lrg_kitchen_comfort_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_comfort_sizes.jpg";
import lrg_kitchen_vanguard_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_vanguard_sizes.jpg";
import lrg_kitchen_modern_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_modern_sizes.jpg";
import lrg_kitchen_provence_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_provence_sizes.jpg";
import lrg_kitchen_NY_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_NY_sizes.jpg";

// Thumbnail sizes images
import tmb_kitchen_hightech_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_hightech_sizes.jpg";
import tmb_kitchen_comfort_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_comfort_sizes.jpg";
import tmb_kitchen_vanguard_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_vanguard_sizes.jpg";
import tmb_kitchen_modern_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_modern_sizes.jpg";
import tmb_kitchen_provence_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_provence_sizes.jpg";
import tmb_kitchen_NY_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_NY_sizes.jpg";

const initialState = {
    items: [
        {
            title: 'Кухня «Хай-тек»',
            photo: {
                large: lrg_kitchen_hightech,
                thumb: tmb_kitchen_hightech,
                largeW: 1980,
                largeH: 1485
            },
            size: {
                large: lrg_kitchen_hightech_sizes,
                thumb: tmb_kitchen_hightech_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 37000,
                new: 31999
            }
        },
        {
            title: 'Кухня «Комфорт»',
            photo: {
                large: lrg_kitchen_comfort,
                thumb: tmb_kitchen_comfort,
                largeW: 1980,
                largeH: 1485
            },
            size: {
                large: lrg_kitchen_comfort_sizes,
                thumb: tmb_kitchen_comfort_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 49000,
                new: 34999
            }
        },
        {
            title: 'Кухня «Авангард»',
            photo: {
                large: lrg_kitchen_vanguard,
                thumb: tmb_kitchen_vanguard,
                largeW: 1980,
                largeH: 1485
            },
            size: {
                large: lrg_kitchen_vanguard_sizes,
                thumb: tmb_kitchen_vanguard_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 96000,
                new: 56999
            }
        },
        {
            title: 'Кухня «Модерн»',
            photo: {
                large: lrg_kitchen_modern,
                thumb: tmb_kitchen_modern,
                largeW: 1485,
                largeH: 1980
            },
            size: {
                large: lrg_kitchen_modern_sizes,
                thumb: tmb_kitchen_modern_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 35000,
                new: 29999
            }
        },
        {
            title: 'Кухня «Прованс»',
            photo: {
                large: lrg_kitchen_provence,
                thumb: tmb_kitchen_provence,
                largeW: 1485,
                largeH: 1980
            },
            size: {
                large: lrg_kitchen_provence_sizes,
                thumb: tmb_kitchen_provence_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 35000,
                new: 29999
            }
        },
        {
            title: 'Кухня «Нью-Йорк»',
            photo: {
                large: lrg_kitchen_NY,
                thumb: tmb_kitchen_NY,
                largeW: 1980,
                largeH: 1485
            },
            size: {
                large: lrg_kitchen_NY_sizes,
                thumb: tmb_kitchen_NY_sizes,
                largeW: 1280,
                largeH: 960
            },
            price: {
                old: 35000,
                new: 27999
            }
        }
    ]
}

const exhibitionReducer = (state = initialState) => {
    return state;
}

export default exhibitionReducer;
