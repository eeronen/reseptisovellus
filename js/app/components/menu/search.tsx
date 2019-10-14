import * as React from "react";
import { Link } from "react-router-dom";

// @ts-ignore
import * as SearchIcon from "../../../assets/icon-search.svg";
import { connect } from "react-redux";
import { selectors, store, actions } from "../../state";

interface StateProps {
    isRecipesLoaded: boolean;
    recipeNames: string[];
    searchValue: string;
}

interface OwnProps {
    isExpanded: boolean;
    toggleExpanded: () => void;
}

interface DispachProps {
    setSearchValue: (value: string) => void;
}

type SearchProps = StateProps & OwnProps;

const mapStateToProps = (state, ownProps: OwnProps): SearchProps => {
    const isRecipesLoaded = selectors.isRecipesLoaded(state);
    const recipeNames = selectors.getAllRecipeNames(state);
    const searchValue = selectors.getSearchValue(state);
    return {
        isRecipesLoaded,
        recipeNames,
        searchValue,
        ...ownProps,
    };
};

const mapDispatchToProps = (): DispachProps => ({
    setSearchValue: value => {
        store.dispatch(actions.setSearchValue(value));
    },
});

export class Search extends React.Component<SearchProps & StateProps & DispachProps, {}> {
    private searchInput;

    componentDidUpdate() {
        if (this.props.isExpanded) {
            this.searchInput.focus();
        }
    }

    render() {
        if (this.props.isExpanded) {
            return (
                <div className="search">
                    <input
                        className="search__input"
                        value={this.props.searchValue}
                        onChange={event => this.props.setSearchValue(event.target.value)}
                        placeholder="Hae reseptejä..."
                        ref={input => (this.searchInput = input)}
                    />
                </div>
            );
        } else {
            return (
                <div className="search">
                    <img
                        className="search__icon"
                        src={SearchIcon}
                        onClick={this.props.toggleExpanded}
                    />
                </div>
            );
        }
    }
}

export const ConnectedSearch = connect(
    mapStateToProps,
    mapDispatchToProps
)(Search);
