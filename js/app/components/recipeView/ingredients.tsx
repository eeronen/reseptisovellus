import * as React from "react";
import { RoundTo2Decimals } from "../../utils/maths";
import { Ingredient } from "../../recipe";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { StoreState, selectors, actions, store } from "../../state";
import { Dispatch } from "redux";
import { connect } from "react-redux";
import { setPortionsMultiplierWithPortionsNumber } from "../../state/operations";

interface OwnProps {
    recipeName: string;
}

interface StateProps {
    ingredients: Ingredient[];
    portionMultiplier: number;
    isInEditMode: boolean;
    editableIndex: number;
    originalPortions: number;
}

interface DispatchProps {
    setEditableIndex: (index: number) => void;
    setPortions: (portions: number) => void;
}

type IngredientListProps = OwnProps & StateProps & DispatchProps;

export const IngredientList: React.FC<IngredientListProps> = props => {
    if (props.ingredients.length !== 0) {
        return (
            <ul className="ingredientList">
                {props.ingredients.map((ingredient, index) => {
                    const wholeName = [ingredient.prefix, ingredient.name, ingredient.postfix]
                        .filter(str => str !== undefined)
                        .join(" ");
                    if (ingredient.subtitle) {
                        return (
                            <div className="ingredientList__ingredient-subtitle" key={index}>
                                {ingredient.subtitle}
                            </div>
                        );
                    }
                    if (props.editableIndex === index) {
                        return (
                            <li className="ingredientList__ingredient-container" key={index}>
                                <input
                                    className="ingredientList__ingredient-quantity ingredientList__ingredient-quantity--input"
                                    type="number"
                                    min={0}
                                    onBlur={() => props.setEditableIndex(undefined)}
                                    autoFocus={true}
                                    onFocus={e => e.target.select()}
                                    onChange={event => {
                                        const newQuantity = Number(event.target.value);

                                        const originalQuantity = ingredient.quantity;
                                        const portionsOnRecipe = props.originalPortions || 1;

                                        const newPortions =
                                            (newQuantity / originalQuantity) * portionsOnRecipe;
                                        props.setPortions(newPortions);
                                    }}
                                    onKeyPress={event => {
                                        if (event.key === "Enter") {
                                            props.setEditableIndex(undefined);
                                        }
                                    }}
                                    defaultValue={RoundTo2Decimals(
                                        ingredient.quantity * props.portionMultiplier
                                    )}
                                />
                                <div className="ingredientList__ingredient-name">{wholeName}</div>
                            </li>
                        );
                    } else {
                        return (
                            <li className="ingredientList__ingredient-container" key={index}>
                                <div
                                    className="ingredientList__ingredient-quantity"
                                    onClick={() => props.setEditableIndex(index)}
                                >
                                    {ingredient.quantity !== 0 &&
                                        RoundTo2Decimals(
                                            ingredient.quantity * props.portionMultiplier
                                        )}{" "}
                                    {ingredient.unit}
                                </div>
                                <div className="ingredientList__ingredient-name">{wholeName}</div>
                            </li>
                        );
                    }
                })}
            </ul>
        );
    } else {
        return <LoadingSpinner />;
    }
};

const mapStateToProps = (state: StoreState, ownProps: OwnProps): StateProps => {
    const portionMultiplier = selectors.getPortionsMultiplier(state);
    const recipe = selectors.getRecipeByName(state, ownProps.recipeName);
    const isInEditMode = selectors.getEditMode(state);
    const editableIndex = selectors.getEditableIndex(state);
    const originalPortions = recipe.portions;
    const ingredients = recipe.ingredients;
    return {
        ingredients,
        isInEditMode,
        editableIndex,
        portionMultiplier,
        originalPortions,
    };
};

const mapDispatchToProps = (dispatch: Dispatch, ownProps: OwnProps): DispatchProps => ({
    setEditableIndex: index => {
        dispatch(actions.setEditableIndex(index));
    },
    setPortions: portions => {
        setPortionsMultiplierWithPortionsNumber(
            dispatch,
            store.getState(),
            ownProps.recipeName,
            portions
        );
    },
});

export const ConnectedIngredientList = connect(
    mapStateToProps,
    mapDispatchToProps
)(IngredientList);
