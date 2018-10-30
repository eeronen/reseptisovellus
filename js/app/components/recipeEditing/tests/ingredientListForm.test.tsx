import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";
import * as sinon from "sinon";

import { IngredientListForm } from "../IngredientListForm";

describe("ingredientListForm", () => {
    const recipe = {
        name: "",
        category: "",
        cookingTime: 0,
        portions: 0,
        ingredients: [],
        instructions: [],
        description: "",
    };

    const props = {
        recipe,
        valueChangeHandler: () => {},
        addIngredient: () => {},
        removeIngredient: () => {},
        moveIngredient: () => {},
    };

    it("Should contain title", () => {
        const wrapper = shallow(<IngredientListForm {...props} />);
        expect(wrapper.text()).to.contain("Ainekset");
    });

    it("should contain adding buttons", () => {
        const wrapper = shallow(<IngredientListForm {...props} />);

        expect(wrapper.find("button")).to.have.lengthOf(2);
    });

    it("should add new subtitle", () => {
        const addIngredient = sinon.fake();
        const wrapper = shallow(
            <IngredientListForm {...{ ...props, addIngredient: addIngredient }} />
        );
        wrapper
            .find("button")
            .first()
            .simulate("click");
        expect(addIngredient.called).to.be.true;
    });

    it("should add new ingredient", () => {
        const addIngredient = sinon.fake();
        const wrapper = shallow(
            <IngredientListForm {...{ ...props, addIngredient: addIngredient }} />
        );
        wrapper
            .find("button")
            .last()
            .simulate("click");
        expect(addIngredient.called).to.be.true;
    });
});
