import React from "react";
import { Link } from "react-router-dom";
import _ from "underscore";
import { getAllIngredients, getRecipes } from "../../services/recipeservice";
import { Recipe } from "../../recipe";
import { SUBSTITUTES } from "./filteringConstants";
import { categorizeIngredients, filterRecipes } from "./filteringFunctions";
import { Filter, CategorizedFilters } from "./filteringInterfaces";
import { FilterMenu } from "./filterMenu";
import { LoadingPot } from "../../commonComponents/loadSpinner";

interface Props {}

interface State {
    filters: CategorizedFilters;
    recipes: Recipe[];
    showFilters: boolean;
}

export class RecipeFiltering extends React.Component<Props, State> {
    constructor(props) {
        super(props);
        _.bindAll(this, "checkRecipe", "resetAppliedFilters");
        this.state = {
            filters: {},
            recipes: [],
            showFilters: false,
        };
        getAllIngredients().then(ingredients => {
            this.setState({
                filters: categorizeIngredients(ingredients),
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
                    <FilterMenu
                        filters={this.state.filters}
                        checkRecipe={this.checkRecipe}
                        resetFilters={this.resetAppliedFilters}
                    />
                    <div className="filtered-recipes">
                        <FilteredRecipes
                            recipes={this.state.recipes}
                            filters={this.getAppliedFilters()}
                        />
                    </div>
                </div>
            );
        } else {
            return <LoadingPot />;
        }
    }

    checkRecipe(category: string, index: number) {
        this.state.filters[category][index].isChecked = !this.state.filters[category][index]
            .isChecked;
        this.setState({
            filters: this.state.filters,
        });
    }

    getAppliedFiltersWithSubsitutes(): string[] {
        let appliedFilters = [];
        for (const category in this.state.filters) {
            this.state.filters[category].forEach(ingredient => {
                if (ingredient.isChecked) {
                    if (SUBSTITUTES[ingredient.name]) {
                        appliedFilters = appliedFilters.concat(SUBSTITUTES[ingredient.name]);
                    } else {
                        appliedFilters.push(ingredient.name);
                    }
                }
            });
        }
        return appliedFilters;
    }

    getAppliedFilters(): string[] {
        let appliedFilters = [];
        for (const category in this.state.filters) {
            this.state.filters[category].forEach(ingredient => {
                if (ingredient.isChecked) {
                    appliedFilters.push(ingredient.name);
                }
            });
        }
        return appliedFilters;
    }

    resetAppliedFilters() {
        for (const category in this.state.filters) {
            this.state.filters[category].forEach(filter => {
                filter.isChecked = false;
            });
        }
        this.setState({ filters: this.state.filters });
    }
}

function FilteredRecipes(props: { recipes: Recipe[]; filters: string[] }) {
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
