import { getRecipeNames } from "../../services/recipeservice";

export async function ValidateName(recipeName: string, name: string) {
    if (name.length === 0) {
        return {
            isValid: false,
            message: "Reseptillä täytyy olla nimi",
        };
    }

    const allRecipes = await getRecipeNames();
    if (allRecipes.indexOf(name) !== -1 && recipeName !== name) {
        return {
            isValid: false,
            message: "Saman niminen resepti on jo olemassa",
        };
    }

    return {
        isValid: true,
        message: "",
    };
}

export function noSpecialChars(name) {
    return !/("|'|`|´|;)/.test(name);
}

export function notEmpty(name) {
    return String(name).length > 0;
}

export function isNumeric(input) {
    return /\d/.test(input);
}

export function isPositive(input) {
    return input >= 0;
}
