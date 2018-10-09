import * as React from "react";
import { RoundTo2Decimals } from "../../utils/maths";
import { Ingredient as IngredientType } from "../../recipe";
import { LoadingPot } from "../../commonComponents/loadSpinner";

export function IngredientList(props: { ingredients: IngredientType[]; showEditDialog: Function }) {
    return (
        <ul className="ingredientList">
            <Ingredients ingredients={props.ingredients} showEditDialog={props.showEditDialog} />
        </ul>
    );
}

export function Ingredients(props: {
    ingredients: IngredientType[];
    showEditDialog: Function;
}): any {
    if (props.ingredients.length !== 0) {
        return props.ingredients.map(ingredient => {
            if (ingredient.subtitle) {
                return <Subtitle>{ingredient.subtitle}</Subtitle>;
            } else {
                return (
                    <Ingredient
                        quantity={ingredient.quantity}
                        name={ingredient.name}
                        unit={ingredient.unit}
                    />
                );
            }
        });
    } else {
        return <LoadingPot />;
    }
}

const Ingredient: React.SFC<{ quantity: number; unit: string; name: string; }> = ({
    quantity,
    unit,
    name,
}) => (
    <li className="ingredientList__ingredient-container" key={name}>
        <div
            className="ingredientList__ingredient-quantity"
            /*onClick={() => showEditDialog(index)}*/
        >
            {quantity !== 0 && RoundTo2Decimals(quantity)} {unit}
        </div>
        <div className="ingredientList__ingredient-name">{name}</div>
    </li>
);

const Subtitle: React.SFC<{}> = props => (
    <div className="ingredientList__ingredient-subtitle" key={props.children.toString()}>
        {props.children}
    </div>
);
