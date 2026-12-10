import {createReducer} from '@reduxjs/toolkit';
import {
  changeCity,
  loadOffers,
  setOffersDataLoading,
  setOffersLoadingError,
} from '../action';
import type {Offer} from '../../types/offer';
import {DEFAULT_CITY} from '../../constants';

export type MainState = {
  city: string;
  offers: Offer[];
  isOffersDataLoading: boolean;
  offersLoadingError: string | null;
};

const INITIAL_STATE: MainState = {
  city: DEFAULT_CITY,
  offers: [],
  isOffersDataLoading: false,
  offersLoadingError: null,
};

const mainReducer = createReducer(INITIAL_STATE, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(setOffersDataLoading, (state, action) => {
      state.isOffersDataLoading = action.payload;
    })
    .addCase(setOffersLoadingError, (state, action) => {
      state.offersLoadingError = action.payload;
    });
});

export default mainReducer;
