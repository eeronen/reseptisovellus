import React from 'react';
import RecipeService from './services/recipeservice';

export class RecipeList extends React.Component<{ category: string }, { recipes: JSX.Element[] }> {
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
                recipes: recipes.map((recipe, i) => 
                    <li className="recipelist-item" key={i}>{recipe.name}</li>
                )
            })
        });
    }

    render() {
        return <ul className="recipelist-list">{this.state.recipes}</ul>
    }
}