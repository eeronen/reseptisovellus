import * as React from "react";
import { Link } from "react-router-dom";
import { getCategories } from "../../services/recipeservice";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

export class CategoryList extends React.Component<{}, { categories: string[] }> {
    constructor(props) {
        super(props);
        this.state = {
            categories: [],
        };

        this.updateCategories();
    }

    updateCategories() {
        getCategories().then(categories => {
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

export function CategoryListItems(props: { categories: string[] }): any {
    return props.categories.map((category, i) => (
        <li className="category-item" key={i}>
            <Link to={"/reseptit/" + category} className="category-item__link">
                {category}
            </Link>
        </li>
    ));
}
