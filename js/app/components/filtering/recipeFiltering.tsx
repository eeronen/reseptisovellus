import * as React from "react";
import { Link } from "react-router-dom";
import { bindAll } from "../../utils";
import { getAllIngredients, getRecipes } from "../../services/recipeservice";
import { reduceIngredients } from "./utils/filteringFunctions";
import { Recipe } from "../../recipe";
import { SUBSTITUTES } from "./utils/filteringConstants";
import { filterRecipes } from "./utils/filteringFunctions";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

import { FilterInput } from "./filterInput";
import { FilterList } from "./filterList";

interface Props {}

interface State {
    recipes: Recipe[];
    ingredientList: string[];
    appliedFilters: string[];
}

export class RecipeFiltering extends React.Component<Props, State> {
    constructor(props) {
        super(props);
        bindAll(this, "resetAppliedFilters", "removeFilter");
        this.state = {
            recipes: [],
            ingredientList: [],
            appliedFilters: [],
        };
        this.updateState();
    }

    updateState() {
        getAllIngredients().then(ingredients => {
            this.setState({
                ingredientList: reduceIngredients(ingredients),
            });
        });
        getRecipes().then(recipes => {
            this.setState({ recipes: recipes });
        });
    }

    render() {
        if (this.state.recipes.length !== 0) {
            return (
                <div className="filter-content">
                    <FilterList
                        filters={this.state.appliedFilters}
                        removeFilter={this.removeFilter}
                    />
                    <FilterInput
                        ingredients={this.state.ingredientList}
                        filterAdded={filter =>
                            this.setState({
                                appliedFilters: [...this.state.appliedFilters, filter],
                            })
                        }
                    />
                    <div className="filtered-recipes">
                        <FilteredRecipes
                            recipes={this.state.recipes}
                            filters={this.state.appliedFilters}
                        />
                    </div>
                </div>
            );
        } else {
            return <LoadingSpinner />;
        }
    }

    getAppliedFiltersWithSubsitutes(): string[] {
        let filters = [];
        this.state.appliedFilters.forEach(ingredient => {
            if (SUBSTITUTES[ingredient]) {
                filters = filters.concat(SUBSTITUTES[ingredient]);
            } else {
                filters.push(ingredient);
            }
        });
        return filters;
    }

    resetAppliedFilters() {
        this.setState({ appliedFilters: [] });
    }

    removeFilter(removable) {
        return () => {
            this.setState({
                appliedFilters: this.state.appliedFilters.filter(filter => filter !== removable),
            });
        };
    }
}

export function FilteredRecipes(props: { recipes: Recipe[]; filters: string[] }) {
    const filteredRecipes = filterRecipes(props.filters, props.recipes);

    return (
        <ul className="filtered-recipes__list">
            {filteredRecipes.length !== 0 ? (
                filteredRecipes.map(recipeName => (
                    <li className="filtered-recipes__list__item" key={recipeName}>
                        <Link
                            to={"/resepti/" + recipeName}
                            className="filtered-recipes__list__item__link"
                        >
                            {recipeName}
                        </Link>
                    </li>
                ))
            ) : (
                <div className="filtered-recipes__list__no-results">Ei reseptejä</div>
            )}
        </ul>
    );
}
