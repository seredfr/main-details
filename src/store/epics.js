import { of } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import { mergeMap, map, catchError, switchMap } from 'rxjs/operators';
import { combineEpics, ofType } from 'redux-observable';
import {
  FETCH_SERVICES,
  FETCH_SERVICES_SUCCESS,
  FETCH_SERVICES_FAILURE,
  FETCH_SERVICE_DETAILS,
  FETCH_SERVICE_DETAILS_SUCCESS,
  FETCH_SERVICE_DETAILS_FAILURE,
  RETRY_FETCH_SERVICES,
  RETRY_FETCH_DETAILS,
  fetchServicesSuccess,
  fetchServicesFailure,
  fetchServiceDetailsSuccess,
  fetchServiceDetailsFailure
} from './actions';

const API_URL = 'http://localhost:7070/api/services';

export const fetchServicesEpic = (action$) =>
  action$.pipe(
    ofType(FETCH_SERVICES, RETRY_FETCH_SERVICES),
    switchMap(() => {
      return ajax.getJSON(API_URL).pipe(
        map(response => fetchServicesSuccess(response)),
        catchError(error => {
          return of(fetchServicesFailure(error.message));
        })
      );
    })
  );

export const fetchServiceDetailsEpic = (action$) =>
  action$.pipe(
    ofType(FETCH_SERVICE_DETAILS, RETRY_FETCH_DETAILS),
    switchMap((action) => {
      return ajax.getJSON(`${API_URL}/${action.payload}`).pipe(
        map(response => fetchServiceDetailsSuccess(response)),
        catchError(error => {
          return of(fetchServiceDetailsFailure(error.message));
        })
      );
    })
  );

export const rootEpic = combineEpics(fetchServicesEpic, fetchServiceDetailsEpic);