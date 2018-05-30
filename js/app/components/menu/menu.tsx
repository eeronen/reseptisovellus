import React from "react";
import _ from "underscore";
//@ts-ignore
import MenuIcon from "../../../assets/icon-menu.svg";

export class Menu extends React.Component<{}, { isExpanded: boolean }> {
    constructor(props) {
        super(props);

        this.state = {
            isExpanded: false,
        };

        _.bindAll(this, "expandMenu", "collapseMenu");
    }

    expandMenu() {
        this.setState({
            isExpanded: true,
        });
    }

    collapseMenu() {
        this.setState({
            isExpanded: false,
        });
    }

    render() {
        if (this.state.isExpanded) {
            return (
                <nav className="navigation-bar">
                    <img
                        className="navigation-bar__menu-icon"
                        src={MenuIcon}
                        onClick={this.collapseMenu}
                    />
                    <div className="navigation-bar__link-container">
                        <a onClick={this.collapseMenu} href="#/">
                            Etusivu
                        </a>
                        <a onClick={this.collapseMenu} href="#/reseptit">
                            Reseptit
                        </a>
                        <a onClick={this.collapseMenu} href="#/reseptin-muokkaus/uusi">
                            Uusi resepti
                        </a>
                        <a onClick={this.collapseMenu} href="#/hallitse">
                            Hallitse reseptejä
                        </a>
                    </div>
                </nav>
            );
        } else {
            return (
                <nav className="navigation-bar">
                    <img
                        className="navigation-bar__menu-icon"
                        src={MenuIcon}
                        onClick={this.expandMenu}
                    />
                </nav>
            );
        }
    }
}
