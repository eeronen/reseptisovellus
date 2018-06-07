import $ from "jquery";
import React from "react";
import _ from "underscore";
// @ts-ignore
import ArrowIcon from "../../../assets/icon-menu-arrow.svg";
import { CategorizedFilters, Filter } from "./filteringInterfaces";

interface Props {
    filters: CategorizedFilters;
    checkRecipe: () => any;
    resetFilters: any;
}

interface State {
    isHidden: boolean;
}

export class FilterMenu extends React.Component<Props, State> {
    constructor(props) {
        super(props);
        _.bindAll(this, "toggleFilterMenu");
        this.state = {
            isHidden: true,
        };
    }

    public render() {
        return (
            <div className="filter-content">
                <div className="filter-menu__expand" onClick={this.toggleFilterMenu}>
                    {this.state.isHidden ? "Näytä" : "Piilota"} suodattimet
                </div>
                <div className={this.state.isHidden ? "filter-menu hidden" : "filter-menu"}>
                    <div className="filters">
                        <CategoryList
                            filters={this.props.filters}
                            checkFunction={this.props.checkRecipe}
                        />
                    </div>
                    <div className="filter-menu__buttons">
                        <div
                            className="filter-menu__buttons__empty"
                            onClick={this.props.resetFilters}
                        >
                            Tyhjennä suodattimet
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    private toggleFilterMenu() {
        this.setState({
            isHidden: !this.state.isHidden,
        });
    }
}

function CategoryList(props: { filters: CategorizedFilters; checkFunction: Function }) {
    return (
        <div className="filter-list__container">
            {_.keys(props.filters).map(category => (
                <ul className="filter-list collapsed" key={category}>
                    <CategoryTitle category={category} />
                    <IngredientList
                        ingredients={props.filters[category]}
                        checkFunction={props.checkFunction}
                        category={category}
                    />
                </ul>
            ))}
        </div>
    );
}

function CategoryTitle(props: { category: string }) {
    return (
        <div
            className="filter-list__title"
            onClick={e => {
                return $(e.target)
                    .closest(".filter-list")
                    .toggleClass("collapsed");
            }}
        >
            <img className="filter-list__title__icon" src={ArrowIcon} />
            {props.category}
        </div>
    );
}

function IngredientList(props: { ingredients: any; checkFunction: () => any; category: string }) {
    return props.ingredients.map((ingredient, index) => (
        <li
            className={"filter-item" + (ingredient.isChecked ? " checked" : "")}
            key={ingredient.name}
            onClick={() => props.checkFunction(props.category, index)}
        >
            {ingredient.name}
        </li>
    ));
}
