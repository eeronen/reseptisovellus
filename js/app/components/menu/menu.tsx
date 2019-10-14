import * as React from "react";
import { bindAll } from "../../utils";
import { ConnectedSearch } from "./search";
import { NavigationLinks, NavigationIcon } from "./navigationLinks";
import { ConnectedTabs } from "./tabs";
import { ConnectedSearchResults } from "./searchResults";
import { store, actions } from "../../state";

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
            store.dispatch(actions.setSearchValue(""));
            this.removeOutsideEventListener();
        } else {
            this.setState({ searchExpanded: true });
            this.addOutsideEventListener();
        }
    }

    toggleNavigationLinkExpanded() {
        this.setState({ searchExpanded: false });
        store.dispatch(actions.setSearchValue(""));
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
        if (!e.target.closest(".menu-wrapper")) {
            store.dispatch(actions.setSearchValue(""));

            this.setState({
                searchExpanded: false,
                navigationExpanded: false,
            });
        }
    }

    render() {
        return (
            <div className="menu-wrapper">
                <nav className="navigation-bar">
                    <NavigationIcon
                        isExpanded={this.state.navigationExpanded}
                        toggleExpanded={this.toggleNavigationLinkExpanded}
                    />
                    <ConnectedTabs />
                    <ConnectedSearch
                        isExpanded={this.state.searchExpanded}
                        toggleExpanded={this.toggleSearchExpanded}
                    />
                </nav>
                <NavigationLinks
                    isExpanded={this.state.navigationExpanded}
                    toggleExpanded={this.toggleNavigationLinkExpanded}
                />
                <ConnectedSearchResults toggleExpanded={this.toggleSearchExpanded} />
            </div>
        );
    }
}
