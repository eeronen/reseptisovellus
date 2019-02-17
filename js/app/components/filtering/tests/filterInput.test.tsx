import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { shallow } from "enzyme";

import { FilterInput, FilterInputState } from "../filterInput";
import { TEST_RECIPE } from "../../../../../test/testRecipe";
import { expect } from "chai";
import { removeDuplicateValues } from "../utils/filteringFunctions";

const TEST_INGREDIENTS = removeDuplicateValues(
    TEST_RECIPE.reduce(
        (ingredients, recipe) =>
            ingredients.concat(recipe.ingredients.map(ingredient => ingredient.name)),
        [] as string[]
    )
);

describe("filterInput", () => {
    it("Should change filter input", () => {
        const wrapper = shallow(
            <FilterInput ingredients={TEST_INGREDIENTS} filterAdded={() => undefined} />
        );
        wrapper.find("input").simulate("change", { target: { value: "foobar" } });
        expect((wrapper.instance().state as FilterInputState).inputValue).to.be.equal("foobar");
    });

    it("Should add filter and clear input", () => {
        const filterAddedFunction = sinon.fake();
        const wrapper = shallow(
            <FilterInput ingredients={TEST_INGREDIENTS} filterAdded={filterAddedFunction} />
        );
        wrapper.find("input").simulate("change", { target: { value: "foo" } });
        wrapper
            .find(".filter-input__suggestion-list__item")
            .first()
            .simulate("click");
        expect((wrapper.instance().state as FilterInputState).inputValue).to.be.empty;
        expect(filterAddedFunction.called).to.be.true;
    });

    it("Should return suggestions", () => {
        const wrapper = shallow(
            <FilterInput ingredients={TEST_INGREDIENTS} filterAdded={() => undefined} />
        );
        wrapper.find("input").simulate("change", { target: { value: "F" } });
        expect((wrapper.instance() as FilterInput).getSuggestions()).to.have.members(["foo"]);
    });
});
