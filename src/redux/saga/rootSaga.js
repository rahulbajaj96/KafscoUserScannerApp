import { all } from 'redux-saga/effects';
import fetchQrTicketSaga from './fetchQrTicketSaga';
import detailswithEventCodeSaga from './detailswithEventCodeSaga';

function* rootSaga() {
    yield all([
        fetchQrTicketSaga(),
        detailswithEventCodeSaga()
    ]);
}

export default rootSaga;
