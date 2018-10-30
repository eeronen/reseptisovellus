import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { shallow } from "enzyme";
import { expect } from "chai";
import { TEST_RECIPE } from "../../../../../test/testRecipe";
import { Link } from "react-router-dom";
import { ManageRecipes, ManageRecipesListItems } from "../manageRecipesView";

sinon.stub(ManageRecipes.prototype, "updateRecipes");

describe("manageRecipesView", () => {
    it("Should render correctly", () => {
        const wrapper = shallow(<ManageRecipes />);
        wrapper.instance().setState({ recipes: ["foo", "bar"] });
        wrapper.update();
        expect(wrapper.find(ManageRecipesListItems)).to.have.lengthOf(1);
    });
    it("Should have links", () => {
        const wrapper = shallow(<ManageRecipesListItems recipes={TEST_RECIPE} />);
        expect(wrapper.find(Link)).to.have.lengthOf(3);
    });
});
