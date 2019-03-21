import * as React from "react";
import { bindAll } from "../../utils";
import { Search, ConnectedSearch } from "./search";
import { NavigationLinks } from "./navigationLinks";

interface MenuState {
    searchExpanded: boolean;
    navigationExpanded: boolean;
}

export class Menu extends React.Component<{}, MenuState> {
    constructor(props) {
        super(props);
        this.state = {
            searchExpanded: false,
            navigationExpanded: false,
        };

        bindAll(this, "toggleNavigationLinkExpanded", "toggleSearchExpanded", "handleOutsideClick");
    }

    toggleSearchExpanded() {
        this.setState({ navigationExpanded: false });
        if (this.state.searchExpanded) {
            this.setState({ searchExpanded: false });
            this.removeOutsideEventListener();
        } else {
            this.setState({ searchExpanded: true });
            this.addOutsideEventListener();
        }
    }

    toggleNavigationLinkExpanded() {
        this.setState({ searchExpanded: false });
        if (this.state.navigationExpanded) {
            this.setState({ navigationExpanded: false });
            this.removeOutsideEventListener();
        } else {
            this.setState({ navigationExpanded: true });
            this.addOutsideEventListener();
        }
    }

    addOutsideEventListener() {
        document.addEventListener("mousedown", this.handleOutsideClick);
    }

    removeOutsideEventListener() {
        document.removeEventListener("mousedown", this.handleOutsideClick);
    }

    handleOutsideClick(e) {
        if (!e.target.closest(".navigation-bar")) {
            this.setState({
                searchExpanded: false,
                navigationExpanded: false,
            });
        }
    }

    render() {
        return (
            <nav className="navigation-bar">
                <ConnectedSearch
                    isExpanded={this.state.searchExpanded}
                    toggleExpanded={this.toggleSearchExpanded}
                />
                <NavigationLinks
                    isExpanded={this.state.navigationExpanded}
                    toggleExpanded={this.toggleNavigationLinkExpanded}
                />
            </nav>
        );
    }
}
