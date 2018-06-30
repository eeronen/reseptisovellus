import React from "react";
import { Link } from "react-router-dom";
import { bindAll } from "underscore";
import { getRecipeNames, getRecipes } from "../../services/recipeservice";

interface SearchState {
    inputValue: string;
    allRecipes: string[];
    results: string[];
}

export class Search extends React.Component<{}, SearchState> {
    constructor(props) {
        super(props);
        this.state = {
            inputValue: "",
            allRecipes: [],
            results: [],
        };
        bindAll(this, "onSearchInputChange", "updateResults");
        this.onSearchInputChange = this.onSearchInputChange.bind(this);
        getRecipeNames().then(recipes => {
            this.setState({ allRecipes: recipes });
        });
    }

    onSearchInputChange(newValue: any) {
        this.setState({ inputValue: newValue, results: this.updateResults(newValue) });
    }

    updateResults(query: string) {
        return query === ""
            ? []
            : this.state.allRecipes.filter(recipe => {
                  return recipe.toLowerCase().includes(query.toLowerCase());
              });
    }

    render() {
        return (
            <div className="search">
                <input
                    className="search__input"
                    value={this.state.inputValue}
                    onChange={event => this.onSearchInputChange(event.target.value)}
                    placeholder="Hae reseptejä..."
                />
                {this.state.results.length !== 0 && (
                    <ul className="search__results-list">
                        {this.state.results.map(result => (
                            <li className="search__result-item" key={result}>
                                <Link
                                    to={`/resepti/${result}`}
                                    onClick={() => this.onSearchInputChange("")}
                                >
                                    {result}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    }
}

function SearchResult(props: { result: string }) {
    return (
        <li className="search__result-item">
            <Link to={`/resepti/${props.result}`}>{props.result}</Link>
        </li>
    );
}
