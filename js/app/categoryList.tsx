import React from 'react';
import RecipeService from './services/recipeservice';

export class CategoryList extends React.Component<{}, { categories: JSX.Element[] }> {
    private recipeService: RecipeService;

    constructor(props) {
        super(props);
        this.recipeService = new RecipeService();

        this.state = {
            categories: []
        };

        this.updateCategories();
    }

    updateCategories() {
        this.recipeService.getCategories().then( categories => {
            this.setState({
                categories: categories.map((category, i) => {
                    const link = '#/reseptit/' + category;
                    return (<li className="category-item" key={i}>
                        <a href={link} >{category}</a>
                    </li>)
                })
            })
        });
    }

    render() {
        return <ul className="category-list">{this.state.categories}</ul>
    }
}