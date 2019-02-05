import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";
import * as sinon from "sinon";

import { RecipeView, RecipeViewHeader } from "../recipeView";
import { PortionControl } from "../portions";
import { Recipe } from "../../../recipe";

beforeEach(() => {
    sinon.stub(RecipeView.prototype, "updateRecipe");
});

afterEach(() => {
    //@ts-ignore
    RecipeView.prototype.updateRecipe.restore();
});

const testRecipe: Recipe = {
    name: "test-recipe",
    portions: 1,
    ingredients: [{ name: "ingredient", quantity: 10 }],
    category: "muut",
    cookingTime: 1,
    instructions: [],
    description: "",
};

describe("recipeView", () => {
    it("Should render recipe", () => {
        const wrapper = shallow(<RecipeView recipeName={"test recipe"} />);
        expect(wrapper.find(".recipe-details__content")).to.have.lengthOf(1);
        expect(wrapper.find(RecipeViewHeader)).to.have.lengthOf(1);
        expect(wrapper.find(PortionControl)).to.have.lengthOf(1);
    });

    it("Should calculate new portions", () => {
        const wrapper = new RecipeView({ recipeName: "test-recipe" });
        wrapper.state = {
            recipe: testRecipe,
            portions: testRecipe.portions,
            editableIndex: 0,
            isInEditMode: false,
            portionMultiplier: 1,
        };
        wrapper.setState = state => {
            Object.assign(wrapper.state, state);
        };

        wrapper.calculateNewPortions(25);
        expect(wrapper.state.portions).to.be.equal(2.5);
        expect(wrapper.state.portionMultiplier).to.be.equal(2.5);

        expect(wrapper.getMultipliedIngredients()[0].quantity).to.be.equal(25);
    });
});
