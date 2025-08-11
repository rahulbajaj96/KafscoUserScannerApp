import {combineReducers} from 'redux'
import { qrTicketReducers } from './qrTicketReducers';
import { eventCodeReducers } from './eventCodeReducers';


export default combineReducers({
    qrTicketReducers:qrTicketReducers,
    eventCodeReducers:eventCodeReducers
})