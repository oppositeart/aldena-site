import React from 'react';
import ExhibitionItem from "../ExhibitionItem/ExhibitionItem";

const ExhibitionItemList = ({itemsList, handleOpenPhotoSwipe, setPhotoSwipeItems}) => {
    let list = itemsList.map(item => {
        return (
            <ExhibitionItem
                key={item.photo.large}
                title={item.title}
                imgPhotoLrg={item.photo.large}
                imgPhotoTmb={item.photo.thumb}
                imgSizeLrg={item.size.large}
                imgSizeTmb={item.size.thumb}
                priceOld={item.price.old}
                priceNew={item.price.new}
                handleOpenPhotoSwipe={(index) => handleOpenPhotoSwipe(
                    [
                        {
                            src: item.photo.large,
                            w: item.photo.largeW,
                            h: item.photo.largeH
                        },
                        {
                            src: item.size.large,
                            w: item.size.largeW,
                            h: item.size.largeH
                        }
                    ],
                    index
                )}
            />
        );
    });

    return (
        <div className="col-lg-4">
            {list}
        </div>
    );
}

export default ExhibitionItemList;
