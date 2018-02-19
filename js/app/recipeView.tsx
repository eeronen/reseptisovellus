import React from 'react';
import { Link } from "react-router-dom";
import { RecipeService } from "./services/recipeservice";
import { Recipe, Ingredient } from "./recipe";
import { LoadingSpinner } from "./commonComponents/loadSpinner";

export class RecipeView extends React.Component<{recipeName: string}, {recipe: Recipe}>  {
    private recipeService: RecipeService;
    private recipeName: string;

    constructor(props) {
        super(props);
        this.recipeName = this.props.recipeName;
        this.recipeService = new RecipeService();
        this.state = {
            recipe: new Recipe()
        };

        this.updateRecipe();
    }

    async updateRecipe() {
        const recipe = await this.recipeService.getRecipe(this.recipeName);
        this.setState({
            recipe: recipe
        });
    }

    render() {
        return <div className="recipe-details">
            <div className="recipe-name-header">{this.recipeName}</div>
            <IngredientList ingredients={this.state.recipe.ingredients} />
            <InstructionList instructions={this.state.recipe.instructions} />
        </div>;
    }
}

function InstructionList(props: {instructions: string[]}): any {
    if(props.instructions) {
        return props.instructions.map((instruction, i) => {
            return <li key={i}>{instruction}</li>
        });
    } else {
        return <LoadingSpinner />
    }
}

function IngredientList(props: {ingredients: Ingredient[]}): any {
    if(props.ingredients) {
        return props.ingredients.map(ingredient => {
            if (ingredient.subtitle) {
                return <li key={ingredient.subtitle}>{ingredient.subtitle}</li>
            } else {
                return <IngredientLine ingredient={ingredient} key={ingredient.name} />
            }
        });
    } else {
        return <LoadingSpinner />
    }
}

function IngredientLine(props: {ingredient: Ingredient}): JSX.Element {
    return <li>{props.ingredient.quantity} {props.ingredient.unit} {props.ingredient.name}</li>
}