import * as React from "react";
import { Recipe } from "../../recipe";
import { CATEGORIES } from "../../constants";
import { noSpecialChars, notEmpty, isNumeric, isPositive } from "./FormValidators";
import { ValidatedInput } from "./validatedInput";

export function BasicInfoForm(props: { recipe: Recipe; changeHandler: any }) {
    return (
        <div className="recipeform-group recipeform_basic-info">
            <label className="recipeform-block">
                Reseptin nimi:
                <ValidatedInput
                    className={"recipeform__input"}
                    name="name"
                    value={props.recipe.name}
                    onChange={props.changeHandler}
                    validators={[noSpecialChars, notEmpty]}
                />
            </label>

            <label className="recipeform-block">
                Kategoria:
                <select
                    className="recipeform__input category-options"
                    name="category"
                    value={props.recipe.category}
                    onChange={props.changeHandler}
                >
                    <CategoryOptions />
                </select>
            </label>

            <label className="recipeform-block">
                Valmistusaika tunteina:
                <ValidatedInput
                    className="recipeform__input"
                    name="cookingTime"
                    type="number"
                    value={props.recipe.cookingTime}
                    onChange={props.changeHandler}
                    validators={[notEmpty, isNumeric, isPositive]}
                />
            </label>

            <label className="recipeform-block">
                Annokset:
                <ValidatedInput
                    className="recipeform__input"
                    name="portions"
                    type="number"
                    value={props.recipe.portions}
                    onChange={props.changeHandler}
                    validators={[notEmpty, isNumeric, isPositive]}
                />
            </label>
        </div>
    );
}

function CategoryOptions(): any {
    return CATEGORIES.map(category => {
        return <option key={category}>{category}</option>;
    });
}
