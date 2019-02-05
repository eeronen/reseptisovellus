import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";
import * as sinon from "sinon";

import { InstructionListForm } from "../InstructionsListForm";

describe("instructionsListForm", () => {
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
        addInstruction: () => {},
        removeInstruction: () => {},
        moveInstruction: () => {},
    };

    it("Should contain title", () => {
        const wrapper = shallow(<InstructionListForm {...props} />);
        expect(wrapper.text()).to.contain("Työvaiheet");
    });

    it("should contain adding buttons", () => {
        const wrapper = shallow(<InstructionListForm {...props} />);

        expect(wrapper.find("button")).to.have.lengthOf(1);
    });
    it("should add new instruction", () => {
        const addInstruction = sinon.fake();
        const wrapper = shallow(
            <InstructionListForm {...{ ...props, addInstruction: addInstruction }} />
        );
        wrapper.find("button").simulate("click");
        expect(addInstruction.called).to.be.true;
    });
});
