import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";

import { BasicInfoForm } from "../BasicInfoForm";

describe("basicInfoForm", () => {
    it("Should contain all fields for empty recipe", () => {
        const wrapper = shallow(
            <BasicInfoForm
                recipe={{
                    name: "",
                    category: "",
                    cookingTime: 0,
                    portions: 0,
                    ingredients: [],
                    instructions: [],
                    description: "",
                }}
                changeHandler={() => {}}
            />
        );
        expect(wrapper.find(".recipeform__input")).to.have.lengthOf(4);
        expect(wrapper.text()).to.contain("Reseptin nimi");
        expect(wrapper.text()).to.contain("Kategoria");
        expect(wrapper.text()).to.contain("Valmistusaika");
        expect(wrapper.text()).to.contain("Annokset");
    });
});
