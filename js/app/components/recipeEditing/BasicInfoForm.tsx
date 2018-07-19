import * as React from "react";
import { Recipe } from "../../recipe";
import { CATEGORIES } from "../../constants";

interface IFormErrors {
    [key: string]: {
        isValid: boolean;
        message: string;
    };
}

export function BasicInfoForm(props: {
    recipe: Recipe;
    changeHandler: any;
    formErrors: IFormErrors;
}) {
    return (
        <div className="recipeform-group recipeform_basic-info">
            <label className="recipeform-block">
                Reseptin nimi:
                <input
                    className={`recipeform__input${
                        props.formErrors.name.isValid ? "" : " recipeform__input--error"
                    }`}
                    name="name"
                    value={props.recipe.name}
                    onChange={props.changeHandler}
                />
                <div className="recipeform__error">{props.formErrors.name.message}</div>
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
                <input
                    className="recipeform__input"
                    name="cookingTime"
                    type="number"
                    value={props.recipe.cookingTime}
                    onChange={props.changeHandler}
                />
            </label>

            <label className="recipeform-block">
                Annokset:
                <input
                    className="recipeform__input"
                    name="portions"
                    type="number"
                    value={props.recipe.portions}
                    onChange={props.changeHandler}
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
