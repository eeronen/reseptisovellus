import React from "react";
import _ from "underscore";
import $ from "jquery";
import { getAllIngredients } from "./services/recipeservice";
import { INGREDIENT_CLASSES, SUBSTITUTES, IGNORED_WORDS } from "./constants";
//@ts-ignore
import ArrowIcon from "../assets/menu-arrow.png";

interface Filter {
    name: string,
    isChecked: boolean
}

interface CategorizedFilters {
    [key: string]: Filter[]
}

interface Props {}

interface State {
    filters: CategorizedFilters
}

export class RecipeFiltering extends React.Component<Props, State> {
    constructor(props) {
        super(props);
        _.bindAll(this,"checkRecipe");
        this.state = {
            filters: {}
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
        this.state.filters[category][index].isChecked = !this.state.filters[category][index].isChecked;
        this.setState({
            filters: this.state.filters
        });
    }

    getAppliedFilters(): Filter[] {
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

function categorizeIngredients(allIngredients:string[]): CategorizedFilters {
    const categorized = {};
    allIngredients.forEach(ingredient => {
        const ingredientToAdd = stripIngredientName(findSubstitute(ingredient));
        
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

function findSubstitute(ingredient: string): string {
    for (const substitute in SUBSTITUTES) {
        if (SUBSTITUTES[substitute].includes(ingredient)) {
            return substitute
        }
    }
    return ingredient;
}

function findCategory(ingredient:string): string {
    for (const ingredientClass in INGREDIENT_CLASSES) {
        if (INGREDIENT_CLASSES[ingredientClass].includes(ingredient)) {
            return ingredientClass;
        }
    }
    return "Muut";
}

function stripIngredientName(word:string): string {
    const splitted = word.split(" ")
    if (splitted.length === 1) {
        return word;
    } else {
        for (const ignoreWord of IGNORED_WORDS) {
            if (splitted.indexOf(ignoreWord) !== -1) {
                splitted.splice(splitted.indexOf(ignoreWord), 1);
            }
        }
        return splitted.join(" ")
    }
}