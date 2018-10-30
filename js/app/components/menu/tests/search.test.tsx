import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";

import { NavigationLinks } from "../navigationLinks";

describe("search", () => {
    it("Should render collapsed", () => {
        const wrapper = shallow(<NavigationLinks isExpanded={false} toggleExpanded={() => 1} />);
        expect(wrapper.find(".navigation-bar__link-container.collapsed")).to.have.lengthOf(1);
        expect(wrapper.find(".navigation-bar__link-container.expanded")).to.have.lengthOf(0);
    });
});
