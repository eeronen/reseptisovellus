import { Recipe } from "../recipe";
import { StoreState } from "./reducer";
import { BASIC_INGREDIENTS } from "../components/filtering/utils/filteringConstants";
import { FIELD_TYPES } from "./editState/actionTypes";

export function getEditableIndex(state: StoreState): number {
    return state.viewState.editableIndex;
}

export function getEditMode(state: StoreState): boolean {
    return state.viewState.editableIndex !== undefined;
}

export function getPortionsMultiplier(state: StoreState): number {
    return state.viewState.portionMultiplier;
}

export function getAllRecipes(state: StoreState): Recipe[] {
    return state.recipes;
}

export function getAllRecipeNames(state: StoreState): string[] {
    return state.recipes.map(recipe => recipe.name);
}

export function isRecipesLoaded(state: StoreState): boolean {
    return state.recipes.length > 0;
}

export function getRecipeByName(state: StoreState, recipeName: String): Recipe {
    if (state.recipes.length > 0) {
        return state.recipes.find(recipe => recipe.name === recipeName);
    } else {
        return undefined;
    }
}

export function getCategories(state: StoreState): string[] {
    return (state.recipes as Recipe[]).reduce(
        (accum: string[], recipe) =>
            accum.includes(recipe.category) ? accum : [...accum, recipe.category],
        ["Kaikki"]
    );
}

export function getRecipesWithCategory(state: StoreState, category: string): string[] {
    if (category === "Kaikki") {
        return getAllRecipeNames(state);
    } else {
        return (state.recipes as Recipe[])
            .filter(recipe => recipe.category === category)
            .map(recipe => recipe.name);
    }
}

export function getAppliedFilters(state: StoreState): string[] {
    return state.viewState.appliedFilters;
}

export function getAllIngredientNames(state: StoreState): string[] {
    return state.recipes
        .map(recipe => recipe.ingredients.map(ingredient => ingredient.name))
        .reduce((accum, ingredientlist) => accum.concat(ingredientlist), [] as string[])
        .filter((ingredient, index, array) => {
            return (
                array.indexOf(ingredient) === index &&
                ingredient &&
                BASIC_INGREDIENTS.indexOf(ingredient) === -1
            );
        });
}

export function getEditableRecipe(state: StoreState): Recipe {
    return state.editState.recipe;
}

export function getEditableField(state: StoreState, fieldType: FIELD_TYPES): number | undefined {
    if (fieldType === state.editState.selectedField.field) {
        return state.editState.selectedField.index;
    } else {
        return undefined;
    }
}

export function getTabs(state: StoreState): string[] {
    return state.appState.tabs;
}

export function getSearchValue(state: StoreState): string {
    return state.appState.searchValue;
}
