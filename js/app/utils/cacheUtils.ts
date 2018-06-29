import { Recipe } from "../recipe";
import { RecipeService } from "../services/recipeservice";

export function isCached(recipeName: string): boolean {
    return !!window.localStorage.getItem(recipeName);
}

export function cacheRecipe(recipe: Recipe) {
    window.localStorage.setItem(recipe.name, JSON.stringify(recipe));
}

export async function cacheRecipeByName(recipeName) {
    const service = new RecipeService();
    const recipe = await service.getRecipe(recipeName);
    cacheRecipe(recipe);
}

export function getRecipeFromCache(recipeName: string) {
    return JSON.parse(window.localStorage.getItem(recipeName));
}

export function removeRecipeFromCache(recipeName: string) {
    window.localStorage.removeItem(recipeName);
}
