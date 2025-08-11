import {takeEvery, put, call} from 'redux-saga/effects';
import {ActionTypes} from '../constants/actiontypes';
import axios from 'axios';

function* detailswithEventCodeApi(action) {
  const {inputValue} = action;
  const data = {
    uniqueCode: inputValue,
  };

  try {
    const response = yield call(
      axios.post,
      'https://kafsbackend-106f.onrender.com/api/v1/scanner/event-code',
      data,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      },
    );

    const responseData = response.data;
    yield put({type: ActionTypes.EVENT_CODE_SUCCESS, responseData});
  } catch (error) {
    console.error(
      'Error fetching event code:',
      error.response?.status,
      error.response?.data,
    );
    yield put({type: ActionTypes.EVENT_CODE_FAILURE, message: errorMessage});
  }
}

function* detailswithEventCodeSaga() {
  yield takeEvery(ActionTypes.EVENT_CODE_REQUEST, detailswithEventCodeApi);
}

export default detailswithEventCodeSaga;
