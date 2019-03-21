import * as React from "react";
import { Recipe } from "../../recipe";
import { MoveButtons } from "./recipeEditing";
import { RemoveButton } from "./recipeEditing";
import { ValidatedInput } from "./validatedInput";
import { noSpecialChars, notEmpty } from "./FormValidators";
import { classNames } from "../../utils";
import { getEditableRecipe, getEditableField } from "../../state/selectors";
import { store, actions, selectors } from "../../state";
import { connect } from "react-redux";
import { FIELD_TYPES } from "../../state/editState/actionTypes";

interface StateProps {
    instructions: string[];
    editableIndex: number | undefined;
}

interface DispatchProps {
    setInstruction: any;
    removeInstruction: any;
    moveInstructionUp: any;
    moveInstructionDown: any;
    setSelectedInstruction: any;
    addInstruction: any;
}

export type InstructionListFormProps = StateProps & DispatchProps;

const mapStateToProps = (state): StateProps => {
    const recipe = getEditableRecipe(state);
    const editableIndex = getEditableField(state, FIELD_TYPES.INSTRUCTIONS);
    return {
        instructions: recipe.instructions,
        editableIndex,
    };
};

const mapDispatchToProps = (): DispatchProps => {
    return {
        setInstruction: (index: number, value: string) =>
            store.dispatch(actions.setInstruction(index, value)),
        removeInstruction: index => store.dispatch(actions.removeInstruction(index)),
        moveInstructionUp: index => {
            store.dispatch(actions.moveInstructionUp(index));
            store.dispatch(
                actions.setEditableField(Math.max(0, index - 1), FIELD_TYPES.INSTRUCTIONS)
            );
        },
        moveInstructionDown: index => {
            store.dispatch(actions.moveInstructionDown(index));
            const instructionsLenght = selectors.getEditableRecipe(store.getState()).instructions
                .length;
            store.dispatch(
                actions.setEditableField(
                    Math.min(instructionsLenght - 1, index + 1),
                    FIELD_TYPES.INSTRUCTIONS
                )
            );
        },
        setSelectedInstruction: index =>
            store.dispatch(actions.setEditableField(index, FIELD_TYPES.INSTRUCTIONS)),
        addInstruction: () => store.dispatch(actions.addInstruction()),
    };
};

export const InstructionListForm: React.SFC<InstructionListFormProps> = props => {
    return (
        <div className="recipeform-group ingredientlist">
            <div className="recipeform-group__header">Työvaiheet:</div>
            <InstructionList
                instructions={props.instructions}
                valueChangeHandler={props.setInstruction}
                removeInstruction={props.removeInstruction}
                moveInstructionUp={props.moveInstructionUp}
                moveInstructionDown={props.moveInstructionDown}
                addInstruction={props.addInstruction}
                setSelectedInstruction={props.setSelectedInstruction}
                selectedInstruction={props.editableIndex}
            />
            <button className="recipeform-add-button" type="button" onClick={props.addInstruction}>
                Lisää työvaihe
            </button>
        </div>
    );
};

export const ConnectedInstructionListForm = connect(
    mapStateToProps,
    mapDispatchToProps
)(InstructionListForm);

type InstructionListProps = {
    instructions: string[];
    valueChangeHandler: any;
    removeInstruction: any;
    moveInstructionUp: any;
    moveInstructionDown: any;
    addInstruction: Function;
    setSelectedInstruction: (index: number) => void;
    selectedInstruction: number | undefined;
};

function InstructionList(props: InstructionListProps): any {
    return props.instructions.map((instruction: string, index: number) => {
        const selected = props.selectedInstruction === index;
        const instructionClasses = classNames({
            "instruction-block": true,
            "instruction-block--selected": selected,
        });
        return (
            <div
                className={instructionClasses}
                key={index}
                tabIndex={-1}
                onFocus={() => props.setSelectedInstruction(index)}
            >
                {selected && (
                    <MoveButtons
                        index={index}
                        moveUpFunction={props.moveInstructionUp}
                        moveDownFunction={props.moveInstructionDown}
                    />
                )}
                <div className="recipeform-instruction-group">
                    <ValidatedInput
                        className="recipeform__input instruction-field"
                        onChange={event => props.valueChangeHandler(index, event.target.value)}
                        value={instruction}
                        onKeyDown={event => {
                            if (event.key === "Enter") {
                                props.addInstruction();
                            }
                        }}
                        validators={[noSpecialChars, notEmpty]}
                    />
                </div>
                {selected && <RemoveButton removeFunction={() => props.removeInstruction(index)} />}
            </div>
        );
    });
}
