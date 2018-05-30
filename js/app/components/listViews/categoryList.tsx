import React from "react";
import { Link } from "react-router-dom";
import { RecipeService } from "../../services/recipeservice";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

export class CategoryList extends React.Component<{}, { categories: String[] }> {
    private recipeService: RecipeService;

    constructor(props) {
        super(props);
        this.recipeService = new RecipeService();

        this.state = {
            categories: [],
        };

        this.updateCategories();
    }

    updateCategories() {
        this.recipeService.getCategories().then(categories => {
            this.setState({
                categories: categories,
            });
        });
    }

    render() {
        if (this.state.categories.length !== 0) {
            return (
                <div>
                    <div className="category-list__header">Kategoriat</div>
                    <ul className="category-list">
                        <CategoryListItems categories={this.state.categories} />
                    </ul>
                </div>
            );
        } else {
            return <LoadingSpinner />;
        }
    }
}

function CategoryListItems(props: { categories: string[] }): any {
    return props.categories.map((category, i) => (
        <li className="category-item" key={i}>
            <Link to={"/reseptit/" + category} className="category-item__link">
                {category}
            </Link>
        </li>
    ));
}
