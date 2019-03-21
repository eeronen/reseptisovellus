import "mocha";
import * as React from "react";
import { expect } from "chai";
import { shallow } from "enzyme";

import { Menu } from "../menu";
import { ConnectedSearch } from "../search";
import { NavigationLinks } from "../navigationLinks";

describe("menu", () => {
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

    it("Should expand and collapse menu", () => {
        const wrapper = shallow(<Menu />);
        const instance = wrapper.instance() as Menu;
        instance.toggleNavigationLinkExpanded();
        expect(instance.state.navigationExpanded).to.be.true;

        instance.toggleNavigationLinkExpanded();
        expect(instance.state.navigationExpanded).to.be.false;
    });

    it("Should expand and collapse search", () => {
        const wrapper = shallow(<Menu />);
        const instance = wrapper.instance() as Menu;

        instance.toggleSearchExpanded();
        expect(instance.state.searchExpanded).to.be.true;

        instance.toggleSearchExpanded();
        expect(instance.state.searchExpanded).to.be.false;
    });
});
