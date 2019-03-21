import * as React from "react";
import { bindAll } from "../../utils";
import { getRecipe } from "../../services/recipeservice";
import { Recipe } from "../../recipe";
import { showErrorDialog } from "../../commonComponents/modalDialog";
import { addToHistory } from "../../utils/historyUtils";
import { IngredientList } from "./ingredients";
import { InstructionList } from "./instructions";
import { PortionControl } from "./portions";
import { FavoriteControl } from "./favoriteControl";
import { PortionDialog } from "./portionDialog";

import { store } from "../../state";

interface RecipeViewState {
    recipe: Recipe;
    portions: number;
    portionMultiplier: number;
    isInEditMode: boolean;
    editableIndex: number;
}

export class RecipeView extends React.Component<{ recipeName: string }, RecipeViewState> {
    constructor(props) {
        super(props);
        this.state = {
            recipe: new Recipe(),
            portions: 1,
            portionMultiplier: 1,
            isInEditMode: false,
            editableIndex: 0,
        };

        this.updateRecipe();

        bindAll(this, "showEditPortionsDialog", "calculateNewPortions");
    }

    componentWillReceiveProps(_props) {
        this.updateRecipe();
    }

    async updateRecipe() {
        const recipe = await getRecipe(this.props.recipeName);
        if (recipe) {
            this.setState({
                recipe,
                portions: recipe.portions,
            });
            addToHistory(this.state.recipe.name);
        } else {
            showErrorDialog({
                header: "Virhe",
                message: `Reseptiä ${this.props.recipeName} ei löytynyt.`,
            });
        }
    }

    render() {
        return (
            <div className="recipe-details__content">
                <RecipeViewHeader recipeName={this.props.recipeName} />
                <PortionControl
                    portions={this.state.portions}
                    updatePortions={this.updatePortions.bind(this)}
                />
                <IngredientList
                    ingredients={this.getMultipliedIngredients()}
                    showEditDialog={this.showEditPortionsDialog}
                />
                <InstructionList instructions={this.state.recipe.instructions} />
                {this.state.isInEditMode ? (
                    <PortionDialog
                        ingredientName={
                            this.state.recipe.ingredients[this.state.editableIndex].name
                        }
                        cancelFn={() => this.setState({ isInEditMode: false })}
                        setFunction={this.calculateNewPortions}
                    />
                ) : null}
            </div>
        );
    }

    calculateNewPortions(newQuantity) {
        const originalQuantity = this.state.recipe.ingredients[this.state.editableIndex].quantity;
        const portionsOnRecipe = this.state.recipe.portions || 1;

        const newPortions = (newQuantity / originalQuantity) * portionsOnRecipe;

        this.setState({
            isInEditMode: false,
        });
        this.updatePortions(newPortions);
    }

    updatePortions(newPortions) {
        if (newPortions > 0) {
            const recipePortions = this.state.recipe.portions || 1;
            const newPortionMultiplier = newPortions !== 0 ? newPortions / recipePortions : 1;
            this.setState({
                portions: newPortions,
                portionMultiplier: newPortionMultiplier,
            });
        }
    }

    getMultipliedIngredients() {
        return this.state.recipe.ingredients.map(ingredient => ({
            ...ingredient,
            quantity: ingredient.quantity * this.state.portionMultiplier,
        }));
    }

    showEditPortionsDialog(ingredientIndex: number) {
        if (this.state.recipe.ingredients[ingredientIndex].quantity !== 0) {
            this.setState({
                editableIndex: ingredientIndex,
                isInEditMode: true,
            });
        }
    }

    componentDidUpdate() {
        if (this.state.isInEditMode) {
            document.getElementById("modal-input").focus();
        }
    }
}

export function RecipeViewHeader(props: { recipeName: string }) {
    return (
        <div className="recipe-details__header">
            {props.recipeName}
            <FavoriteControl recipeName={props.recipeName} />
        </div>
    );
}
