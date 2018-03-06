import React from "react";
import { Recipe, Ingredient } from "../recipe";

type IngredientListFormProps = {
    recipe: Recipe,
    valueChangeHandler: Function,
    addIngredientHandler: any,
    removeIngredient:any
}

export function IngredientListForm(props:IngredientListFormProps):any {
    return <div className="recipeform-group ingredientlist">
        <IngredientsList ingredients={props.recipe.ingredients}
                         valueChangeHandler={props.valueChangeHandler}
                         removeIngredient={props.removeIngredient}/>
        <button onClick={props.addIngredientHandler}>Lisää alaotsikko</button>
    </div>
}

function IngredientsList(props:{ingredients:Ingredient[], valueChangeHandler: any, removeIngredient: any}):any {
    return props.ingredients.map((ingredient, index) => {
        if(ingredient.subtitle) {
            return <div className="recipeform-subtitle-group">
                <label className="recipeform-block">Alaotsikko:
                        <input className="recipeform__input ingredient-subtitle-field"
                               onChange={props.valueChangeHandler}
                               value={ingredient.subtitle}
                               name={index.toString()}
                               key={index}/>
                </label>
                <button onClick={() => props.removeIngredient(index)}>Poista</button>
            </div>
        }
    });
}