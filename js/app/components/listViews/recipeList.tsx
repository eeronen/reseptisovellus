import React from "react";
import { Link } from "react-router-dom";
import { RecipeService } from "../../services/recipeservice";
import { Recipe } from "../../recipe";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { RecipeFiltering } from "../../components/filtering/recipeFiltering";

export class RecipeList extends React.Component<{ category: string }, { recipes: Recipe[] }> {
    private recipeService: RecipeService;
    private category: string;

    constructor(props) {
        super(props);
        this.recipeService = new RecipeService();
        this.category = this.props.category;

        this.state = {
            recipes: [],
        };

        this.updateRecipes();
    }

    updateRecipes(): void {
        this.recipeService.getRecipesWithCategory(this.props.category).then(recipes => {
            this.setState({
                recipes: recipes,
            });
        });
    }

    render() {
        if (this.state.recipes.length === 0) {
            return <LoadingSpinner />;
        } else if (this.props.category === "Kaikki") {
            return <RecipeFiltering />;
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

function RecipeListItems(props: { recipes: Recipe[] }): any {
    return props.recipes.map((recipe, i) => (
        <li className="recipelist-item" key={i}>
            <Link to={"/resepti/" + recipe.name} className="recipelist-item__link">
                {recipe.name}
            </Link>
        </li>
    ));
}
