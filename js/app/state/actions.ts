import { ADD_TAB, REMOVE_TAB, SET_SEARCH_VALUE } from "./actionTypes";

export * from "./editState/actions";
export * from "./viewState/actions";
export * from "./recipes/actions";

export const addTab = name => ({ type: ADD_TAB, payload: { name } });

export const removeTab = name => ({ type: REMOVE_TAB, payload: { name } });

export const setSearchValue = value => ({ type: SET_SEARCH_VALUE, payload: { value } });
