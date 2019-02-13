import * as React from "react";
import { Recipe } from "../../recipe";
import { MoveButtons } from "./recipeEditing";
import { RemoveButton } from "./recipeEditing";
import { ValidatedInput } from "./validatedInput";
import { noSpecialChars, notEmpty } from "./FormValidators";
import { bindAll, classNames } from "../../utils";

type InstructionListFormProps = {
    recipe: Recipe;
    valueChangeHandler: Function;
    addInstruction: any;
    removeInstruction: any;
    moveInstruction: Function;
};

export class InstructionListForm extends React.Component<InstructionListFormProps, any> {
    constructor(props) {
        super(props);
        this.state = {
            selectedInstruction: undefined,
        };
        bindAll(this, "setSelectedInstruction");
    }

    setSelectedInstruction(index: number) {
        this.setState({ selectedInstruction: index });
    }

    render() {
        return (
            <div className="recipeform-group ingredientlist">
                <div className="recipeform-group__header">Työvaiheet:</div>
                <InstructionList
                    instructions={this.props.recipe.instructions}
                    valueChangeHandler={this.props.valueChangeHandler}
                    removeInstruction={this.props.removeInstruction}
                    moveInstruction={this.props.moveInstruction}
                    addInstruction={this.props.addInstruction}
                    setSelectedInstruction={this.setSelectedInstruction}
                    selectedInstruction={this.state.selectedInstruction}
                />
                <button
                    className="recipeform-add-button"
                    type="button"
                    onClick={this.props.addInstruction}
                >
                    Lisää työvaihe
                </button>
            </div>
        );
    }
}

type InstructionListProps = {
    instructions: string[];
    valueChangeHandler: any;
    removeInstruction: any;
    moveInstruction: Function;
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
                {selected && <MoveButtons index={index} moveFunction={props.moveInstruction} />}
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
