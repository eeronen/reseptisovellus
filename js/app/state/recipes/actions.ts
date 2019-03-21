import { Recipe } from "../../recipe";
import { SET_ALL_RECIPES } from "./actionTypes";

export const setAllRecipes = (recipes: Recipe[]) => ({
    type: SET_ALL_RECIPES,
    payload: {
        recipes,
    },
});
