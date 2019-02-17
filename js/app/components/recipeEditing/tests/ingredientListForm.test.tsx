import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";
import * as sinon from "sinon";

import { IngredientListForm, IngredientFormRow } from "../IngredientListForm";
import { MoveButtons, RemoveButton } from "../recipeEditing";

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

    it("Should contain move and remove row buttons", () => {
        const wrapper = shallow(
            <IngredientFormRow
                selected={true}
                index={1}
                rowSelected={() => {}}
                moveIngredient={() => {}}
                removeIngredient={() => {}}
            />
        );

        expect(wrapper.find(MoveButtons)).to.have.lengthOf(1);
        expect(wrapper.find(RemoveButton)).to.have.lengthOf(1);
    });

    it("Should not contain move and remove row buttons", () => {
        const wrapper = shallow(
            <IngredientFormRow
                selected={false}
                index={1}
                rowSelected={() => {}}
                moveIngredient={() => {}}
                removeIngredient={() => {}}
            />
        );

        expect(wrapper.find(MoveButtons)).to.have.lengthOf(0);
        expect(wrapper.find(RemoveButton)).to.have.lengthOf(0);
    });
});
