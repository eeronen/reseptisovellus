import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { shallow } from "enzyme";
import { RecipeFiltering, FilteredRecipes } from "../recipeFiltering";
import { expect } from "chai";
import { FilterList } from "../filterList";
import { FilterInput } from "../filterInput";
import { LoadingSpinner } from "../../../commonComponents/loadSpinner";
import { TEST_RECIPE } from "../../../../../test/testRecipe";
import { Link } from "react-router-dom";

sinon.stub(RecipeFiltering.prototype, "updateState");

const INGREDIENTS = ["foo", "bar"];

describe("recipeFiltering", () => {
    it("Should render loading spinner", () => {
        const wrapper = shallow(<RecipeFiltering />);
        expect(wrapper.find(LoadingSpinner)).to.have.lengthOf(1);
        expect(wrapper.find(FilterInput)).to.have.lengthOf(0);
    });

    it("Should render all components", () => {
        const wrapper = shallow(<RecipeFiltering />);
        wrapper.setState({ recipes: TEST_RECIPE, ingredientList: INGREDIENTS });
        wrapper.update();
        expect(wrapper.find(FilterList)).to.have.lengthOf(1);
        expect(wrapper.find(FilterInput)).to.have.lengthOf(1);
        expect(wrapper.find(FilteredRecipes)).to.have.lengthOf(1);
    });

    it("Should reset filters", () => {
        const wrapper = shallow(<RecipeFiltering />);
        wrapper.setState({
            recipes: TEST_RECIPE,
            ingredientList: INGREDIENTS,
            appliedFilters: ["foo"],
        });
        (wrapper.instance() as RecipeFiltering).resetAppliedFilters();
        expect((wrapper.instance() as RecipeFiltering).state.appliedFilters).to.have.lengthOf(0);
    });

    it("Should remove filter", () => {
        const wrapper = shallow(<RecipeFiltering />);
        wrapper.setState({
            recipes: TEST_RECIPE,
            ingredientList: INGREDIENTS,
            appliedFilters: ["foo", "bar"],
        });
        (wrapper.instance() as RecipeFiltering).removeFilter("foo")();
        expect((wrapper.instance() as RecipeFiltering).state.appliedFilters).to.have.lengthOf(1);

        (wrapper.instance() as RecipeFiltering).removeFilter("bar")();
        expect((wrapper.instance() as RecipeFiltering).state.appliedFilters).to.have.lengthOf(0);
    });

    it("Should get filters with substitutes", () => {
        const wrapper = shallow(<RecipeFiltering />);
        wrapper.setState({
            appliedFilters: ["etikkaa"],
        });
        const substistuted = (wrapper.instance() as RecipeFiltering).getAppliedFiltersWithSubsitutes();
        expect(substistuted).to.have.members([
            "etikkaa",
            "riisiviinietikkaa",
            "punaviinietikkaa",
            "valkoviinietikkaa",
            "viinietikkaa",
        ]);
    });
});

describe("filteredRecipes", () => {
    it("Should render all matching recipes", () => {
        const wrapper = shallow(<FilteredRecipes recipes={TEST_RECIPE} filters={["foo"]} />);
        expect(wrapper.find(Link)).to.have.lengthOf(2);
    });
    it("Should render no recipes", () => {
        const wrapper = shallow(
            <FilteredRecipes recipes={TEST_RECIPE} filters={["nonexistent"]} />
        );
        expect(wrapper.find(Link)).to.have.lengthOf(0);
        expect(wrapper.find(".filtered-recipes__list__no-results")).to.have.lengthOf(1);
    });
});
