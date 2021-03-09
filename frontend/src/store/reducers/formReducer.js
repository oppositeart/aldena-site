import createReducer from '../createReducer';
import FORM_ACTIONS from '../actions/formActions';

const initialState = {
    isSuccess: false,
    isPending: false
}

const send = (state) => {
    return {
        ...state,
        isPending: true,
        isSuccess: false
    }
}
const responseResult = (state, action) => {
    return {
        ...state,
        isPending: false,
        isSuccess: action.isSuccess
    }
}

export default createReducer(initialState, {
    [FORM_ACTIONS.SEND]: send,
    [FORM_ACTIONS.RESPONSE_RESULT]: responseResult
})
