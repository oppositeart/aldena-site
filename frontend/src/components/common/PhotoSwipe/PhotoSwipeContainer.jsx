import React from 'react';
import PhotoSwipe from 'react-photoswipe-2';
import {connect} from 'react-redux';
import photoSwipeActionCreators from '../../../store/actionCreators/photoSwipeActionCreators';

const options = {
    shareEl: false
}

const PhotoSwipeContainer = ({isOpen, items, startIndex, closePhotoSwipe}) => {
    return (
        <PhotoSwipe
            isOpen={isOpen}
            options={{...options, index: startIndex}}
            items={items}
            onClose={closePhotoSwipe}
        />
    );
}

const mapStateToProps = state => ({
    isOpen: state.photoSwipeReducer.isOpen,
    items: state.photoSwipeReducer.items,
    startIndex: state.photoSwipeReducer.startIndex
});

export default connect(mapStateToProps, {
        closePhotoSwipe: photoSwipeActionCreators.close
    }
)(PhotoSwipeContainer);
