import React from "react";
import { Recipe, Ingredient, newSubtitle, newIngredient } from "../recipe";

type IngredientListFormProps = {
    recipe: Recipe,
    valueChangeHandler: Function,
    addIngredient: Function,
    removeIngredient:any
}

export function IngredientListForm(props:IngredientListFormProps):any {
    return <div className="recipeform-group ingredientlist">
        <IngredientsList ingredients={props.recipe.ingredients}
                         valueChangeHandler={props.valueChangeHandler}
                         removeIngredient={props.removeIngredient}/>
        <button onClick={() => props.addIngredient(newSubtitle())}>Lisää alaotsikko</button>
        <button onClick={() => props.addIngredient(newIngredient())}>Lisää aines</button>
    </div>
}

function IngredientsList(props:{ingredients:Ingredient[], valueChangeHandler: any, removeIngredient: any}):any {
    return props.ingredients.map((ingredient:Ingredient, index:number) => {
        if(ingredient.subtitle) {
            return <div className="ingredient-block" key={index}>
            <div className="recipeform-subtitle-group">
                <label className="recipeform-block">Alaotsikko:
                        <input className="recipeform__input ingredient-subtitle-field"
                               onChange={(event) => props.valueChangeHandler(index, "subtitle", event.target.value)}
                               value={ingredient.subtitle} />
                </label>
                <button onClick={() => props.removeIngredient(index)}>Poista</button>
            </div>
            </div>
        } else {
            return <div className="ingredient-block" key={index}>
            <div className="recipeform-ingredient-quantity-group">
                <label className="recipeform-block">Määrä:
                    <input className="recipeform__input ingredient-quantity-field"
                           onChange={event => props.valueChangeHandler(index, "quantity", event.target.value)}
                           value={ingredient.quantity} />
                </label>
            </div>
            <div className="recipeform-ingredient-unit-group">
                <label className="recipeform-block">Yksikkö:
                    <input className="recipeform__input ingredient-unit-field"
                           onChange={event => props.valueChangeHandler(index, "unit", event.target.value)}
                           value={ingredient.unit} />
                </label>
            </div>
            <div className="recipeform-ingredient-name-group">
                <label className="recipeform-block">Nimi:
                    <input className="recipeform__input ingredient-name-field"
                           onChange={event => props.valueChangeHandler(index, "name", event.target.value)}
                           value={ingredient.name} />
                </label>
            </div>
            <button onClick={() => props.removeIngredient(index)}>Poista</button>
            </div>
        }
    });
}