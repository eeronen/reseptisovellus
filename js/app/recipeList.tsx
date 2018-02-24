import React from 'react';
import { RecipeService } from './services/recipeservice';
import { Link } from "react-router-dom";
import { Recipe } from "./recipe";

export class RecipeList extends React.Component<{ category: string }, { recipes: Recipe[] }> {
    private recipeService: RecipeService;
    private category: string;

    constructor(props) {
        super(props);
        this.recipeService = new RecipeService();
        this.category = this.props.category;

        this.state = {
            recipes: []
        };

        this.updateRecipes();
    }

    updateRecipes(): void {
        this.recipeService.getRecipesWithCategory(this.props.category).then( recipes => {
            this.setState({
                recipes: recipes
            })
        });
    }

    render() {
        return <ul className="recipe-list">
            <RecipeListItems recipes={this.state.recipes} />
        </ul>
    }
}

function RecipeListItems(props: {recipes:Recipe[]}): any {
    return props.recipes.map((recipe, i) => 
        <li className="recipelist-item" key={i}>
            <Link to={"/resepti/" + recipe.name} className="recipelist-item__link">{recipe.name}</Link>
        </li>
    )
}