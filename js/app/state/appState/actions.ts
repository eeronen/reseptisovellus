import { ADD_TAB, REMOVE_TAB, SET_SEARCH_VALUE, SET_LOGGED_IN } from "./actionTypes";

export const addTab = (name: string) => ({ type: ADD_TAB, payload: { name } });

export const removeTab = (name: string) => ({ type: REMOVE_TAB, payload: { name } });

export const setSearchValue = (value: string) => ({ type: SET_SEARCH_VALUE, payload: { value } });

export const setLoggedIn = (value: boolean) => ({ type: SET_LOGGED_IN, payload: { value } });
