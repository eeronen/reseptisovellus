/**
 * Created by Eero Saarinen (eero.saarinen@hotmail.fi)
 * Created under Creative Commons licence
 */

import { Recipe } from '../recipe';
import { environment } from '../../environments/environment'
import * as $ from 'jquery';

export class RecipeService {
    private serverUrl: string;

    constructor() {
        this.serverUrl = environment.apiUrl;
    }
    
    getRecipes(): Promise<Recipe[]> {
        return $.ajax({
            url: this.serverUrl + '/getRecipes',
            dataType: 'json'
        });
    }

    getCategories(): Promise<String[]> {
        return this.getRecipes().then(recipes => {
            let categories = ['Kaikki']
            for (let i = 0; i < recipes.length; i++) {
                if (categories.indexOf(recipes[i].category) === -1) {
                    categories.push(recipes[i].category);
                }
            }
            return categories
        });
    }

    getRecipesWithCategory(category: string): Promise<Recipe[]> {
        return this.getRecipes().then(recipes => {
            if(category === "Kaikki") {
                return recipes;
            }
            let wantedRecipes = [];
            for(let i = 0; i < recipes.length; i++) {
                if(recipes[i].category === category) {
                    wantedRecipes.push(recipes[i]);
                }
            }
            return wantedRecipes;
        });
    }

    async getRecipe(name) {
         const recipes = await this.getRecipes();
         return recipes.find(recipe => recipe.name === name);
    }
}