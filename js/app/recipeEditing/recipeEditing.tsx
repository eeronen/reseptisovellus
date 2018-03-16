import React from "react";
import { RecipeService } from "../services/recipeservice";
import { Recipe, Ingredient, newSubtitle } from "../recipe";
import { BasicInfoForm } from "./BasicInfoForm";
import { IngredientListForm } from "./IngredientListForm";
import { InstructionListForm } from "./InstructionsListForm";
import { showModalDialog } from "../commonComponents/modalDialog";
import * as _ from "underscore";

//@ts-ignore
import arrowIcon from "../../assets/arrow-up.png";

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

        _.bindAll(this, 
            "handleInputChange",
            "addIngredient",
            "handleIngredientChange",
            "removeIngredient",
            "moveIngredient",
            "handleInstructionChange",
            "moveInstruction",
            "removeInstruction",
            "addInstruction",
            "onSubmit",
            "deleteRecipe",
            "updateRecipe"
        );
    }

    componentWillReceiveProps(newProps) {
        if (newProps.recipeName === "uusi") {
            this.setState(new Recipe());
        } else {
            this.updateRecipe();
        }
    }

    async updateRecipe() {
        const recipe = await this.recipeService.getRecipe(this.props.recipeName);
        this.setState(recipe);
    }

    handleInputChange(event): void {
        const target = event.target;
        const value = target.type === 'checkbox' ? target.checked : target.value;
        const parsedValue = parseFloat(target.value) || target.value;
        const name = target.name;

        this.setState({
            [name]: parsedValue
        });
    }

    isNewRecipe() {
        return this.props.recipeName === "uusi";
    }

    addIngredient(ingredient): void {
        this.state.ingredients.push(ingredient);
        this.setState({
            ingredients: this.state.ingredients
        });
    }

    handleIngredientChange(index:number, property:string, newValue:string): void {
        const parsedValue = parseFloat(newValue) || newValue;
        this.state.ingredients[index][property] = parsedValue;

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

    moveIngredient(index:number, direction:string) {
        let swapIndex = index;
        if (direction === "up") {
            swapIndex--;
        } else if (direction === "down") {
            swapIndex++;
        }

        if(swapIndex < 0 || swapIndex >= this.state.instructions.length) {
            return;
        }

        const movedValue = this.state.ingredients[index];
        this.state.ingredients[index] = this.state.ingredients[swapIndex];
        this.state.ingredients[swapIndex] = movedValue;

        this.setState({
            ingredients: this.state.ingredients
        })
    }

    addInstruction() {
        this.state.instructions.push("");
        this.setState({
            instructions: this.state.instructions
        });
    }

    removeInstruction(index) {
        this.state.instructions.splice(index, 1);
        this.setState({
            instructions: this.state.instructions
        });
    }

    moveInstruction(index:number, direction:string) {
        let swapIndex = index;
        if (direction === "up") {
            swapIndex--;
        } else if (direction === "down") {
            swapIndex++;
        }

        if(swapIndex < 0 || swapIndex >= this.state.instructions.length) {
            return;
        }

        const movedValue = this.state.instructions[index];
        this.state.instructions[index] = this.state.instructions[swapIndex];
        this.state.instructions[swapIndex] = movedValue;

        this.setState({
            instructions: this.state.instructions
        });
    }

    handleInstructionChange(index:number, newValue:string): void {
        this.state.instructions[index] = newValue;

        this.setState({
            instructions: this.state.instructions
        });
    }

    onSubmit() {
        if (this.props.recipeName === "uusi") {
            this.recipeService.putRecipe(this.state).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti lisätty onnistuneesti.",
                    primaryAction: this.redirectToFrontpage
                });
            });
        } else {
            this.recipeService.editRecipe(this.state).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti päivitetty onnistuneesti.",
                    primaryAction: this.redirectToFrontpage
                });
            });
        }
    }

    deleteRecipe() {
        const confirmation = confirm('Haluatko varmasti poistaa tämän reseptin?');
        if (confirmation) {
            this.recipeService.deleteRecipe(this.props.recipeName).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti poistettu onnistuneesti.",
                    primaryAction: this.redirectToFrontpage
                });
            });
        }
    }

    redirectToFrontpage() {
        window.location.replace(window.location.origin);
    }

    render() {
        return <div>
            <div className="recipeform-header">{this.isNewRecipe() ? "Lisää Resepti" : "Muokkaa reseptiä"}</div>
            <div className="recipeform">
                <BasicInfoForm recipe={this.state} changeHandler={this.handleInputChange} />
                <IngredientListForm recipe={this.state} 
                                    valueChangeHandler={this.handleIngredientChange} 
                                    addIngredient={this.addIngredient} 
                                    removeIngredient={this.removeIngredient}
                                    moveIngredient={this.moveIngredient} />
                <InstructionListForm recipe={this.state}
                                     valueChangeHandler={this.handleInstructionChange}
                                     addInstruction={this.addInstruction}
                                     removeInstruction={this.removeInstruction}
                                     moveInstruction={this.moveInstruction} />
            </div>
            <button className="submitbutton submit" onClick={this.onSubmit}>{this.isNewRecipe() ? "Lisää" : "Tallenna"}</button>
            {!this.isNewRecipe() &&
            <button className="submitbutton reset" onClick={this.updateRecipe}>Peru muutokset</button>}
            {!this.isNewRecipe() &&
            <button className="submitbutton delete" onClick={this.deleteRecipe}>Poista Resepti</button>}
        </div>;
    }
}


export function MoveButtons(props:{index:number,moveFunction:Function}):JSX.Element {
    return <div className="movebuttons-container">
        <img src={arrowIcon} className="movebutton moveup" onClick={() => props.moveFunction(props.index, "up")} />
        <img src={arrowIcon} className="movebutton movedown" onClick={() => props.moveFunction(props.index, "down")} />  
    </div>
}
