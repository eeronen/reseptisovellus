import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";

import { Ingredient } from "../../../recipe";
import { IngredientList } from "../ingredients";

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
const wrapper = shallow(
    <IngredientList
        ingredients={ingredients}
        setEditableIndex={() => {}}
        setPortions={() => {}}
        portionMultiplier={1}
        isInEditMode={false}
        editableIndex={undefined}
        originalPortions={1}
        recipeName="test"
    />
);

describe("ingredients", () => {
    it("Should render list of ingredients", () => {
        expect(wrapper.find("li")).to.have.lengthOf(3);
    });

    it("Should render subtitle", () => {
        expect(wrapper.find(".ingredientList__ingredient-subtitle")).to.have.lengthOf(1);
    });

    it("Should round to 2 decimals", () => {
        const roundedWrapper = shallow(
            <IngredientList
                ingredients={[ingredients[2]]}
                setEditableIndex={() => {}}
                setPortions={() => {}}
                portionMultiplier={1}
                isInEditMode={false}
                editableIndex={undefined}
                originalPortions={1}
                recipeName="test"
            />
        );
        expect(roundedWrapper.find(".ingredientList__ingredient-quantity").text()).to.equal(
            "1.23 "
        );
    });

    it("Should omit quantity of 0", () => {
        const omittedWrapper = shallow(
            <IngredientList
                ingredients={[ingredients[3]]}
                setEditableIndex={() => {}}
                setPortions={() => {}}
                portionMultiplier={1}
                isInEditMode={false}
                editableIndex={undefined}
                originalPortions={1}
                recipeName="test"
            />
        );
        expect(omittedWrapper.find(".ingredientList__ingredient-quantity").text()).to.equal(" ");
    });
});
