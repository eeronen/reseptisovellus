import * as React from "react";

export function InstructionList(props: { instructions: string[] }) {
    return (
        <ol>
            <Instructions instructions={props.instructions} />
        </ol>
    );
}

function Instructions(props: { instructions: string[] }): any {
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
