import * as React from "react";

//@ts-ignore
import * as MenuIcon from "../../../assets/icon-menu.svg";
//@ts-ignore
import * as Logo from "../../../assets/icon-main.svg";
//@ts-ignore
import * as RecipesIcon from "../../../assets/icon-cutlery.svg";
//@ts-ignore
import * as AddRecipeIcon from "../../../assets/icon-plus.svg";
//@ts-ignore
import * as EditRecipesIcon from "../../../assets/icon-edit.svg";

interface NavigationProps {
    isExpanded: boolean;
    toggleExpanded: () => void;
}

const NAVIGATION_LINKS = [
    {
        name: "Etusivu",
        icon: Logo,
        url: "#/",
    },
    {
        name: "Reseptit",
        icon: RecipesIcon,
        url: "#/reseptit",
    },
    {
        name: "Uusi resepti",
        icon: AddRecipeIcon,
        url: "#/reseptin-muokkaus/uusi",
    },
    {
        name: "Hallitse reseptejä",
        icon: EditRecipesIcon,
        url: "#/hallitse",
    },
];

export class NavigationLinks extends React.Component<NavigationProps, {}> {
    constructor(props) {
        super(props);
        this.state = {
            isExpanded: false,
        };
    }

    render() {
        return (
            <div>
                <img
                    className="navigation-bar__menu-icon"
                    src={MenuIcon}
                    onClick={this.props.toggleExpanded}
                />
                <div
                    className={`navigation-bar__link-container ${
                        this.props.isExpanded ? "expanded" : "collapsed"
                    }`}
                >
                    {NAVIGATION_LINKS.map(link => (
                        <a
                            className="navigation-bar__link"
                            onClick={this.props.toggleExpanded}
                            href={link.url}
                            key={link.name}
                        >
                            <img className="navigation-bar__icon" src={link.icon} />
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        );
    }
}
