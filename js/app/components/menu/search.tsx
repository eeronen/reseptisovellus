import * as React from "react";

// @ts-ignore
import * as SearchIcon from "../../../assets/icon-search.svg";
import { connect } from "react-redux";
import { selectors, store, actions, StoreState } from "../../state";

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

const mapStateToProps = (state: StoreState, ownProps: OwnProps): SearchProps => {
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

export const Search: React.FC<SearchProps & StateProps & DispachProps> = props => {
    const searchInput = React.createRef<HTMLInputElement>();

    React.useEffect(() => {
        if (props.isExpanded) {
            searchInput.current.focus();
        }
    }, [props.isExpanded]);

    if (props.isExpanded) {
        return (
            <div className="search">
                <input
                    className="search__input"
                    value={props.searchValue}
                    onChange={event => props.setSearchValue(event.target.value)}
                    placeholder="Hae reseptejä..."
                    ref={searchInput}
                />
            </div>
        );
    } else {
        return (
            <div className="search">
                <img className="search__icon" src={SearchIcon} onClick={props.toggleExpanded} />
            </div>
        );
    }
};

export const ConnectedSearch = connect(
    mapStateToProps,
    mapDispatchToProps
)(Search);
