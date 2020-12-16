import * as React from "react";

//@ts-ignore
import * as MenuIcon from "../../../assets/icon-menu.inline.svg";
//@ts-ignore
import * as Logo from "../../../assets/icon-main.inline.svg";
//@ts-ignore
import * as RecipesIcon from "../../../assets/icon-cutlery.inline.svg";
//@ts-ignore
import * as AddRecipeIcon from "../../../assets/icon-plus.inline.svg";
//@ts-ignore
import * as EditRecipesIcon from "../../../assets/icon-edit.inline.svg";
import { ColorThemePicker } from "./colorThemePicker";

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

export const NavigationIcon: React.FC<NavigationProps> = props => (
    <div className="icon navigation-bar__menu-icon" onClick={props.toggleExpanded}>
        <MenuIcon />
    </div>
);

export const NavigationLinks: React.FC<NavigationProps> = props => (
    <div
        className={`navigation-bar__link-container ${props.isExpanded ? "expanded" : "collapsed"}`}
    >
        {NAVIGATION_LINKS.map(link => (
            <a
                className="navigation-bar__link"
                onClick={props.toggleExpanded}
                href={link.url}
                key={link.name}
            >
                <div className="icon navigation-bar__icon">
                    <link.icon />
                </div>
                {link.name}
            </a>
        ))}
        <ColorThemePicker />
    </div>
);
