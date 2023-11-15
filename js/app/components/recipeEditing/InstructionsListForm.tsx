import * as React from "react";
import { MoveButtons } from "./recipeEditing";
import { RemoveButton } from "./recipeEditing";
import { ValidatedInput } from "./validatedInput";
import { noSpecialChars, notEmpty } from "./FormValidators";
import { classNames } from "../../utils";
import { getEditableRecipe, getEditableField } from "../../state/selectors";
import { useAppDispatch, useAppSelector } from "../../state";
import { FIELD_TYPES, selectedFieldActions } from "../../state/editState/selectedField";
import { editRecipeActions } from "../../state/editState/currentRecipe";

export const InstructionListForm: React.FC<{}> = () => {
    const dispatch = useAppDispatch();

    const instructions = useAppSelector((state) => getEditableRecipe(state).instructions);
    const editableIndex = useAppSelector((state) =>
        getEditableField(state, FIELD_TYPES.INSTRUCTIONS)
    );

    const setInstruction = React.useCallback(
        (index: number, value: string) =>
            dispatch(editRecipeActions.setInstruction({ index, instruction: value })),
        [dispatch]
    );
    const removeInstruction = React.useCallback(
        (index) => dispatch(editRecipeActions.removeInstruction(index)),
        [dispatch]
    );
    const moveInstructionUp = React.useCallback(
        (index) => {
            dispatch(editRecipeActions.moveInstructionUp(index));
            dispatch(
                selectedFieldActions.setEditableField({
                    index: Math.max(0, index - 1),
                    field: FIELD_TYPES.INSTRUCTIONS,
                })
            );
        },
        [dispatch]
    );
    const moveInstructionDown = React.useCallback(
        (index) => {
            dispatch(editRecipeActions.moveInstructionDown(index));
            const instructionsLenght = instructions.length;
            dispatch(
                selectedFieldActions.setEditableField({
                    index: Math.min(instructionsLenght - 1, index + 1),
                    field: FIELD_TYPES.INSTRUCTIONS,
                })
            );
        },
        [dispatch, instructions]
    );
    const setSelectedInstruction = React.useCallback(
        (index) =>
            dispatch(
                selectedFieldActions.setEditableField({ index, field: FIELD_TYPES.INSTRUCTIONS })
            ),
        [dispatch]
    );
    const addInstruction = React.useCallback(
        () => dispatch(editRecipeActions.addInstruction()),
        [dispatch]
    );

    return (
        <div className="recipeform-group ingredientlist">
            <div className="recipeform-group__header">Työvaiheet:</div>
            {instructions.map((instruction, index) => (
                <InstructionListItem
                    index={index}
                    instruction={instruction}
                    valueChangeHandler={setInstruction}
                    removeInstruction={removeInstruction}
                    moveInstructionUp={moveInstructionUp}
                    moveInstructionDown={moveInstructionDown}
                    addInstruction={addInstruction}
                    setSelectedInstruction={setSelectedInstruction}
                    selectedInstruction={editableIndex}
                    key={index}
                />
            ))}
            <button
                className="recipeform-add-button add-instruction"
                type="button"
                onClick={addInstruction}
            >
                Lisää työvaihe
            </button>
        </div>
    );
};

type InstructionListProps = {
    instruction: string;
    index: number;
    valueChangeHandler: any;
    removeInstruction: any;
    moveInstructionUp: any;
    moveInstructionDown: any;
    addInstruction: Function;
    setSelectedInstruction: (index: number) => void;
    selectedInstruction: number | undefined;
};

const InstructionListItem: React.FC<InstructionListProps> = (props) => {
    const isSelected = props.selectedInstruction === props.index;
    const instructionClasses = classNames({
        "instruction-block": true,
        "instruction-block--selected": isSelected,
    });
    return (
        <div
            className={instructionClasses}
            tabIndex={-1}
            onFocus={() => props.setSelectedInstruction(props.index)}
        >
            {isSelected && (
                <MoveButtons
                    index={props.index}
                    moveUpFunction={props.moveInstructionUp}
                    moveDownFunction={props.moveInstructionDown}
                />
            )}
            <div className="recipeform-instruction-group">
                <ValidatedInput
                    className="recipeform__input instruction-field"
                    onChange={(event) =>
                        props.valueChangeHandler(
                            props.index,
                            (event.target as HTMLInputElement).value
                        )
                    }
                    value={props.instruction}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            props.addInstruction();
                        }
                    }}
                    validators={[noSpecialChars, notEmpty]}
                />
            </div>
            {isSelected && (
                <RemoveButton removeFunction={() => props.removeInstruction(props.index)} />
            )}
        </div>
    );
};
