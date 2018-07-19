import * as React from "react";
import { Recipe, Ingredient, newSubtitle, newIngredient } from "../../recipe";
import { MoveButtons, RemoveButton } from "./recipeEditing";

type IngredientListFormProps = {
    recipe: Recipe;
    valueChangeHandler: Function;
    addIngredient: Function;
    removeIngredient: any;
    moveIngredient: Function;
};

export function IngredientListForm(props: IngredientListFormProps): any {
    return (
        <div className="recipeform-group ingredientlist">
            <div className="recipeform-group__header">Työvaiheet:</div>
            <IngredientsList
                ingredients={props.recipe.ingredients}
                valueChangeHandler={props.valueChangeHandler}
                removeIngredient={props.removeIngredient}
                moveIngredient={props.moveIngredient}
                addIngredient={props.addIngredient}
            />
            <button
                className="recipeform-add-button"
                type="button"
                onClick={() => props.addIngredient(newSubtitle())}
            >
                Lisää alaotsikko
            </button>
            <button
                className="recipeform-add-button"
                type="button"
                onClick={() => props.addIngredient(newIngredient())}
            >
                Lisää aines
            </button>
        </div>
    );
}

type IngredientListProps = {
    ingredients: Ingredient[];
    valueChangeHandler: any;
    removeIngredient: any;
    moveIngredient: Function;
    addIngredient: Function;
};

function IngredientsList(props: IngredientListProps): any {
    return props.ingredients.map((ingredient: Ingredient, index: number) => {
        if (ingredient.subtitle) {
            return (
                <div className="ingredient-block" key={index}>
                    <MoveButtons index={index} moveFunction={props.moveIngredient} />
                    <div className="recipeform-subtitle-group">
                        <label className="recipeform-block">
                            Alaotsikko:
                            <input
                                className="recipeform__input ingredient-subtitle-field"
                                onChange={event =>
                                    props.valueChangeHandler(index, "subtitle", event.target.value)
                                }
                                value={ingredient.subtitle}
                                onKeyDown={event => {
                                    if (event.key === "Enter") {
                                        props.addIngredient(newIngredient());
                                    }
                                }}
                            />
                        </label>
                    </div>
                    <RemoveButton removeFunction={() => props.removeIngredient(index)} />
                </div>
            );
        } else {
            return (
                <div className="ingredient-block" key={index}>
                    <MoveButtons index={index} moveFunction={props.moveIngredient} />
                    <div className="recipeform-ingredient-quantity-group">
                        <label className="recipeform-block">
                            Määrä:
                            <input
                                className="recipeform__input ingredient-quantity-field"
                                type="number"
                                onChange={event =>
                                    props.valueChangeHandler(index, "quantity", event.target.value)
                                }
                                value={ingredient.quantity}
                            />
                        </label>
                    </div>
                    <div className="recipeform-ingredient-unit-group">
                        <label className="recipeform-block">
                            Yksikkö:
                            <input
                                className="recipeform__input ingredient-unit-field"
                                onChange={event =>
                                    props.valueChangeHandler(index, "unit", event.target.value)
                                }
                                value={ingredient.unit}
                            />
                        </label>
                    </div>
                    <div className="recipeform-ingredient-name-group">
                        <label className="recipeform-block">
                            Nimi:
                            <input
                                className="recipeform__input ingredient-name-field"
                                onChange={event =>
                                    props.valueChangeHandler(index, "name", event.target.value)
                                }
                                value={ingredient.name}
                                onKeyDown={event => {
                                    if (event.key === "Enter") {
                                        props.addIngredient(newIngredient());
                                    }
                                }}
                            />
                        </label>
                    </div>
                    <RemoveButton removeFunction={() => props.removeIngredient(index)} />
                </div>
            );
        }
    });
}
