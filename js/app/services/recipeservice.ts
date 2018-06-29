/**
 * Created by Eero Saarinen (eero.saarinen@hotmail.fi)
 * Created under Creative Commons licence
 */

import { Recipe, Ingredient } from "../recipe";
import { environment } from "../../environments/environment";
import * as $ from "jquery";
import _ from "underscore";
import { showErrorDialog } from "../commonComponents/modalDialog";
import { BASIC_INGREDIENTS } from "../components/filtering/filteringConstants";
import { isCached, getRecipeFromCache } from "../utils/cacheUtils";

const serverUrl = environment.apiUrl;

export function getRecipes(): Promise<Recipe[]> {
    return $
        .ajax({
            url: serverUrl + "/getRecipes",
            dataType: "json",
        })
        .catch(error => console.log(error));
}

export async function getAllIngredients() {
    const recipes = await getRecipes();
    const allIngredients = recipes.map(recipe =>
        recipe.ingredients.map(ingredient => ingredient.name)
    );
    return _.flatten(allIngredients).filter((ingredient, index, array) => {
        return (
            array.indexOf(ingredient) === index &&
            ingredient &&
            BASIC_INGREDIENTS.indexOf(ingredient) === -1
        );
    });
}

export async function getRecipeNames(): Promise<string[]> {
    const recipes = await getRecipes();
    return recipes.map(recipe => recipe.name);
}

export class RecipeService {
    private serverUrl: string;

    constructor() {
        this.serverUrl = environment.apiUrl;
    }

    getRecipes(): Promise<Recipe[]> {
        return $.ajax({
            url: this.serverUrl + "/getRecipes",
            dataType: "json",
        });
    }

    getCategories(): Promise<String[]> {
        return this.getRecipes()
            .then(recipes => {
                let categories = ["Kaikki"];
                for (let i = 0; i < recipes.length; i++) {
                    if (categories.indexOf(recipes[i].category) === -1) {
                        categories.push(recipes[i].category);
                    }
                }
                return categories;
            })
            .catch(this.handleError);
    }

    getRecipesWithCategory(category: string): Promise<Recipe[]> {
        return this.getRecipes()
            .then(recipes => {
                if (category === "Kaikki") {
                    return recipes;
                }
                let wantedRecipes = [];
                for (let i = 0; i < recipes.length; i++) {
                    if (recipes[i].category === category) {
                        wantedRecipes.push(recipes[i]);
                    }
                }
                return wantedRecipes;
            })
            .catch(this.handleError);
    }

    async getRecipe(name) {
        try {
            const recipes = await this.getRecipes();
            return recipes.find(recipe => recipe.name === name);
        } catch (error) {
            if (isCached(name)) {
                return getRecipeFromCache(name);
            } else {
                this.handleError(error);
            }
        }
    }

    putRecipe(data: any): any {
        return $
            .ajax({
                type: "post",
                url: this.serverUrl + "/putRecipe/",
                data: JSON.stringify(data),
                contentType: "application/json",
            })
            .catch(this.handleError);
    }

    editRecipe(data: Recipe) {
        return $
            .ajax({
                type: "post",
                url: this.serverUrl + "/editRecipe/" + data.name,
                data: JSON.stringify(data),
                contentType: "application/json",
            })
            .catch(this.handleError);
    }

    deleteRecipe(name: string) {
        return $
            .ajax({
                type: "delete",
                url: this.serverUrl + "/removeRecipe/" + name,
            })
            .catch(this.handleError);
    }

    private handleError(error: any): Promise<any> {
        console.log("virhe tapahtui", error);
        error = {
            header: "Virhe!",
            message: "Reseptiserveriin ei saatu yhteyttä, yritä hetken päästä uudestaan.",
        };
        showErrorDialog(error);
        return Promise.reject(error.message || error);
    }
}
