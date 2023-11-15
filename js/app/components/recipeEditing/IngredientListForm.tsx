import * as React from "react";
import { Ingredient } from "../../recipe";
import { MoveButtons, RemoveButton } from "./recipeEditing";
import { ValidatedInput } from "./validatedInput";
import { noSpecialChars } from "./FormValidators";
import { classNames } from "../../utils";
import { selectors, store, useAppDispatch, useAppSelector } from "../../state";
import { FIELD_TYPES, selectedFieldActions } from "../../state/editState/selectedField";
import { editRecipeActions } from "../../state/editState/currentRecipe";

export const IngredientListForm: React.FC<{}> = () => {
    const dispatch = useAppDispatch();
    const ingredients = useAppSelector((state) => selectors.getEditableRecipe(state).ingredients);
    const editableIndex = useAppSelector((state) =>
        selectors.getEditableField(state, FIELD_TYPES.INGREDIENTS)
    );

    const addIngredient = React.useCallback(
        () => dispatch(editRecipeActions.addIngredient()),
        [dispatch]
    );
    const addSubtitle = React.useCallback(
        () => dispatch(editRecipeActions.addSubtitle()),
        [dispatch]
    );
    const setIngredient = React.useCallback(
        (index, field, value) => dispatch(editRecipeActions.setIngredient({ index, field, value })),
        [dispatch]
    );
    const moveIngredientUp = React.useCallback(
        (index) => {
            dispatch(editRecipeActions.moveIngredientUp(index));
            dispatch(
                selectedFieldActions.setEditableField({
                    index: Math.max(0, index - 1),
                    field: FIELD_TYPES.INGREDIENTS,
                })
            );
        },
        [dispatch]
    );
    const moveIngredientDown = React.useCallback(
        (index) => {
            dispatch(editRecipeActions.moveIngredientDown(index));
            const ingredientsLenght = selectors.getEditableRecipe(store.getState()).ingredients
                .length;
            dispatch(
                selectedFieldActions.setEditableField({
                    index: Math.min(ingredientsLenght - 1, index + 1),
                    field: FIELD_TYPES.INGREDIENTS,
                })
            );
        },
        [dispatch]
    );
    const setEditableIndex = React.useCallback(
        (index) =>
            dispatch(
                selectedFieldActions.setEditableField({ index, field: FIELD_TYPES.INGREDIENTS })
            ),
        [dispatch]
    );
    const removeIngredient = React.useCallback(
        (index) => dispatch(editRecipeActions.removeIngredient(index)),
        [dispatch]
    );

    return (
        <div className="recipeform-group ingredientlist">
            <div className="recipeform-group__header">Ainekset:</div>
            <IngredientLabels />
            {ingredients.map((ingredient, index) => (
                <IngredientListItem
                    ingredient={ingredient}
                    index={index}
                    valueChangeHandler={setIngredient}
                    removeIngredient={removeIngredient}
                    moveIngredientUp={moveIngredientUp}
                    moveIngredientDown={moveIngredientDown}
                    addIngredient={addIngredient}
                    rowSelected={setEditableIndex}
                    selectedRow={editableIndex}
                    key={index}
                />
            ))}
            <div className="recipeform__ingredient-buttons">
                <button className="recipeform-add-button" type="button" onClick={addSubtitle}>
                    Lisää alaotsikko
                </button>
                <button className="recipeform-add-button" type="button" onClick={addIngredient}>
                    Lisää aines
                </button>
            </div>
        </div>
    );
};

export interface IngredientListProps {
    ingredient: Ingredient;
    index: number;
    valueChangeHandler: (index: number, field: string, value: string) => void;
    removeIngredient: (index: number) => void;
    moveIngredientUp: (index: number) => void;
    moveIngredientDown: (index: number) => void;
    addIngredient: () => void;
    rowSelected: (index: number) => void;
    selectedRow: number | undefined;
}

const IngredientListItem: React.FC<IngredientListProps> = (props) => {
    const isSelected = props.index === props.selectedRow;

    if (props.ingredient.subtitle !== undefined) {
        return (
            <IngredientFormRow
                isSelected={isSelected}
                index={props.index}
                rowSelected={props.rowSelected}
                moveIngredientUp={props.moveIngredientUp}
                moveIngredientDown={props.moveIngredientDown}
                removeIngredient={props.removeIngredient}
            >
                <IngredientInput
                    index={props.index}
                    field="subtitle"
                    value={props.ingredient.subtitle}
                    valueChangeHandler={props.valueChangeHandler}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            props.addIngredient();
                        }
                    }}
                    placeholder="Alaotsikko"
                />
            </IngredientFormRow>
        );
    } else {
        return (
            <IngredientFormRow
                isSelected={isSelected}
                index={props.index}
                rowSelected={props.rowSelected}
                moveIngredientUp={props.moveIngredientUp}
                moveIngredientDown={props.moveIngredientDown}
                removeIngredient={props.removeIngredient}
            >
                <IngredientInput
                    index={props.index}
                    field="quantity"
                    value={props.ingredient.quantity}
                    valueChangeHandler={props.valueChangeHandler}
                    placeholder=""
                />
                <IngredientInput
                    index={props.index}
                    field="unit"
                    value={props.ingredient.unit}
                    valueChangeHandler={props.valueChangeHandler}
                    placeholder=""
                />
                <IngredientInput
                    index={props.index}
                    field="name"
                    value={props.ingredient.name}
                    valueChangeHandler={props.valueChangeHandler}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            props.addIngredient();
                        }
                    }}
                    placeholder=""
                />
            </IngredientFormRow>
        );
    }
};

export const IngredientFormRow: React.FC<
    React.PropsWithChildren<{
        isSelected: boolean;
        index: number;
        rowSelected: (index: number) => void;
        moveIngredientUp: (index: number) => void;
        moveIngredientDown: (index: number) => void;
        removeIngredient: (index: number) => void;
    }>
> = (props) => {
    const ingredientClasses = classNames({
        "ingredient-block": true,
        "ingredient-block--selected": props.isSelected,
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
            {props.isSelected && (
                <MoveButtons
                    index={props.index}
                    moveUpFunction={props.moveIngredientUp}
                    moveDownFunction={props.moveIngredientDown}
                />
            )}
            <div className="ingredient-row">{props.children}</div>
            {props.isSelected && (
                <RemoveButton removeFunction={() => props.removeIngredient(props.index)} />
            )}
        </div>
    );
};

const IngredientLabels: React.FC<{}> = () => (
    <div className="ingredient-label__block">
        <IngredientLabel>Määrä:</IngredientLabel>
        <IngredientLabel>Yksikkö:</IngredientLabel>
        <IngredientLabel>Nimi:</IngredientLabel>
    </div>
);

const IngredientLabel: React.FC<React.PropsWithChildren<{}>> = (props) => (
    <div className="ingredient-label">{props.children}</div>
);

const IngredientInput: React.FC<{
    index: number;
    field: string;
    value?: string | number;
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    placeholder: string;
    valueChangeHandler: (index: number, field: string, value: string) => void;
}> = (props) => (
    <div className="recipeform-block">
        <ValidatedInput
            className="recipeform__input"
            onChange={(event) =>
                props.valueChangeHandler(
                    props.index,
                    props.field,
                    (event.target as HTMLInputElement).value
                )
            }
            value={props.value}
            validators={[noSpecialChars]}
            onKeyDown={props.onKeyDown}
            placeholder={props.placeholder}
        />
    </div>
);
