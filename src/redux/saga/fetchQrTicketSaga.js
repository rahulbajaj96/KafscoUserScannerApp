import { takeEvery, put, call } from 'redux-saga/effects';
import { ActionTypes } from '../constants/actiontypes';
import axios from 'axios';

function* fetchQrTicket(action) {
  const { bookingId } = action?.payload;
  try
  {
    const response = yield call(
      axios.get,
      `https://kafsbackend-106f.onrender.com/api/v1/scanner/get-tickets/${ bookingId }`
    );
    const responseData = response?.data;
    // console.log("FETCH_QR_REQUESTFETCH_QR_REQUESTFETCH_QR_REQUEST==========>", responseData);

    yield put({ type: ActionTypes.FETCH_QR_SUCCESS, responseData });
  } catch (error)
  {
    console.error(
      'Error fetching tickets:',
      error.response?.status,
      error.response?.data,
    );
    yield put({ type: ActionTypes.FETCH_QR_FAILURE, error });
  }
}

function* fetchQrTicketSaga() {
  yield takeEvery(ActionTypes.FETCH_QR_REQUEST, fetchQrTicket);
}
export default fetchQrTicketSaga;
