import {
    PORTIONS_MULTIPLIER_SET,
    SET_EDITABLE_INDEX,
    RESET_EDIT_MODE,
    ADD_FILTER,
    REMOVE_FILTER,
    RESET_FILTERS,
} from "./actionTypes";

export const setPortionsMultiplier = (multiplier: number) => ({
    type: PORTIONS_MULTIPLIER_SET,
    payload: {
        multiplier: multiplier,
    },
});

export const setEditableIndex = (index: number) => ({
    type: SET_EDITABLE_INDEX,
    payload: {
        index,
    },
});

export const resetEditMode = () => ({
    type: RESET_EDIT_MODE,
    payload: {},
});

export const addFilter = (filter: string) => ({
    type: ADD_FILTER,
    payload: {
        filter,
    },
});

export const removeFilter = (filter: string) => ({
    type: REMOVE_FILTER,
    payload: {
        filter,
    },
});

export const resetFilters = () => ({
    type: RESET_FILTERS,
    payload: {},
});
