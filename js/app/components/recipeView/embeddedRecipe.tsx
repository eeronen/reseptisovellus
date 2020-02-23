import * as React from "react";
import * as ReactDOM from "react-dom";
import { Recipe } from "../../recipe";
import { IngredientList } from "./ingredients";
import { InstructionList } from "./instructions";
import { connect } from "react-redux";
import { selectors } from "../../state";

export const showEmbeddedRecipe = (recipeName: string) => {
    ReactDOM.render(
        <ConnectedEmbeddedRecipe recipeName={recipeName} />,
        document.getElementById("modal-root")
    );
};

interface OwnProps {
    recipeName: string;
}

interface StateProps {
    recipe: Recipe;
}

type EmbeddedRecipeProps = OwnProps & StateProps;

export const EmbeddedRecipe: React.FC<EmbeddedRecipeProps> = props => (
    <div className="modal-dialog__background">
        <div className="modal-dialog">
            <ul>
                <IngredientList ingredients={props.recipe.ingredients} showEditDialog={() => {}} />
            </ul>
            <ul>
                <InstructionList instructions={props.recipe.instructions} />
            </ul>
        </div>
    </div>
);

const mapStateToProps = (state, ownProps: OwnProps): StateProps => {
    const recipe = selectors.getRecipeByName(state, ownProps.recipeName) || new Recipe();

    return {
        recipe,
    };
};

export const ConnectedEmbeddedRecipe = connect(mapStateToProps)(EmbeddedRecipe);
