import * as React from "react";
import { Link } from "react-router-dom";
import { reduceIngredients } from "./utils/filteringFunctions";
import { Recipe } from "../../recipe";
import { filterRecipes } from "./utils/filteringFunctions";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

import { FilterInput } from "./filterInput";
import { FilterList } from "./filterList";
import { selectors, useAppDispatch, useAppSelector } from "../../state";
import { viewStateAction } from "../../state/viewState";

export const RecipeFiltering: React.FC<{}> = () => {
    const dispatch = useAppDispatch();

    const addFilter = React.useCallback(
        (filter) => dispatch(viewStateAction.addFilter(filter)),
        []
    );
    const removeFilter = React.useCallback(
        (filter) => () => dispatch(viewStateAction.removeFilter(filter)),
        []
    );

    const recipes = useAppSelector((state) => selectors.getAllRecipes(state));
    const allIngredients = useAppSelector((state) => selectors.getAllIngredientNames(state));
    const ingredientList = React.useMemo(() => reduceIngredients(allIngredients), [allIngredients]);
    const appliedFilters = useAppSelector((state) => selectors.getAppliedFilters(state));
    const isLoaded = useAppSelector((state) => selectors.isRecipesLoaded(state));
    if (isLoaded) {
        return (
            <div className="filter-content">
                <FilterList filters={appliedFilters} removeFilter={removeFilter} />
                <FilterInput ingredients={ingredientList} filterAdded={addFilter} />
                <div className="filtered-recipes">
                    <FilteredRecipes recipes={recipes} filters={appliedFilters} />
                </div>
            </div>
        );
    } else {
        return <LoadingSpinner />;
    }
};

export function FilteredRecipes(props: { recipes: Recipe[]; filters: string[] }) {
    const filteredRecipes = filterRecipes(props.filters, props.recipes);

    return (
        <ul className="filtered-recipes__list">
            {filteredRecipes.length !== 0 ? (
                filteredRecipes.map((recipeName) => (
                    <li className="filtered-recipes__list-item" key={recipeName}>
                        <Link to={"/resepti/" + recipeName} className="filtered-recipes__link">
                            {recipeName}
                        </Link>
                    </li>
                ))
            ) : (
                <div className="filtered-recipes__list--no-results">Ei reseptejä</div>
            )}
        </ul>
    );
}
