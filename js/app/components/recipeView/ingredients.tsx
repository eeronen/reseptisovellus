import * as React from "react";
import { RoundTo2Decimals } from "../../utils/maths";
import { Ingredient } from "../../recipe";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

export function IngredientList(props: { ingredients: Ingredient[]; showEditDialog: Function }) {
    return (
        <ul className="ingredientList">
            <Ingredients ingredients={props.ingredients} showEditDialog={props.showEditDialog} />
        </ul>
    );
}

export function Ingredients(props: { ingredients: Ingredient[]; showEditDialog: Function }): any {
    if (props.ingredients.length !== 0) {
        return props.ingredients.map((ingredient, index) => {
            if (ingredient.subtitle) {
                return (
                    <div className="ingredientList__ingredient-subtitle" key={index}>
                        {ingredient.subtitle}
                    </div>
                );
            } else {
                return (
                    <li className="ingredientList__ingredient-container" key={index}>
                        <div
                            className="ingredientList__ingredient-quantity"
                            onClick={() => props.showEditDialog(index)}
                        >
                            {ingredient.quantity !== 0 && RoundTo2Decimals(ingredient.quantity)}{" "}
                            {ingredient.unit}
                        </div>
                        <div className="ingredientList__ingredient-name">{ingredient.name}</div>
                    </li>
                );
            }
        });
    } else {
        return <LoadingSpinner />;
    }
}
