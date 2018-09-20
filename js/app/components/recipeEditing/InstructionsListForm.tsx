import * as React from "react";
import { Recipe } from "../../recipe";
import { MoveButtons } from "./recipeEditing";
import { RemoveButton } from "./recipeEditing";
import { ValidatedInput } from "./validatedInput";
import { noSpecialChars, notEmpty } from "./FormValidators";

type InstructionListFormProps = {
    recipe: Recipe;
    valueChangeHandler: Function;
    addInstruction: any;
    removeInstruction: any;
    moveInstruction: Function;
};

export function InstructionListForm(props: InstructionListFormProps): any {
    return (
        <div className="recipeform-group ingredientlist">
            <div className="recipeform-group__header">Työvaiheet:</div>
            <InstructionList
                instructions={props.recipe.instructions}
                valueChangeHandler={props.valueChangeHandler}
                removeInstruction={props.removeInstruction}
                moveInstruction={props.moveInstruction}
                addInstruction={props.addInstruction}
            />
            <button className="recipeform-add-button" type="button" onClick={props.addInstruction}>
                Lisää työvaihe
            </button>
        </div>
    );
}

type InstructionListProps = {
    instructions: string[];
    valueChangeHandler: any;
    removeInstruction: any;
    moveInstruction: Function;
    addInstruction: Function;
};

function InstructionList(props: InstructionListProps): any {
    return props.instructions.map((instruction: string, index: number) => {
        return (
            <div className="instruction-block" key={index}>
                <MoveButtons index={index} moveFunction={props.moveInstruction} />
                <div className="recipeform-instruction-group">
                    <label className="recipeform-block">
                        {index}:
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
                    </label>
                </div>
                <RemoveButton removeFunction={() => props.removeInstruction(index)} />
            </div>
        );
    });
}
