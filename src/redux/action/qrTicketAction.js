import { ActionTypes } from "../constants/actiontypes";

export const fetchQRticket = (payload) => ({
    type: ActionTypes.FETCH_QR_REQUEST,
    payload:payload
  });
export const fetchEventDetailswithCode = (inputValue) => ({
    type: ActionTypes.EVENT_CODE_REQUEST,
    inputValue
  });