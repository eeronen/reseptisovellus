import "mocha";
import * as React from "react";
import * as sinon from "sinon";
import { shallow } from "enzyme";
import { CategoryList, CategoryListItems } from "../categoryList";
import { expect } from "chai";
import { LoadingSpinner } from "../../../commonComponents/loadSpinner";
import { Link } from "react-router-dom";

sinon.stub(CategoryList.prototype, "updateCategories");

describe("categoryList", () => {
    it("Should render correctly", () => {
        const wrapper = shallow(<CategoryList />);
        wrapper.instance().setState({ categories: [] });
        wrapper.update();
        expect(wrapper.find(LoadingSpinner)).to.have.lengthOf(1);

        wrapper.instance().setState({ categories: ["category"] });
        wrapper.update();
        expect(wrapper.find(LoadingSpinner)).to.have.lengthOf(0);
        expect(wrapper.find(CategoryListItems)).to.have.lengthOf(1);
    });

    it("Should have links", () => {
        const wrapper = shallow(<CategoryListItems categories={["foo", "bar"]} />);
        expect(wrapper.find(Link)).to.have.lengthOf(2);
    });
});
