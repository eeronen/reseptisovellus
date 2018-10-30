import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { shallow } from "enzyme";
import { expect } from "chai";

import { RecipeEditing } from "../recipeEditing";
import { Ingredient } from "../../../recipe";

sinon.stub(RecipeEditing.prototype, "updateRecipe");

describe("recipeEditing", () => {
    const wrapper = shallow(<RecipeEditing recipeName="uusi" />);
    const instance = wrapper.instance() as RecipeEditing;

    it("Should add ingredients", () => {
        expect(instance.state.recipe.ingredients).to.have.lengthOf(0);

        instance.addIngredient(new Ingredient(true));
        expect(instance.state.recipe.ingredients).to.have.lengthOf(1);
    });

    it("Should change ingredient info", () => {
        instance.handleIngredientChange(0, "name", "foobar");
        expect(instance.state.recipe.ingredients[0].name).to.equal("foobar");
    });

    it("Should remove ingredients", () => {
        expect(instance.state.recipe.ingredients).to.have.lengthOf(1);
        instance.removeIngredient(0);
        expect(instance.state.recipe.ingredients).to.have.lengthOf(0);
    });

    it("Should move ingredient", () => {
        instance.addIngredient(new Ingredient(true));
        instance.addIngredient(new Ingredient(false));

        instance.moveIngredient(0, "down");
        expect(instance.state.recipe.ingredients[0]).to.have.property("subtitle");
        expect(instance.state.recipe.ingredients[1]).to.not.have.property("subtitle");

        instance.moveIngredient(1, "up");
        expect(instance.state.recipe.ingredients[1]).to.have.property("subtitle");
        expect(instance.state.recipe.ingredients[0]).to.not.have.property("subtitle");
    });

    it("Should not move out of index", () => {
        instance.moveIngredient(0, "up");
        expect(instance.state.recipe.ingredients[0]).to.not.have.property("subtitle");

        instance.moveIngredient(1, "down");
        expect(instance.state.recipe.ingredients[1]).to.have.property("subtitle");
    });

    it("Should add instruction", () => {
        expect(instance.state.recipe.instructions).to.have.lengthOf(0);
        instance.addInstruction();
        expect(instance.state.recipe.instructions).to.have.lengthOf(1);
    });

    it("Should remove instruction", () => {
        expect(instance.state.recipe.instructions).to.have.lengthOf(1);
        instance.removeInstruction(0);
        expect(instance.state.recipe.instructions).to.have.lengthOf(0);
    });

    it("Should change instruction info", () => {
        instance.addInstruction();
        instance.addInstruction();
        instance.handleInstructionChange(0, "foo");
        instance.handleInstructionChange(1, "bar");
        expect(instance.state.recipe.instructions[0]).to.equal("foo");
        expect(instance.state.recipe.instructions[1]).to.equal("bar");
    });

    it("Should move instruction", () => {
        instance.moveInstruction(0, "down");
        expect(instance.state.recipe.instructions[0]).to.equal("bar");
        expect(instance.state.recipe.instructions[1]).to.equal("foo");

        instance.moveInstruction(1, "up");
        expect(instance.state.recipe.instructions[0]).to.equal("foo");
        expect(instance.state.recipe.instructions[1]).to.equal("bar");
    });

    it("Should not move instruction out of index", () => {
        instance.moveInstruction(0, "up");
        expect(instance.state.recipe.instructions[0]).to.equal("foo");

        instance.moveIngredient(1, "down");
        expect(instance.state.recipe.instructions[1]).to.equal("bar");
    });
});
