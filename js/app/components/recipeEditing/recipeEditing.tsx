import * as React from "react";
import { RecipeService } from "../../services/recipeservice";
import { Recipe, Ingredient, newSubtitle } from "../../recipe";
import { BasicInfoForm } from "./BasicInfoForm";
import { IngredientListForm } from "./IngredientListForm";
import { InstructionListForm } from "./InstructionsListForm";
import { showModalDialog, showErrorDialog } from "../../commonComponents/modalDialog";
import { bindAll, values } from "underscore";
import { ValidateName } from "./FormValidators";

//@ts-ignore
import * as arrowIcon from "../../../assets/icon-arrow.svg";
//@ts-ignore
import * as trashIcon from "../../../assets/icon-trash.svg";

interface recipeEditingState {
    recipe: Recipe;
    formErrors: {
        [key: string]: {
            isValid: boolean;
            message: string;
        };
    };
}

const VALIDATED_FIELDS = ["name"];

export class RecipeEditing extends React.Component<{ recipeName: string }, recipeEditingState> {
    private recipeService: RecipeService;

    constructor(props) {
        super(props);
        this.recipeService = new RecipeService();

        this.state = {
            recipe: new Recipe(),
            formErrors: VALIDATED_FIELDS.reduce((errors, fieldName) => {
                errors[fieldName] = {
                    isValid: true,
                    message: "",
                };
                return errors;
            }, {}),
        };

        if (this.props.recipeName !== "uusi") {
            this.updateRecipe();
        }

        bindAll(
            this,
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
            this.setState({ recipe: new Recipe() });
        } else {
            this.updateRecipe();
        }
    }

    async updateRecipe() {
        const recipe = await this.recipeService.getRecipe(this.props.recipeName);
        await this.setState({ recipe: recipe });
        this.validateAllFields();
    }

    handleInputChange(event): void {
        const target = event.target;
        const value = target.type === "checkbox" ? target.checked : target.value;
        const parsedValue = parseFloat(target.value) || target.value;
        const name = target.name;

        this.state.recipe[name] = parsedValue;

        this.setState(
            {
                recipe: this.state.recipe,
            },
            () => this.validateField(name, parsedValue)
        );
    }

    async validateField(name: string, parsedValue: string) {
        switch (name) {
            case "name":
                const status = await ValidateName(parsedValue, this.props.recipeName);
                this.state.formErrors[name].message = status.message;
                this.state.formErrors[name].isValid = status.isValid;
                break;

            default:
                break;
        }

        await this.setState({
            formErrors: this.state.formErrors,
        });
    }

    async validateAllFields() {
        await Promise.all(
            VALIDATED_FIELDS.map(async field => {
                const value = this.state.recipe[field];
                await this.validateField(field, value);
            })
        );

        const errors = values(this.state.formErrors);

        return errors.every(value => value.isValid);
    }

    isNewRecipe() {
        return this.props.recipeName === "uusi";
    }

    addIngredient(ingredient): void {
        this.state.recipe.ingredients.push(ingredient);
        this.setState({
            recipe: this.state.recipe,
        });
    }

    handleIngredientChange(index: number, property: string, newValue: string): void {
        const parsedValue = parseFloat(newValue) || newValue;
        this.state.recipe.ingredients[index][property] = parsedValue;

        this.setState({
            recipe: this.state.recipe,
        });
    }

    removeIngredient(index: number): void {
        this.state.recipe.ingredients.splice(index, 1);

        this.setState({
            recipe: this.state.recipe,
        });
    }

    moveIngredient(index: number, direction: string) {
        let swapIndex = index;
        if (direction === "up") {
            swapIndex--;
        } else if (direction === "down") {
            swapIndex++;
        }

        if (swapIndex < 0 || swapIndex >= this.state.recipe.ingredients.length) {
            return;
        }

        const movedValue = this.state.recipe.ingredients[index];
        this.state.recipe.ingredients[index] = this.state.recipe.ingredients[swapIndex];
        this.state.recipe.ingredients[swapIndex] = movedValue;

        this.setState({
            recipe: this.state.recipe,
        });
    }

    addInstruction() {
        this.state.recipe.instructions.push("");
        this.setState({
            recipe: this.state.recipe,
        });
    }

    removeInstruction(index) {
        this.state.recipe.instructions.splice(index, 1);
        this.setState({
            recipe: this.state.recipe,
        });
    }

    moveInstruction(index: number, direction: string) {
        let swapIndex = index;
        if (direction === "up") {
            swapIndex--;
        } else if (direction === "down") {
            swapIndex++;
        }

        if (swapIndex < 0 || swapIndex >= this.state.recipe.instructions.length) {
            return;
        }

        const movedValue = this.state.recipe.instructions[index];
        this.state.recipe.instructions[index] = this.state.recipe.instructions[swapIndex];
        this.state.recipe.instructions[swapIndex] = movedValue;

        this.setState({
            recipe: this.state.recipe,
        });
    }

    handleInstructionChange(index: number, newValue: string): void {
        this.state.recipe.instructions[index] = newValue;

        this.setState({
            recipe: this.state.recipe,
        });
    }

    async onSubmit() {
        const isFormValid = await this.validateAllFields();

        if (!isFormValid) {
            showErrorDialog({
                header: "Virhe!",
                message: "Reseptissä on virheitä. tarkista resepti",
            });
        } else if (this.props.recipeName === "uusi") {
            this.recipeService.putRecipe(this.state.recipe).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti lisätty onnistuneesti.",
                    primaryAction: this.redirectToFrontpage,
                });
            });
        } else {
            this.recipeService.editRecipe(this.state.recipe).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti päivitetty onnistuneesti.",
                    primaryAction: this.redirectToFrontpage,
                });
            });
        }
    }

    deleteRecipe() {
        const confirmation = confirm("Haluatko varmasti poistaa tämän reseptin?");
        if (confirmation) {
            this.recipeService.deleteRecipe(this.props.recipeName).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti poistettu onnistuneesti.",
                    primaryAction: this.redirectToFrontpage,
                });
            });
        }
    }

    redirectToFrontpage() {
        window.location.replace(window.location.origin);
    }

    render() {
        return (
            <div>
                <div className="recipeform-header">
                    {this.isNewRecipe() ? "Lisää Resepti" : "Muokkaa reseptiä"}
                </div>
                <div className="recipeform">
                    <BasicInfoForm
                        recipe={this.state.recipe}
                        changeHandler={this.handleInputChange}
                        formErrors={this.state.formErrors}
                    />
                    <IngredientListForm
                        recipe={this.state.recipe}
                        valueChangeHandler={this.handleIngredientChange}
                        addIngredient={this.addIngredient}
                        removeIngredient={this.removeIngredient}
                        moveIngredient={this.moveIngredient}
                    />
                    <InstructionListForm
                        recipe={this.state.recipe}
                        valueChangeHandler={this.handleInstructionChange}
                        addInstruction={this.addInstruction}
                        removeInstruction={this.removeInstruction}
                        moveInstruction={this.moveInstruction}
                    />
                </div>
                <button className="submitbutton submit" onClick={this.onSubmit}>
                    {this.isNewRecipe() ? "Lisää" : "Tallenna"}
                </button>
                {!this.isNewRecipe() && (
                    <button className="submitbutton reset" onClick={this.updateRecipe}>
                        Peru muutokset
                    </button>
                )}
                {!this.isNewRecipe() && (
                    <button className="submitbutton delete" onClick={this.deleteRecipe}>
                        Poista Resepti
                    </button>
                )}
            </div>
        );
    }
}

export function MoveButtons(props: { index: number; moveFunction: Function }): JSX.Element {
    return (
        <div className="movebuttons-container">
            <img
                src={arrowIcon}
                className="movebutton moveup"
                onClick={() => props.moveFunction(props.index, "up")}
            />
            <img
                src={arrowIcon}
                className="movebutton movedown"
                onClick={() => props.moveFunction(props.index, "down")}
            />
        </div>
    );
}

export function RemoveButton(props: { removeFunction: any }) {
    return (
        <div className="icon-container" onClick={props.removeFunction}>
            <img src={trashIcon} alt="Poista" className="remove" />
        </div>
    );
}
