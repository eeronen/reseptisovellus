/**
 * Created by Eero Saarinen (eero.saarinen@hotmail.fi)
 * Created under Creative Commons licence
 */

import { Recipe } from '../recipe';
import { environment } from '../../environments/environment'
import * as $ from 'jquery';

export default class recipeservice {
    private serverUrl: string;

    constructor() {
        this.serverUrl = environment.apiUrl;
    }

    getRecipes(): Promise<Recipe> {
        return $.get(this.serverUrl + '/getRecipes', response => {
            return response.json() as Recipe[];
        });
    }
}