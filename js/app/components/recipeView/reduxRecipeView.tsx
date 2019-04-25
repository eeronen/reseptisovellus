import * as React from "react";
import { Recipe } from "../../recipe";
import { IngredientList } from "./ingredients";
import { InstructionList } from "./instructions";
import { PortionControl } from "./portions";
import { PortionDialog } from "./portionDialog";

import { store, selectors, actions } from "../../state";
import { connect } from "react-redux";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { setPortionsMultiplierWithPortionsNumber } from "../../state/operations";
import { FavoriteControl } from "./favoriteControl";
import { addToHistory } from "../../utils/historyUtils";

interface OwnProps {
    recipeName: string;
}

interface StateProps {
    recipe: Recipe;
    portionMultiplier: number;
    isInEditMode: boolean;
    editableIndex: number;
    portions: number;
    recipesLoaded: boolean;
}

interface DispatchProps {
    setEditableIndex: (index: number) => void;
    setPortions: (portions: number) => void;
    resetEditMode: () => void;
    resetPortions: () => void;
}

type RecipeViewProps = OwnProps & StateProps & DispatchProps;

const mapStateToProps = (state, ownProps: OwnProps) => {
    const recipeName = ownProps.recipeName;
    const recipe = selectors.getRecipeByName(state, recipeName) || new Recipe();
    const portionMultiplier = selectors.getPortionsMultiplier(state);
    const isInEditMode = selectors.getEditMode(state);
    const editableIndex = selectors.getEditableIndex(state);
    const portions = recipe.portions * portionMultiplier;
    const recipesLoaded = selectors.isRecipesLoaded(state);

    return {
        recipe,
        portionMultiplier,
        isInEditMode,
        editableIndex,
        portions,
        recipeName,
        recipesLoaded,
    };
};

const mapDispatchToProps = (dispatch, ownProps: OwnProps) => {
    const recipeName = ownProps.recipeName;
    return {
        setEditableIndex: index => {
            dispatch(actions.setEditableIndex(index));
        },
        resetEditMode: () => {
            dispatch(actions.resetEditMode());
        },
        setPortions: newPortions => {
            setPortionsMultiplierWithPortionsNumber(
                dispatch,
                store.getState(),
                recipeName,
                newPortions
            );
        },
        resetPortions: () => {
            dispatch(actions.setPortionsMultiplier(1));
        },
    };
};

class RecipeView extends React.Component<RecipeViewProps, {}> {
    componentDidUpdate(prevProps: RecipeViewProps) {
        if (prevProps.recipeName !== this.props.recipeName) {
            this.props.resetPortions();
            addToHistory(this.props.recipeName);
        }
    }

    render() {
        if (!this.props.recipesLoaded) {
            return <LoadingSpinner />;
        } else {
            return (
                <div className="recipe-details__content">
                    <RecipeViewHeader recipeName={this.props.recipeName} />
                    <PortionControl
                        portions={this.props.portions}
                        updatePortions={this.props.setPortions}
                    />
                    <IngredientList
                        ingredients={this.props.recipe.ingredients.map(ingredient => ({
                            ...ingredient,
                            quantity: ingredient.quantity * this.props.portionMultiplier,
                        }))}
                        showEditDialog={this.props.setEditableIndex}
                    />
                    <InstructionList instructions={this.props.recipe.instructions} />
                    {this.props.isInEditMode ? (
                        <PortionDialog
                            ingredientName={
                                this.props.recipe.ingredients[this.props.editableIndex].name
                            }
                            cancelFn={this.props.resetEditMode}
                            setFunction={newQuantity => {
                                const originalQuantity = this.props.recipe.ingredients[
                                    this.props.editableIndex
                                ].quantity;
                                const portionsOnRecipe = this.props.recipe.portions || 1;

                                const newPortions =
                                    (newQuantity / originalQuantity) * portionsOnRecipe;

                                this.props.setEditableIndex(undefined);
                                this.props.setPortions(newPortions);
                            }}
                        />
                    ) : null}
                </div>
            );
        }
    }
}

export const ConnectedRecipeView = connect(
    mapStateToProps,
    mapDispatchToProps
)(RecipeView);

export function RecipeViewHeader(props: { recipeName: string }) {
    return (
        <div className="recipe-details__header">
            {props.recipeName}
            <FavoriteControl recipeName={props.recipeName} />
        </div>
    );
}
