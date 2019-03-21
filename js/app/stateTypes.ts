import { Recipe } from "./recipe";
export interface state {
    currentRecipe: Recipe;
    editingState: {
        selectedIngredient: number;
        selectedInstruction: number;
    };
    viewState: {
        portionMultiplier: number;
    };
    recipes: {
        [key: string]: Recipe;
    };
}
