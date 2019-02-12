import * as React from "react";
import { Recipe, Ingredient, newSubtitle, newIngredient } from "../../recipe";
import { MoveButtons, RemoveButton } from "./recipeEditing";
import { ValidatedInput } from "./validatedInput";
import { noSpecialChars } from "./FormValidators";
import { bindAll, classNames } from "../../utils";

export interface IngredientListFormProps {
    recipe: Recipe;
    valueChangeHandler: Function;
    addIngredient: Function;
    removeIngredient: (index: number) => void;
    moveIngredient: (index: number, direction: "up" | "down") => void;
}

export class IngredientListForm extends React.Component<IngredientListFormProps, any> {
    constructor(props) {
        super(props);
        bindAll(this, "rowSelected", "moveIngredientHandler");
        this.state = {
            selectedRow: undefined,
        };
    }

    rowSelected(index: number | undefined) {
        this.setState({ selectedRow: index });
    }

    moveIngredientHandler(index, direction) {
        this.setState({
            selectedRow:
                direction === "up"
                    ? Math.max(index - 1, 0)
                    : Math.min(index + 1, this.props.recipe.ingredients.length - 1),
        });
        this.props.moveIngredient(index, direction);
    }

    render() {
        return (
            <div className="recipeform-group ingredientlist">
                <div className="recipeform-group__header">Ainekset:</div>
                <IngredientLabels />
                <IngredientsList
                    ingredients={this.props.recipe.ingredients}
                    valueChangeHandler={this.props.valueChangeHandler}
                    removeIngredient={this.props.removeIngredient}
                    moveIngredient={this.moveIngredientHandler}
                    addIngredient={this.props.addIngredient}
                    rowSelected={this.rowSelected}
                    selectedRow={this.state.selectedRow}
                />
                <div className="recipeform__ingredient-buttons">
                    <button
                        className="recipeform-add-button"
                        type="button"
                        onClick={() => this.props.addIngredient(newSubtitle())}
                    >
                        Lisää alaotsikko
                    </button>
                    <button
                        className="recipeform-add-button"
                        type="button"
                        onClick={() => this.props.addIngredient(newIngredient())}
                    >
                        Lisää aines
                    </button>
                </div>
            </div>
        );
    }
}

export interface IngredientListProps {
    ingredients: Ingredient[];
    valueChangeHandler: any;
    removeIngredient: any;
    moveIngredient: (index: number, direction: "up" | "down") => void;
    addIngredient: Function;
    rowSelected: (index: number | undefined) => void;
    selectedRow: number | undefined;
}

function IngredientsList(props: IngredientListProps): any {
    return props.ingredients.map((ingredient: Ingredient, index: number) => {
        const selected = index === props.selectedRow;
        if (ingredient.subtitle !== undefined) {
            return (
                <IngredientFormRow
                    selected={selected}
                    index={index}
                    rowSelected={props.rowSelected}
                    moveIngredient={props.moveIngredient}
                    removeIngredient={props.removeIngredient}
                    key={index}
                >
                    <IngredientInput
                        index={index}
                        field="subtitle"
                        value={ingredient.subtitle}
                        valueChangeHandler={props.valueChangeHandler}
                        onKeyDown={event => {
                            if (event.key === "Enter") {
                                props.addIngredient(newIngredient());
                            }
                        }}
                        placeholder="Alaotsikko"
                    />
                </IngredientFormRow>
            );
        } else {
            return (
                <IngredientFormRow
                    selected={selected}
                    index={index}
                    rowSelected={props.rowSelected}
                    moveIngredient={props.moveIngredient}
                    removeIngredient={props.removeIngredient}
                    key={index}
                >
                    <IngredientInput
                        index={index}
                        field="quantity"
                        value={ingredient.quantity}
                        valueChangeHandler={props.valueChangeHandler}
                        placeholder=""
                    />
                    <IngredientInput
                        index={index}
                        field="unit"
                        value={ingredient.unit}
                        valueChangeHandler={props.valueChangeHandler}
                        placeholder=""
                    />
                    <IngredientInput
                        index={index}
                        field="name"
                        value={ingredient.name}
                        valueChangeHandler={props.valueChangeHandler}
                        onKeyDown={event => {
                            if (event.key === "Enter") {
                                props.addIngredient(newIngredient());
                            }
                        }}
                        placeholder=""
                    />
                </IngredientFormRow>
            );
        }
    });
}

export const IngredientFormRow: React.SFC<{
    selected: boolean;
    index: number;
    rowSelected: (index: number) => void;
    moveIngredient: (index: number, direction: "up" | "down") => void;
    removeIngredient: (index: number) => void;
}> = props => {
    const ingredientClasses = classNames({
        "ingredient-block": true,
        "ingredient-block--selected": props.selected,
    });
    return (
        <div
            className={ingredientClasses}
            key={props.index}
            tabIndex={-1}
            onFocus={() => {
                props.rowSelected(props.index);
            }}
        >
            {props.selected && (
                <MoveButtons index={props.index} moveFunction={props.moveIngredient} />
            )}
            <div className="ingredient-row">{props.children}</div>
            {props.selected && (
                <RemoveButton removeFunction={() => props.removeIngredient(props.index)} />
            )}
        </div>
    );
};

const IngredientLabels: React.SFC<{}> = () => (
    <div className="ingredient-label__block">
        <IngredientLabel>Määrä:</IngredientLabel>
        <IngredientLabel>Yksikkö:</IngredientLabel>
        <IngredientLabel>Nimi:</IngredientLabel>
    </div>
);

const IngredientLabel: React.SFC<{}> = props => (
    <div className="ingredient-label">{props.children}</div>
);

const IngredientInput: React.SFC<any> = props => (
    <div className="recipeform-block">
        <ValidatedInput
            className="recipeform__input"
            onChange={event =>
                props.valueChangeHandler(props.index, props.field, event.target.value)
            }
            value={props.value}
            validators={[noSpecialChars]}
            onKeyDown={props.onKeyDown}
            placeholder={props.placeholder}
        />
    </div>
);
