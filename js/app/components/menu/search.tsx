import * as React from "react";
import { Link } from "react-router-dom";
import { bindAll } from "../../utils";
import { getRecipeNames } from "../../services/recipeservice";

// @ts-ignore
import * as SearchIcon from "../../../assets/icon-search.svg";
import { connect } from "react-redux";
import { selectors } from "../../state";

interface StateProps {
    isRecipesLoaded: boolean;
    recipeNames: string[];
}

interface OwnProps {
    isExpanded: boolean;
    toggleExpanded: () => void;
}

type SearchProps = StateProps & OwnProps;

interface SearchState {
    inputValue: string;
    results: string[];
}

const mapStateToProps = (state, ownProps: OwnProps): SearchProps => {
    const isRecipesLoaded = selectors.isRecipesLoaded(state);
    const recipeNames = selectors.getAllRecipeNames(state);
    return {
        isRecipesLoaded,
        recipeNames,
        ...ownProps,
    };
};

export class Search extends React.Component<SearchProps & StateProps, SearchState> {
    private searchInput;
    constructor(props) {
        super(props);
        this.state = {
            inputValue: "",
            results: [],
        };
        bindAll(this, "onSearchInputChange", "updateResults", "onLinkClicked");
    }

    onSearchInputChange(newValue: any) {
        this.setState({ inputValue: newValue, results: this.updateResults(newValue) });
    }

    updateResults(query: string) {
        return query === ""
            ? []
            : this.props.recipeNames.filter(recipe => {
                  return recipe.toLowerCase().includes(query.toLowerCase());
              });
    }

    componentWillReceiveProps(props) {
        this.onSearchInputChange("");
    }

    componentDidUpdate() {
        if (this.props.isExpanded) {
            this.searchInput.focus();
        }
    }

    onLinkClicked() {
        this.props.toggleExpanded();
    }

    render() {
        if (this.props.isExpanded) {
            return (
                <div className="search">
                    <input
                        className="search__input"
                        value={this.state.inputValue}
                        onChange={event => this.onSearchInputChange(event.target.value)}
                        placeholder="Hae reseptejä..."
                        ref={input => (this.searchInput = input)}
                    />
                    {this.state.results.length !== 0 && (
                        <SearchResultList
                            results={this.state.results}
                            onClickedFunction={this.onLinkClicked}
                        />
                    )}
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
    undefined
)(Search);

function SearchResultList(props: { results: string[]; onClickedFunction: () => void }) {
    return (
        <ul className="search__results-list">
            {props.results.map(result => (
                <li className="search__result-item" key={result}>
                    <Link to={`/resepti/${result}`} onClick={props.onClickedFunction}>
                        {result}
                    </Link>
                </li>
            ))}
        </ul>
    );
}
