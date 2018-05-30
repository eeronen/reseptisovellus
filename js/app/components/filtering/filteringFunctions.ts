import _ from "underscore";
import { CategorizedFilters } from "./filteringInterfaces";
import { SUBSTITUTES, INGREDIENT_CLASSES, IGNORED_WORDS } from "./filteringConstants";
import { Recipe } from "../../recipe";

export function categorizeIngredients(allIngredients: string[]): CategorizedFilters {
    const categorized = {};
    allIngredients.forEach(ingredient => {
        const ingredientToAdd = stripIngredientName(findSubstitute(ingredient));

        const category = findCategory(ingredientToAdd);

        if (categorized[category]) {
            if (
                !_.findKey(
                    categorized[category],
                    (ing: { name: string }) => ing.name === ingredientToAdd
                )
            ) {
                categorized[category].push({ name: ingredientToAdd, isChecked: false });
            }
        } else {
            categorized[category] = [{ name: ingredientToAdd, isChecked: false }];
        }
    });
    return categorized;
}

export function findSubstitute(ingredient: string): string {
    for (const substitute in SUBSTITUTES) {
        if (SUBSTITUTES[substitute].includes(ingredient)) {
            return substitute;
        }
    }
    return ingredient;
}

export function findCategory(ingredient: string): string {
    for (const ingredientClass in INGREDIENT_CLASSES) {
        if (INGREDIENT_CLASSES[ingredientClass].includes(ingredient)) {
            return ingredientClass;
        }
    }
    return "Muut";
}

export function stripIngredientName(word: string): string {
    const splitted = word.split(" ");
    if (splitted.length === 1) {
        return word;
    } else {
        for (const ignoreWord of IGNORED_WORDS) {
            if (splitted.indexOf(ignoreWord) !== -1) {
                splitted.splice(splitted.indexOf(ignoreWord), 1);
            }
        }
        return splitted.join(" ");
    }
}

export function filterRecipes(filters: string[], recipes: Recipe[]): string[] {
    const availableRecipes = recipes.filter(recipe => {
        const ingredients = recipe.ingredients
            .map(ingredient => ingredient.name)
            .filter(ingredientName => !!ingredientName)
            .map(ingredientName => findSubstitute(stripIngredientName(ingredientName)));

        return filters.every(filter => ingredients.indexOf(filter) !== -1);
    });
    return availableRecipes.map(recipe => recipe.name);
}
