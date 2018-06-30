import React from "react";
import _ from "underscore";
import $ from "jquery";
import { Search } from "../search/search";

//@ts-ignore
import MenuIcon from "../../../assets/icon-menu.svg";
//@ts-ignore
import * as Logo from "../../../assets/icon-main.svg";
//@ts-ignore
import * as RecipesIcon from "../../../assets/icon-cutlery.svg";
//@ts-ignore
import * as AddRecipeIcon from "../../../assets/icon-plus.svg";
//@ts-ignore
import * as EditRecipesIcon from "../../../assets/icon-edit.svg";

export class Menu extends React.Component<{}, { isExpanded: boolean }> {
    constructor(props) {
        super(props);

        this.state = {
            isExpanded: false,
        };

        _.bindAll(this, "expandMenu", "collapseMenu", "handleOutsideClick");
    }

    handleOutsideClick(e) {
        if (!e.target.closest(".navigation-bar")) {
            this.collapseMenu();
        }
    }

    expandMenu() {
        this.setState({
            isExpanded: true,
        });
        document.addEventListener("mousedown", this.handleOutsideClick);
    }

    collapseMenu() {
        this.setState({
            isExpanded: false,
        });
        document.removeEventListener("mousedown", this.handleOutsideClick);
    }

    render() {
        return (
            <nav className="navigation-bar">
                <Search />
                <img
                    className="navigation-bar__menu-icon"
                    src={MenuIcon}
                    onClick={this.state.isExpanded ? this.collapseMenu : this.expandMenu}
                />
                <div
                    className={`navigation-bar__link-container ${
                        this.state.isExpanded ? "expanded" : "collapsed"
                    }`}
                >
                    <a className="navigation-bar__link" onClick={this.collapseMenu} href="#/">
                        <img className="navigation-bar__icon" src={Logo} />
                        Etusivu
                    </a>
                    <a
                        className="navigation-bar__link"
                        onClick={this.collapseMenu}
                        href="#/reseptit"
                    >
                        <img className="navigation-bar__icon" src={RecipesIcon} />
                        Reseptit
                    </a>
                    <a
                        className="navigation-bar__link"
                        onClick={this.collapseMenu}
                        href="#/reseptin-muokkaus/uusi"
                    >
                        <img className="navigation-bar__icon" src={AddRecipeIcon} />
                        Uusi resepti
                    </a>
                    <a
                        className="navigation-bar__link"
                        onClick={this.collapseMenu}
                        href="#/hallitse"
                    >
                        <img className="navigation-bar__icon" src={EditRecipesIcon} />
                        Hallitse reseptejä
                    </a>
                </div>
            </nav>
        );
    }
}
