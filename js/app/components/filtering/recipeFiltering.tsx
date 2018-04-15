import React from "react";
import { Link } from "react-router-dom";
import _ from "underscore";
import $ from "jquery";
import { getAllIngredients, getRecipes } from "../../services/recipeservice";
import { Recipe } from "../../recipe";
import { SUBSTITUTES } from "./filteringConstants";
import { categorizeIngredients, findSubstitute, findCategory, stripIngredientName, filterRecipes } from "./filteringFunctions";
import { Filter, CategorizedFilters } from "./filteringInterfaces";
//@ts-ignore
import ArrowIcon from "../../../assets/menu-arrow.png";

interface Props {}

interface State {
    filters: CategorizedFilters,
    recipes: Recipe[],
    showFilters: boolean
}

export class RecipeFiltering extends React.Component<Props, State> {
    constructor(props) {
        super(props);
        _.bindAll(this,"checkRecipe", "resetAppliedFilters", "toggleFilterMenu");
        this.state = {
            filters: {},
            recipes: [],
            showFilters: false
        };
        getAllIngredients().then(ingredients => {
            this.setState({
                filters: categorizeIngredients(ingredients)
            });
        });
        getRecipes().then(recipes => {
            this.setState({recipes: recipes});
        });
    }

    render() {
        console.log(this.getAppliedFilters());
        return <div className="filter-content">
            <div className="filter-menu__expand" onClick={this.toggleFilterMenu}>{this.state.showFilters ? "Piilota" : "Näytä"} suodattimet</div>
            <div className={this.state.showFilters ? "filter-menu" : "filter-menu hidden"}>
            <div className="filters">
                <CategoryList filters={this.state.filters}
                            checkFunction={this.checkRecipe}/>
            </div>
            <div className="filter-menu__buttons">
                <div className="filter-menu__buttons__empty" onClick={this.resetAppliedFilters}>Tyhjennä suodattimet</div>
            </div>
            </div>
            <div className="filtered-recipes">
                <FilteredRecipes recipes={this.state.recipes} filters={this.getAppliedFilters()}/>
            </div>
        </div>
    }

    toggleFilterMenu() {
        this.setState({
            showFilters: !this.state.showFilters
        });
    }

    checkRecipe(category:string ,index: number) {
        this.state.filters[category][index].isChecked = !this.state.filters[category][index].isChecked;
        this.setState({
            filters: this.state.filters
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
        this.setState({filters: this.state.filters});
    }
}

function FilteredRecipes(props:{recipes: Recipe[], filters: string[]}) {
    console.log(filterRecipes(props.filters, props.recipes));
    const filteredRecipes = filterRecipes(props.filters, props.recipes);

    return <ul className="filtered-recipes__list">
        {filteredRecipes.length !== 0 
            ? filteredRecipes.map(recipeName =>
                <li className="filtered-recipes__list__item" key={recipeName}> 
                    <Link to={"/resepti/" + recipeName} className="filtered-recipes__list__item__link">{recipeName}</Link>
                </li>)
            : <div className="filtered-recipes__list__no-results">Ei reseptejä</div>
        }
    </ul>
}

function CategoryList(props: {filters: CategorizedFilters, checkFunction: Function}) {
    return (<div className="filter-list__container">
        {_.keys(props.filters).map((category) => (
            <ul className="filter-list collapsed" key={category}>
                <CategoryTitle category={category} />
                <IngredientList ingredients={props.filters[category]}
                                checkFunction={props.checkFunction}
                                category={category}/>
            </ul>
        ))}
    </div>)
}

function CategoryTitle(props: {category:string}) {
    return <div className="filter-list__title" onClick={e => $(e.target).closest(".filter-list").toggleClass("collapsed")}>
        <img className="filter-list__title__icon" src={ArrowIcon} />
        {props.category}
    </div>
}

function IngredientList(props: {ingredients: any, checkFunction: Function, category: string}) {
    return props.ingredients.map((ingredient, index) => (
        <li className={"filter-item" + (ingredient.isChecked ? " checked" : "")}
            key={ingredient.name}
            onClick={() => props.checkFunction(props.category, index)}>{ingredient.name}</li>
    ))
}
