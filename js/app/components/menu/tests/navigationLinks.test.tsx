import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { expect } from "chai";
import { shallow } from "enzyme";

import { NavigationLinks } from "../navigationLinks";

describe("navigationLinks", () => {
    it("Should render collapsed", () => {
        const wrapper = shallow(<NavigationLinks isExpanded={false} toggleExpanded={() => 1} />);
        expect(wrapper.find(".navigation-bar__link-container.collapsed")).to.have.lengthOf(1);
        expect(wrapper.find(".navigation-bar__link-container.expanded")).to.have.lengthOf(0);
    });

    it("Should render expanded", () => {
        const wrapper = shallow(<NavigationLinks isExpanded={true} toggleExpanded={() => 1} />);
        expect(wrapper.find(".navigation-bar__link-container.expanded")).to.have.lengthOf(1);
        expect(wrapper.find(".navigation-bar__link-container.collapsed")).to.have.lengthOf(0);
    });

    it.skip("Should call toggle function on click", () => {
        const toggleFunction = sinon.fake();
        const wrapper = shallow(
            <NavigationLinks isExpanded={true} toggleExpanded={toggleFunction} />
        );
        wrapper.find(".navigation-bar__menu-icon").simulate("click");
        expect(toggleFunction.called).to.be.true;
    });
});
