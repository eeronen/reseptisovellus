import React from "react";
import { RecipeService } from "../services/recipeservice";
import { Recipe, Ingredient, newSubtitle } from "../recipe";
import { BasicInfoForm } from "./BasicInfoForm";
import { IngredientListForm } from "./IngredientListForm";

interface recipeEditingState {
    recipe: Recipe;
}

export class RecipeEditing extends React.Component <{recipeName: string}, Recipe> {
    private recipeService: RecipeService;
    
    constructor(props) {
        super(props);
        this.recipeService = new RecipeService();

        this.state = new Recipe();

        if (this.props.recipeName !== "uusi") {
            this.updateRecipe();
        }

        this.handleInputChange = this.handleInputChange.bind(this);
        this.addIngredient = this.addIngredient.bind(this);
        this.handleIngredientChange = this.handleIngredientChange.bind(this);
        this.removeIngredient = this.removeIngredient.bind(this);
    }

    updateRecipe() {

    }

    handleInputChange(event): void {
        const target = event.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const name = target.name;

        this.setState({
            [name]: value
        });
    }

    addIngredient(ingredient): void {
        this.state.ingredients.push(ingredient);
        this.setState({
            ingredients: this.state.ingredients
        });
    }

    handleIngredientChange(index:number, property:string, newValue:string): void {
        console.log(newValue)
        this.state.ingredients[index][property] = newValue;

        this.setState({
            ingredients: this.state.ingredients
        });
    }

    removeIngredient(index:number): void {
        this.state.ingredients.splice(index,1);

        this.setState({
            ingredients: this.state.ingredients
        });
    }

    render() {
        return <div>
            <div className="recipeform-header">Lisää Resepti</div>
            <div className="recipeform">
                <BasicInfoForm recipe={this.state} changeHandler={this.handleInputChange} />
                <IngredientListForm recipe={this.state} 
                                    valueChangeHandler={this.handleIngredientChange} 
                                    addIngredient={this.addIngredient} 
                                    removeIngredient={this.removeIngredient} />
            </div>
        </div>;
    }
}
