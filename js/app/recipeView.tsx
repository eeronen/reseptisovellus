import React from 'react';
import { Link } from "react-router-dom";
import { RecipeService } from "./services/recipeservice";
import { Recipe, Ingredient } from "./recipe";
import { LoadingSpinner } from "./commonComponents/loadSpinner";
import { RoundTo2Decimals } from "./utils/maths";

interface RecipeViewState {
    recipe: Recipe,
    portions: number,
    portionMultiplier: number
}

export class RecipeView extends React.Component<{recipeName: string}, RecipeViewState>  {
    private recipeService: RecipeService;
    private recipeName: string;

    constructor(props) {
        super(props);
        this.recipeName = this.props.recipeName;
        this.recipeService = new RecipeService();
        this.state = {
            recipe: new Recipe(),
            portions: 0,
            portionMultiplier: 1
        };        

        this.updateRecipe();
    }

    async updateRecipe() {
        const recipe = await this.recipeService.getRecipe(this.recipeName);
        this.setState({
            recipe: recipe,
            portions: recipe.portions,
        });
    }

    render() {
        return <div className="recipe-details__content">
            <div className="recipe-details__header">{this.recipeName}</div>

            <PortionControl portions={this.state.portions}
                            updatePortions={this.updatePortions.bind(this)} />

            <ul className="ingredientList">
                <IngredientList ingredients={this.state.recipe.ingredients}
                                portionMultiplier={this.state.portionMultiplier} />
            </ul>

            <ol>
                <InstructionList instructions={this.state.recipe.instructions} />
            </ol>
        </div>;
    }

    updatePortions(newPortions) {
        if (newPortions > 0) {
            const newPortionMultiplier = newPortions !== 0 ? newPortions / this.state.recipe.portions : 1
            this.setState({
                portions : newPortions,
                portionMultiplier: newPortionMultiplier
            });
        }
    }
}

function InstructionList(props: {instructions: string[]}): any {
    if(props.instructions) {
        return props.instructions.map((instruction, i) => {
            return <li className="instructionsList__instruction" key={i}>{instruction}</li>
        });
    } else {
        return null;
    }
}

function IngredientList(props: {ingredients: Ingredient[], portionMultiplier: number}): any {
    if(props.ingredients.length !== 0) {
        return props.ingredients.map((ingredient, index) => {
            if (ingredient.subtitle) {
                return <div className="ingredientList__ingredient-subtitle" key={index}>{ingredient.subtitle}</div>
            } else {
                return <li className="ingredientList__ingredient-container" key={index}>
                    <div className="ingredientList__ingredient-quantity">
                        {ingredient.quantity !== 0 && 
                            RoundTo2Decimals(ingredient.quantity * props.portionMultiplier)} {ingredient.unit
                        }
                    </div>
                    <div className="ingredientList__ingredient-name">
                        {ingredient.name}
                    </div>
                </li>
            }
        });
    } else {
        return <LoadingSpinner />
    }
}

function PortionControl(props: {portions: number, updatePortions: Function}): JSX.Element {
    const handlePlusClick = () => props.updatePortions(props.portions + 1);
    const handleMinusClick = () => props.updatePortions(props.portions - 1);  
    
    if (props.portions !== 0) {
        return <div className="portion-control__container">
            <label className="portion-control__portions-label">Annokset</label>
            <div onClick={handleMinusClick} className="portion-control__change-portions">-</div>
            <div className="portion-control__change-portions portion-control__portion-number">{props.portions}</div>
            <div onClick={handlePlusClick} className="portion-control__change-portions">+</div>            
        </div>
    } else {
        return null;
    }
}
