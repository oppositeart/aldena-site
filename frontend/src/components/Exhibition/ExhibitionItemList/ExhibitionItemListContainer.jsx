import React from 'react';
import ExhibitionItemList from './ExhibitionItemList';
import {connect} from 'react-redux';
import photoSwipeActionCreators from '../../../store/actionCreators/photoSwipeActionCreators';

const ExhibitionItemListContainer = ({itemsList, openPhotoSwipe, setPhotoSwipeItems}) => {
    const handleOpenPhotoSwipe = (imagesArr, index) => {
        setPhotoSwipeItems(imagesArr);
        openPhotoSwipe(index);
    }
    return (
        <ExhibitionItemList itemsList={itemsList} handleOpenPhotoSwipe={handleOpenPhotoSwipe} setPhotoSwipeItems={setPhotoSwipeItems} />
    );
}

const mapStateToProps = state => ({
    itemsList: state.exhibitionReducer.items
});

export default connect(mapStateToProps, {
    openPhotoSwipe: photoSwipeActionCreators.open,
    setPhotoSwipeItems: photoSwipeActionCreators.setItems
})(ExhibitionItemListContainer);
