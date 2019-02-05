import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { shallow } from "enzyme";
import { expect } from "chai";
import { TEST_RECIPE } from "../../../../../test/testRecipe";
import { LoadingSpinner } from "../../../commonComponents/loadSpinner";
import { Link } from "react-router-dom";
import { RecipeList, RecipeListItems } from "../recipeList";
import { RecipeFiltering } from "../../filtering/recipeFiltering";

sinon.stub(RecipeList.prototype, "updateRecipes");

const TEST_RECIPE_CATEGORY = TEST_RECIPE[0].category;

describe("recipeList", () => {
    it("Should render correctly", () => {
        const wrapper = shallow(<RecipeList category={TEST_RECIPE_CATEGORY} />);
        wrapper.instance().setState({ recipes: ["foo", "bar"] });
        wrapper.update();

        expect(wrapper.find(LoadingSpinner)).to.have.lengthOf(0);
        expect(wrapper.find(RecipeListItems)).to.have.lengthOf(1);
    });

    it("Should render filtered recipes", () => {
        const wrapper = shallow(<RecipeList category="Kaikki" />);
        expect(wrapper.find(RecipeFiltering)).to.have.lengthOf(1);
    });

    it("Should have links", () => {
        const wrapper = shallow(<RecipeListItems recipes={TEST_RECIPE} />);
        expect(wrapper.find(Link)).to.have.lengthOf(3);
    });
});
