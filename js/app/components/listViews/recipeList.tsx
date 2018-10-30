import * as React from "react";
import { Link } from "react-router-dom";
import { getRecipesWithCategory } from "../../services/recipeservice";
import { Recipe } from "../../recipe";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { RecipeFiltering } from "../../components/filtering/recipeFiltering";

export class RecipeList extends React.Component<{ category: string }, { recipes: Recipe[] }> {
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
        getRecipesWithCategory(this.props.category).then(recipes => {
            this.setState({
                recipes: recipes,
            });
        });
    }

    render() {
        if (this.props.category === "Kaikki") {
            return <RecipeFiltering />;
        } else if (this.state.recipes.length === 0) {
            return <LoadingSpinner />;
        } else {
            return (
                <div>
                    <div className="recipe-list__header">{this.props.category}</div>
                    <ul className="recipe-list">
                        <RecipeListItems recipes={this.state.recipes} />
                    </ul>
                </div>
            );
        }
    }
}

export function RecipeListItems(props: { recipes: Recipe[] }): any {
    return props.recipes.map((recipe, i) => (
        <li className="recipelist-item" key={i}>
            <Link to={"/resepti/" + recipe.name} className="recipelist-item__link">
                {recipe.name}
            </Link>
        </li>
    ));
}
