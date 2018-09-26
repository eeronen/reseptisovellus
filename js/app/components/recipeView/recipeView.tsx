import * as React from "react";
import { bindAll } from "underscore";
import { getRecipe } from "../../services/recipeservice";
import { Recipe, Ingredient } from "../../recipe";
import { LoadingPot } from "../../commonComponents/loadSpinner";
import { RoundTo2Decimals, RoundToOneDecimal } from "../../utils/maths";
import { Modal, showModalDialog, showErrorDialog } from "../../commonComponents/modalDialog";
import { toggleFavorite, isFavorite } from "../../utils/favoriteUtils";
import { addToHistory } from "../../utils/historyUtils";

interface RecipeViewState {
    recipe: Recipe;
    portions: number;
    portionMultiplier: number;
    isInEditMode: boolean;
    editableIndex: number;
    isFavorite: boolean;
}

export class RecipeView extends React.Component<{ recipeName: string }, RecipeViewState> {
    private recipeName: string;

    constructor(props) {
        super(props);
        this.state = {
            recipe: new Recipe(),
            portions: 1,
            portionMultiplier: 1,
            isInEditMode: false,
            editableIndex: 0,
            isFavorite: isFavorite(this.props.recipeName),
        };

        this.updateRecipe();

        bindAll(this, "showEditPortionsDialog", "calculateNewPortions", "onFavoriteClicked");
    }

    componentWillReceiveProps(props) {
        this.updateRecipe();
    }

    async updateRecipe() {
        const recipe = await getRecipe(this.props.recipeName);
        if (recipe) {
            this.setState({
                recipe: recipe,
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

    onFavoriteClicked() {
        toggleFavorite(this.state.recipe.name);
        this.setState({
            isFavorite: isFavorite(this.state.recipe.name),
        });
    }

    render() {
        return (
            <div className="recipe-details__content">
                <div className="recipe-details__header">
                    {this.props.recipeName}
                    <div
                        className={`recipe-details__header__favorite${
                            this.state.isFavorite ? " favorite" : ""
                        }`}
                        onClick={this.onFavoriteClicked}
                    >
                        {this.state.isFavorite ? "★" : "☆"}
                    </div>
                </div>

                {this.state.recipe.portions !== 0 && (
                    <PortionControl
                        portions={this.state.portions}
                        updatePortions={this.updatePortions.bind(this)}
                    />
                )}

                <ul className="ingredientList">
                    <IngredientList
                        ingredients={this.state.recipe.ingredients}
                        portionMultiplier={this.state.portionMultiplier}
                        showEditDialog={this.showEditPortionsDialog}
                    />
                </ul>

                <ol>
                    <InstructionList instructions={this.state.recipe.instructions} />
                </ol>
                {this.state.isInEditMode ? (
                    <Modal>
                        <div className="modal-dialog__background">
                            <div className="modal-dialog">
                                <div className="modal-dialog__header">Muuta aineksen määrää</div>
                                <div className="modal-dialog__message">
                                    {this.state.recipe.ingredients[this.state.editableIndex].name}:
                                    <input
                                        className="modal-dialog__input"
                                        type="number"
                                        id="modal-input"
                                        min="0"
                                        max="100000"
                                        onKeyDown={event =>
                                            event.key === "Enter"
                                                ? this.calculateNewPortions()
                                                : null
                                        }
                                    />
                                </div>
                                <div className="modal-dialog__footer">
                                    <div className="modal-dialog__footer__buttons">
                                        <button
                                            className="modal-dialog__secondary-button"
                                            onClick={() => this.setState({ isInEditMode: false })}
                                        >
                                            Peruuta
                                        </button>
                                        <button
                                            className="modal-dialog__primary-button"
                                            onClick={this.calculateNewPortions}
                                        >
                                            Ok
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Modal>
                ) : null}
            </div>
        );
    }

    calculateNewPortions() {
        const newQuantity = Number(
            (document.getElementById("modal-input") as HTMLInputElement).value
        );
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

function InstructionList(props: { instructions: string[] }): any {
    if (props.instructions) {
        return props.instructions.map((instruction, i) => {
            return (
                <li className="instructionsList__instruction" key={i}>
                    {instruction}
                </li>
            );
        });
    } else {
        return null;
    }
}

function IngredientList(props: {
    ingredients: Ingredient[];
    portionMultiplier: number;
    showEditDialog: Function;
}): any {
    if (props.ingredients.length !== 0) {
        return props.ingredients.map((ingredient, index) => {
            if (ingredient.subtitle) {
                return (
                    <div className="ingredientList__ingredient-subtitle" key={index}>
                        {ingredient.subtitle}
                    </div>
                );
            } else {
                return (
                    <li className="ingredientList__ingredient-container" key={index}>
                        <div
                            className="ingredientList__ingredient-quantity"
                            onClick={() => props.showEditDialog(index)}
                        >
                            {ingredient.quantity !== 0 &&
                                RoundTo2Decimals(
                                    ingredient.quantity * props.portionMultiplier
                                )}{" "}
                            {ingredient.unit}
                        </div>
                        <div className="ingredientList__ingredient-name">{ingredient.name}</div>
                    </li>
                );
            }
        });
    } else {
        return <LoadingPot />;
    }
}

function PortionControl(props: { portions: number; updatePortions: Function }): JSX.Element {
    const handlePlusClick = () => {
        Number.isInteger(props.portions)
            ? props.updatePortions(props.portions + 1)
            : props.updatePortions(Math.ceil(props.portions));
    };
    const handleMinusClick = () => {
        Number.isInteger(props.portions)
            ? props.updatePortions(props.portions - 1)
            : props.updatePortions(Math.floor(props.portions));
    };

    return (
        <div className="portion-control__container">
            <label className="portion-control__portions-label">Annokset</label>
            <div onClick={handleMinusClick} className="portion-control__change-portions">
                -
            </div>
            <div className="portion-control__change-portions portion-control__portion-number">
                {RoundToOneDecimal(props.portions)}
            </div>
            <div onClick={handlePlusClick} className="portion-control__change-portions">
                +
            </div>
        </div>
    );
}
