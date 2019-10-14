import * as React from "react";

import { selectors, actions } from "../../state";
import { connect } from "react-redux";
import { FavoriteControl } from "./favoriteControl";
//@ts-ignore
import * as Bookmark from "../../../assets/icon-bookmark.svg";
//@ts-ignore
import * as UncheckedBookmark from "../../../assets/icon-bookmark-unchecked.svg";

interface OwnProps {
    recipeName: string;
}

interface StateProps {
    isTabbed: boolean;
}

interface DispatchProps {
    addTab: () => void;
    removeTab: () => void;
}

type RecipeViewHeaderProps = OwnProps & StateProps & DispatchProps;

const mapStateToProps = (state, ownProps: OwnProps): StateProps => {
    const tabs = selectors.getTabs(state);
    return {
        isTabbed: tabs.includes(ownProps.recipeName),
    };
};

const mapDispatchToProps = (dispatch, ownProps: OwnProps): DispatchProps => {
    const recipeName = ownProps.recipeName;
    return {
        addTab: () => {
            dispatch(actions.addTab(recipeName));
        },
        removeTab: () => {
            dispatch(actions.removeTab(recipeName));
        },
    };
};

const RecipeViewHeader: React.FC<RecipeViewHeaderProps> = props => (
    <div className="recipe-details__header">
        {props.recipeName}
        <FavoriteControl recipeName={props.recipeName} />
        <div className="recipe-details__header__tab-control">
            <img
                className="search__icon"
                src={props.isTabbed ? Bookmark : UncheckedBookmark}
                onClick={props.isTabbed ? props.removeTab : props.addTab}
            />
        </div>
    </div>
);

export const ConnectedRecipeViewHeader = connect(
    mapStateToProps,
    mapDispatchToProps
)(RecipeViewHeader);
