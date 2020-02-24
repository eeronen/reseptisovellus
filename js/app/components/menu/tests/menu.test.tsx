import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";
import { restore } from "sinon";

import { Menu } from "../menu";
import { ConnectedSearch } from "../search";
import { NavigationLinks } from "../navigationLinks";

describe("menu", () => {
    afterEach(() => {
        restore();
    });
    it("Menu should be rendered", () => {
        const wrapper = shallow(<Menu />);
        expect(wrapper.find(".navigation-bar")).to.have.lengthOf(1);
    });

    it("Should contain search button", () => {
        const wrapper = shallow(<Menu />);
        expect(wrapper.find(ConnectedSearch)).to.have.lengthOf(1);
    });

    it("Should contain links", () => {
        const wrapper = shallow(<Menu />);
        expect(wrapper.find(NavigationLinks)).to.have.lengthOf(1);
    });
});
