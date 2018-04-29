import { getRecipeNames } from "../services/recipeservice";

export async function ValidateName(name:string, recipeName: string): Promise<{isValid: boolean, message: string}> {
    if (name.length === 0) {
        return {
            isValid: false,
            message: "Reseptillä täytyy olla nimi"
        };
    }

    const allRecipes = await getRecipeNames();
    if (allRecipes.indexOf(name) !== -1 && !(recipeName === "uusi" || recipeName === name)) {
        return {
            isValid: false,
            message: "Saman niminen resepti on jo olemassa"
        } 
    }

    return {
        isValid: true,
        message: ""
    };
}