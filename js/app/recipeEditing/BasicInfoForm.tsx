import React from "react";
import { Recipe } from "../recipe";

export function BasicInfoForm(props: {recipe: Recipe, changeHandler: any}) {
    return <div className="recipeform-group recipeform_basic-info">
        <label className="recipeform-block">Reseptin nimi:
            <input  className="recipeform__input"
                    name="name"
                    value={props.recipe.name}
                    onChange={props.changeHandler} />
        </label>

        <label className="recipeform-block">Kategoria:
            <select className="recipeform__input category-options"
                    name="category"
                    value={props.recipe.category}
                    onChange={props.changeHandler}>
                <CategoryOptions />
            </select>
        </label>

        <label className="recipeform-block">Valmistusaika tunteina:
            <input  className="recipeform__input"
                    name="cookingTime"
                    type="number"
                    value={props.recipe.cookingTime}
                    onChange={props.changeHandler} />
        </label>

        <label className="recipeform-block">Annokset:
            <input  className="recipeform__input"
                    name="portions"
                    type="number"
                    value={props.recipe.portions}
                    onChange={props.changeHandler} />
        </label>
    </div>
}

function CategoryOptions(): any {
    const categories = ["Pääruuat", "Leivät", "Kastikkeet",
                        "Lisukkeet", "Juomat", "Perusohjeet",
                        "Makeat", "Muut"];

    return categories.map(category => {
        return <option key={category}>{category}</option>
    })
}