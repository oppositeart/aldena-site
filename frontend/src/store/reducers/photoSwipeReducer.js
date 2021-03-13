import createReducer from '../createReducer';
import PHOTO_SWIPE_ACTIONS from '../actions/photoSwipeActions';

const initialState = {
    isOpen: false,
    items: [],
    startIndex: 0
}

const open = (state, action) => {
    return {
        ...state,
        isOpen: true,
        startIndex: action.index
    }
}
const close = (state) => {
    return {
        ...state,
        isOpen: false
    }
}
const setItems = (state, action) => {
    return {
        ...state,
        items: action.items
    }
}

export default createReducer(initialState, {
    [PHOTO_SWIPE_ACTIONS.OPEN]: open,
    [PHOTO_SWIPE_ACTIONS.CLOSE]: close,
    [PHOTO_SWIPE_ACTIONS.SET_ITEMS]: setItems,
});
