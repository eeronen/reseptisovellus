import * as React from "react";
import { ConnectedSearch } from "./search";
import { NavigationLinks, NavigationIcon } from "./navigationLinks";
import { ConnectedTabs } from "./tabs";
import { ConnectedSearchResults } from "./searchResults";
import { store, actions } from "../../state";

export const Menu: React.FC<{}> = () => {
    const [isSearchExpanded, setSearchExpanded] = React.useState(false);
    const [isNavigationExpanded, setNavigationExpanded] = React.useState(false);

    const handleOutsideClick = (e: MouseEvent) => {
        if (!(e.target as HTMLElement).closest(".menu-wrapper")) {
            store.dispatch(actions.setSearchValue(""));
            setSearchExpanded(false);
            setNavigationExpanded(false);
        }
    };

    const addOutsideEventListener = () => {
        document.addEventListener("mousedown", handleOutsideClick);
    };

    const removeOutsideEventListener = () => {
        document.removeEventListener("mousedown", handleOutsideClick);
    };

    const toggleSearchExpanded = () => {
        if (isSearchExpanded) {
            // TODO: connect the component
            store.dispatch(actions.setSearchValue(""));
            removeOutsideEventListener();
        } else {
            addOutsideEventListener();
        }
        setNavigationExpanded(false);
        setSearchExpanded(!isSearchExpanded);
    };

    const toggleNavigationLinkExpanded = () => {
        if (isNavigationExpanded) {
            removeOutsideEventListener();
        } else {
            addOutsideEventListener();
        }
        store.dispatch(actions.setSearchValue(""));
        setSearchExpanded(false);
        setNavigationExpanded(!isNavigationExpanded);
    };

    return (
        <div className="menu-wrapper">
            <nav className="navigation-bar">
                <NavigationIcon
                    isExpanded={isNavigationExpanded}
                    toggleExpanded={toggleNavigationLinkExpanded}
                />
                <ConnectedTabs />
                <ConnectedSearch
                    isExpanded={isSearchExpanded}
                    toggleExpanded={toggleSearchExpanded}
                />
            </nav>
            <NavigationLinks
                isExpanded={isNavigationExpanded}
                toggleExpanded={toggleNavigationLinkExpanded}
            />
            <ConnectedSearchResults toggleExpanded={toggleSearchExpanded} />
        </div>
    );
};
