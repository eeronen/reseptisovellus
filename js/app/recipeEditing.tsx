import React from "react";
import { RecipeService } from "./services/recipeservice";
import { Recipe } from "./recipe";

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
        console.log(this.state);
        this.handleInputChange = this.handleInputChange.bind(this);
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

    render() {
        return <div>
            <div className="recipeform-header">Lisää Resepti</div>
            <div className="recipeform">
                <BasicInfo recipe={this.state} changeHandler={this.handleInputChange}/>
            </div>
        </div>;
    }
}

function BasicInfo(props: {recipe: Recipe, changeHandler: any}) {
    return <div className="recipeform-group recipeform_basic-info">
        <label className="recipeform-block">Reseptin nimi:
            <input  className="recipeform_input"
                    name="name"
                    value={props.recipe.name}
                    onChange={props.changeHandler} />
        </label>

        <label className="recipeform-block">Kategoria:
            <input  className="recipeform_input"
                    name="category"
                    value={props.recipe.category}
                    onChange={props.changeHandler} />
        </label>

        <label className="recipeform-block">Valmistusaika tunteina:
            <input  className="recipeform_input"
                    name="cookingTime"
                    type="number"
                    value={props.recipe.cookingTime}
                    onChange={props.changeHandler} />
        </label>

        <label className="recipeform-block">Annokset:
            <input  className="recipeform_input"
                    name="portions"
                    type="number"
                    value={props.recipe.portions}
                    onChange={props.changeHandler} />
        </label>
    </div>
}
