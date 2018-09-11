import * as React from "react";
import { Link } from "react-router-dom";
import { getRecipes } from "../../services/recipeservice";
import { Recipe } from "../../recipe";

export class ManageRecipes extends React.Component<{ category: string }, { recipes: Recipe[] }> {
    private category: string;

    constructor(props) {
        super(props);
        this.category = this.props.category;

        this.state = {
            recipes: [],
        };

        this.updateRecipes();
    }

    updateRecipes(): void {
        getRecipes().then(recipes => {
            this.setState({
                recipes: recipes,
            });
        });
    }

    render() {
        return (
            <ul className="recipe-list">
                <ManageRecipesListItems recipes={this.state.recipes} />
            </ul>
        );
    }
}

function ManageRecipesListItems(props: { recipes: Recipe[] }): any {
    return props.recipes.map((recipe, i) => (
        <li className="recipelist-item" key={i}>
            <Link to={"/reseptin-muokkaus/" + recipe.name} className="recipelist-item__link">
                {recipe.name}
            </Link>
        </li>
    ));
}
