import React from "react";
import _ from "underscore";
import { getAllIngredients } from "./services/recipeservice";
import { INGREDIENT_CLASSES, SUBSTITUTES } from "./constants";

interface filterProps {}

interface filterState {
    filters: any
}

export class RecipeFiltering extends React.Component<filterProps, filterState> {
    constructor(props) {
        super(props);
        _.bindAll(this,"checkRecipe");
        this.state = {
            filters: []
        };
        getAllIngredients().then(ingredients => {
            this.setState({
                filters: categorizeIngredients(ingredients)
            });
        });
    }

    render() {
        console.log(this.getAppliedFilters());
        return <div className="filter-content">
            <CategoryList filters={this.state.filters}
                          checkFunction={this.checkRecipe}/>
        </div>
    }

    checkRecipe(category:string ,index: number) {
        this.state.filters[category][index].isChecked = !this.state.filters[category][index].isChecked
        this.setState({
            filters: this.state.filters
        })
    }

    getAppliedFilters() {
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
}

function CategoryList(props) {
    return (<div className="filter-list">
        {_.keys(props.filters).map((category) => (
            <ul className="filter-list" key={category}>{category}
                <IngredientList ingredients={props.filters[category]}
                                checkFunction={props.checkFunction}
                                category={category}/>
            </ul>
        ))}
    </div>)
}

function IngredientList(props) {
    return props.ingredients.map((ingredient, index) => (
        <li className={"filter-item" + (ingredient.isChecked ? " checked" : "")}
            key={ingredient.name}
            onClick={() => props.checkFunction(props.category, index)}>{ingredient.name}</li>
    ))
}

function categorizeIngredients(allIngredients:string[]) {
    const categorized = {};
    allIngredients.forEach(ingredient => {
        const ingredientToAdd = findSubstitute(ingredient);
        
        const category = findCategory(ingredientToAdd);

        if (categorized[category]) {
            if (!_.findKey(categorized[category], (ing:{name: string}) => ing.name === ingredientToAdd)) {
                categorized[category].push({name:ingredientToAdd, isChecked: false});
            }
        } else {
            categorized[category] = [{name:ingredientToAdd, isChecked: false}];
        }
    })
    console.log(categorized["Muut"].length)
    return categorized;
}

function findSubstitute(ingredient: string) {
    for (const substitute in SUBSTITUTES) {
        if (SUBSTITUTES[substitute].includes(ingredient)) {
            return substitute
        }
    }
    return ingredient;
}

function findCategory(ingredient:string) {
    for (const ingredientClass in INGREDIENT_CLASSES) {
        if (INGREDIENT_CLASSES[ingredientClass].includes(ingredient)) {
            return ingredientClass;
        }
    }
    return "Muut";
}