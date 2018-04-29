import { getRecipeNames } from "../services/recipeservice";

export async function ValidateName(name:string, recipeName: string): Promise<{isValid: boolean, message: string}> {
    if (name.length === 0) {
        return {
            isValid: false,
            message: "Reseptillä täytyy olla nimi"
        };
    }

    const allRecipes = await getRecipeNames();
    if (
        recipeName !== "uusi"
        && recipeName !== name
        && allRecipes.indexOf(name) !== -1
    ) {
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