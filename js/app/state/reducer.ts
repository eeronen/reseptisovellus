import { combineReducers } from "redux";
import { editStateReducer } from "./editState";
import { viewStateReducer } from "./viewState";
import { recipesReducer } from "./recipes";
import { makeReducer } from "./utils";
import { ADD_TAB, REMOVE_TAB, SET_SEARCH_VALUE } from "./actionTypes";

const initialAppState = {
    tabs: [] as string[],
    searchValue: "",
};

const appState = makeReducer(initialAppState, {
    [ADD_TAB]: (state, payload) => {
        return { ...state, tabs: state.tabs.concat(payload.name) };
    },
    [REMOVE_TAB]: (state, payload) => {
        return { ...state, tabs: state.tabs.filter(tab => tab !== payload.name) };
    },
    [SET_SEARCH_VALUE]: (state, payload) => {
        return { ...state, searchValue: payload.value };
    },
});

export const applicationState = combineReducers({
    editState: editStateReducer,
    viewState: viewStateReducer,
    recipes: recipesReducer,
    appState,
});

export type StoreState = ReturnType<typeof applicationState>;
