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
}
  
export class Ingredient {
    name: string;
    quantity: number;
    unit: string;
    subtitle: string;

    constructor(isIngredient: Boolean) {
        if (!isIngredient) {
            this.subtitle = ' ';
        } else {
            this.name = '';
            this.quantity = 0;
            this.unit = '';
        }
    }
}
  