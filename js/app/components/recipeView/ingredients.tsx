import * as React from "react";
import { RoundTo2Decimals } from "../../utils/maths";
import { Ingredient } from "../../recipe";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

export const IngredientList: React.FC<{
    ingredients: Ingredient[];
    showEditDialog: (index: number) => void;
}> = props => (
    <ul className="ingredientList">
        <Ingredients ingredients={props.ingredients} showEditDialog={props.showEditDialog} />
    </ul>
);

export const Ingredients: React.FC<{
    ingredients: Ingredient[];
    showEditDialog: (index: number) => void;
}> = props => {
    if (props.ingredients.length !== 0) {
        return (
            <>
                {props.ingredients.map((ingredient, index) => {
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
                                    {ingredient.quantity !== 0 &&
                                        RoundTo2Decimals(ingredient.quantity)}{" "}
                                    {ingredient.unit}
                                </div>
                                <div className="ingredientList__ingredient-name">
                                    {ingredient.name}
                                </div>
                            </li>
                        );
                    }
                })}
            </>
        );
    } else {
        return <LoadingSpinner />;
    }
};
