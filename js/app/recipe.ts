/**
 * Created by Eero Saarinen (eero.saarinen@hotmail.fi)
 * Created under Creative Commons licence
 */

export class Recipe {
    name: string;
    category: string;
    portions: number;
    cookingTime: number;
    ingredients: Ingredient[];
    instructions: string[];
    description: string;

    constructor() {
        this.name = "";
        this.category = "Muut";
        this.portions = 0;
        this.cookingTime = 0;
        this.ingredients = [];
        this.instructions = [];
        this.description = "";
    }
}

export class Ingredient {
    name?: string;
    quantity?: number;
    unit?: string;
    subtitle?: string;

    constructor(isIngredient: Boolean, value?: string) {
        if (!isIngredient) {
            this.subtitle = value;
        } else {
            this.name = "";
            this.quantity = 0;
            this.unit = "";
        }
    }
}

export function newSubtitle(subtitle) {
    return new Ingredient(false, subtitle);
}

export function newIngredient() {
    return new Ingredient(true);
}
