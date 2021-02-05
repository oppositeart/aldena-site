// Styles
import s from "./ExhibitionItemList.module.scss";

// Images
import lrg_kitchen_gray from "Assets/images/exhibition/photos/large/lrg_kitchen_gray.jpg";
import tmb_kitchen_gray from "Assets/images/exhibition/photos/thumbnail/tmb_kitchen_gray.jpg";
import lrg_kitchen_gray_sizes from "Assets/images/exhibition/sizes/large/lrg_kitchen_hightech_sizes.jpg";
import tmb_kitchen_gray_sizes from "Assets/images/exhibition/sizes/thumbnail/tmb_kitchen_hightech_sizes.jpg";

import React from 'react';
import ExhibitionItem from "../ExhibitionItem/ExhibitionItem";

const ExhibitionItemList = () => {
    return (<>
            <div className="col-md-4">
                <ExhibitionItem title={"Кухня «Хай-тек»"} imgPhotoLrg={lrg_kitchen_gray}
                                imgPhotoTmb={tmb_kitchen_gray} imgSizeLrg={lrg_kitchen_gray_sizes}
                                imgSizeTmb={tmb_kitchen_gray_sizes} priceOld={"37\t 000"} priceNew={"31\t 999"}/>
            </div>
            {/*<div className="col-md-4">*/}
            {/*    <ExhibitionItem title={"Кухня «Хай-тек»"} imgPhotoLrg={lrg_kitchen_gray}*/}
            {/*                    imgPhotoTmb={tmb_kitchen_gray} imgSizeLrg={lrg_kitchen_gray_sizes}*/}
            {/*                    imgSizeTmb={tmb_kitchen_gray_sizes} priceOld={"37\t 000"} priceNew={"31\t 999"}/>*/}
            {/*</div>*/}
        </>
    );
}

export default ExhibitionItemList;
