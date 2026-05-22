export const FETCH_SERVICES = 'FETCH_SERVICES';
export const FETCH_SERVICES_SUCCESS = 'FETCH_SERVICES_SUCCESS';
export const FETCH_SERVICES_FAILURE = 'FETCH_SERVICES_FAILURE';

export const FETCH_SERVICE_DETAILS = 'FETCH_SERVICE_DETAILS';
export const FETCH_SERVICE_DETAILS_SUCCESS = 'FETCH_SERVICE_DETAILS_SUCCESS';
export const FETCH_SERVICE_DETAILS_FAILURE = 'FETCH_SERVICE_DETAILS_FAILURE';

export const RETRY_FETCH_SERVICES = 'RETRY_FETCH_SERVICES';
export const RETRY_FETCH_DETAILS = 'RETRY_FETCH_DETAILS';

export const fetchServices = () => ({ type: FETCH_SERVICES });
export const fetchServicesSuccess = (services) => ({ type: FETCH_SERVICES_SUCCESS, payload: services });
export const fetchServicesFailure = (error) => ({ type: FETCH_SERVICES_FAILURE, payload: error });

export const fetchServiceDetails = (id) => ({ type: FETCH_SERVICE_DETAILS, payload: id });
export const fetchServiceDetailsSuccess = (service) => ({ type: FETCH_SERVICE_DETAILS_SUCCESS, payload: service });
export const fetchServiceDetailsFailure = (error) => ({ type: FETCH_SERVICE_DETAILS_FAILURE, payload: error });

export const retryFetchServices = () => ({ type: RETRY_FETCH_SERVICES });
export const retryFetchDetails = (id) => ({ type: RETRY_FETCH_DETAILS, payload: id });