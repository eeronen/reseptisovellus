import { combineReducers } from "redux";
import { editStateReducer } from "./editState";
import { viewStateReducer } from "./viewState";
import { recipesReducer } from "./recipes";

export const appState = combineReducers({
    editState: editStateReducer,
    viewState: viewStateReducer,
    recipes: recipesReducer,
});

export type State = ReturnType<typeof appState>;
