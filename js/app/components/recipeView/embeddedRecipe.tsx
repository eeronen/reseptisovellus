import * as React from "react";
import * as ReactDOM from "react-dom";
import { IngredientList } from "./ingredients";
import { InstructionList } from "./instructions";

export const showEmbeddedRecipe = (recipeName: string) => {
    ReactDOM.render(
        <EmbeddedRecipe recipeName={recipeName} />,
        document.getElementById("modal-root")
    );
};

export const EmbeddedRecipe: React.FC<{ recipeName: string }> = ({ recipeName }) => (
    <div className="modal-dialog__background">
        <div className="modal-dialog">
            <ul>
                <IngredientList recipeName={recipeName} />
            </ul>
            <ul>
                <InstructionList recipeName={recipeName} />
            </ul>
        </div>
    </div>
);
