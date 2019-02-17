import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";

import { Ingredient } from "../../../recipe";
import { Ingredients } from "../ingredients";

const ingredients: Ingredient[] = [
    {
        subtitle: "Subtitle1",
    },
    {
        name: "aaa",
        unit: "u1",
        quantity: 1,
    },
    {
        name: "bbb",
        quantity: 1.23456,
    },
    {
        name: "ccc",
        quantity: 0,
    },
];
const wrapper = shallow(<Ingredients ingredients={ingredients} showEditDialog={() => {}} />);

describe("ingredients", () => {
    it("Should render list of ingredients", () => {
        expect(wrapper.find("li")).to.have.lengthOf(3);
    });

    it("Should render subtitle", () => {
        expect(wrapper.find(".ingredientList__ingredient-subtitle")).to.have.lengthOf(1);
    });

    it("Should round to 2 decimals", () => {
        const roundedWrapper = shallow(
            <Ingredients ingredients={[ingredients[2]]} showEditDialog={() => {}} />
        );
        expect(roundedWrapper.find(".ingredientList__ingredient-quantity").text()).to.equal(
            "1.23 "
        );
    });

    it("Should omit quantity of 0", () => {
        const omittedWrapper = shallow(
            <Ingredients ingredients={[ingredients[3]]} showEditDialog={() => {}} />
        );
        expect(omittedWrapper.find(".ingredientList__ingredient-quantity").text()).to.equal(" ");
    });
});
