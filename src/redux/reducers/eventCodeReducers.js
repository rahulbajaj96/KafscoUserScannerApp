import { ActionTypes } from '../constants/actiontypes';
const initialState = {
    data: [],
    loading: false,
    error: null,
  };
  

export const eventCodeReducers = (state = initialState, action) => {
    switch (action.type)
    {
        case ActionTypes.EVENT_CODE_REQUEST:
            // console.warn("FETCH_EVENT_REQUEST Reducers", ActionTypes.FETCH_EVENT_REQUEST);
            // console.log("FETCH_EVENT_REQUEST Reducers action===>", action);
            return {
                ...state,
                loading: true,
                error: null,
            };
        case ActionTypes.EVENT_CODE_SUCCESS:
            // console.warn("EVENT_CODE_SUCCESS Reducers", ActionTypes.EVENT_CODE_SUCCESS);
            // console.log("EVENT_CODE_SUCCESS Reducers action===>", action.responseData);
            return {
                ...state,
                data: action.responseData,
                loading: false,
            };
        case ActionTypes.EVENT_CODE_FAILURE:
            // console.warn("EVENT_CODE_FAILURE Reducers", ActionTypes.EVENT_CODE_FAILURE);
            // console.log("EVENT_CODE_FAILURE Reducers action===>", action.payload);
            return {
                ...state,
                loading: false,
                error: action.payload,
            };
        default:
            return state;
    }
};
