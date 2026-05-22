import { combineReducers } from 'redux'; 
import {
  FETCH_SERVICES,
  FETCH_SERVICES_SUCCESS,
  FETCH_SERVICES_FAILURE,
  FETCH_SERVICE_DETAILS,
  FETCH_SERVICE_DETAILS_SUCCESS,
  FETCH_SERVICE_DETAILS_FAILURE,
  RETRY_FETCH_SERVICES,
  RETRY_FETCH_DETAILS
} from './actions';

const initialServicesState = {
  items: [],
  loading: false,
  error: null
};

const servicesReducer = (state = initialServicesState, action) => {
  switch (action.type) {
    case FETCH_SERVICES:
    case RETRY_FETCH_SERVICES:
      return { ...state, loading: true, error: null };
    case FETCH_SERVICES_SUCCESS:
      return { ...state, loading: false, items: action.payload, error: null };
    case FETCH_SERVICES_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

const initialDetailsState = {
  item: null,
  loading: false,
  error: null
};

const detailsReducer = (state = initialDetailsState, action) => {
  switch (action.type) {
    case FETCH_SERVICE_DETAILS:
    case RETRY_FETCH_DETAILS:
      return { ...state, loading: true, error: null };
    case FETCH_SERVICE_DETAILS_SUCCESS:
      return { ...state, loading: false, item: action.payload, error: null };
    case FETCH_SERVICE_DETAILS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
};

export const rootReducer = combineReducers({
  services: servicesReducer,
  details: detailsReducer
});