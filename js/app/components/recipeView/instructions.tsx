import * as React from "react";

export const InstructionList: React.FC<{ instructions: string[] }> = props => (
    <ol className="instructionsList__list">
        <Instructions instructions={props.instructions} />
    </ol>
);

const Instructions: React.FC<{ instructions: string[] }> = props => {
    if (props.instructions) {
        return (
            <>
                {props.instructions.map((instruction, i) => {
                    return (
                        <li className="instructions-list__instruction" key={i}>
                            {instruction}
                        </li>
                    );
                })}
            </>
        );
    } else {
        return null;
    }
};
