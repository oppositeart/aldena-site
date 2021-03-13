import PHOTO_SWIPE_ACTIONS from '../actions/photoSwipeActions';

const open = (index = 0) => ({
    type: PHOTO_SWIPE_ACTIONS.OPEN,
    index
})
const close = () => ({
    type: PHOTO_SWIPE_ACTIONS.CLOSE
})
const setItems = (items) => ({
    type: PHOTO_SWIPE_ACTIONS.SET_ITEMS,
    items
})

const photoSwipeActionCreators = {
    open,
    close,
    setItems
}

export default photoSwipeActionCreators;
