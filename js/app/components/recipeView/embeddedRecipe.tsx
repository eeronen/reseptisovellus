import * as React from "react";
import * as ReactDOM from "react-dom";
import { Recipe } from "../../recipe";
import { getRecipe } from "../../services/recipeservice";
import { showErrorDialog } from "../../commonComponents/modalDialog";
import { IngredientList } from "./ingredients";
import { InstructionList } from "./instructions";

export function showEmbeddedRecipe(recipeName: string): void {
    ReactDOM.render(
        <EmbeddedRecipe recipeName={recipeName} />,
        document.getElementById("modal-root")
    );
}

interface EmbeddedRecipeProps {
    recipeName: string;
}

interface EmbeddedRecipeState {
    recipe: Recipe;
    portions: number;
}

export class EmbeddedRecipe extends React.Component<EmbeddedRecipeProps, EmbeddedRecipeState> {
    constructor(props) {
        super(props);
        this.state = {
            recipe: new Recipe(),
            portions: 1,
        };
        this.updateRecipe();
    }

    async updateRecipe() {
        const recipe = await getRecipe(this.props.recipeName);
        if (recipe) {
            this.setState({
                recipe: recipe,
                portions: recipe.portions,
            });
        } else {
            showErrorDialog({
                header: "Virhe",
                message: `Reseptiä ${this.props.recipeName} ei löytynyt.`,
            });
        }
    }

    render() {
        return (
            <div className="modal-dialog__background">
                <div className="modal-dialog">
                    <ul>
                        <IngredientList
                            ingredients={this.state.recipe.ingredients}
                            showEditDialog={() => {}}
                        />
                    </ul>
                    <ul>
                        <InstructionList instructions={this.state.recipe.instructions} />
                    </ul>
                </div>
            </div>
        );
    }
}

function bindAll(object: any, ...methods: string[]) {
    methods.forEach(methodName => (object[methodName] = object[methodName].bind(object)));
    return object;
}
