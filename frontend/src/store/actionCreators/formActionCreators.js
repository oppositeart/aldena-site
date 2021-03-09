import FORM_ACTIONS from '../actions/formActions';

const sendForm = (payload, actionCreatorsList) => ({
    type: FORM_ACTIONS.SEND,
    payload,
    actionCreatorsList
})
const responseResult = (isSuccess) => ({
    type: FORM_ACTIONS.RESPONSE_RESULT,
    isSuccess
})

const formActionCreators = {
    sendForm,
    responseResult
}

export default formActionCreators;
