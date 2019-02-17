import * as React from "react";

export interface FilterInputState {
    inputValue: string;
}

interface FilterInputProps {
    ingredients: string[];
    filterAdded: (string) => any;
}

export class FilterInput extends React.Component<FilterInputProps, FilterInputState> {
    private filterInput;

    constructor(props) {
        super(props);
        this.state = {
            inputValue: "",
        };

        this.onInputChange = this.onInputChange.bind(this);
    }

    onInputChange(newValue: string) {
        this.setState({ inputValue: newValue });
    }

    suggestionOnClick(suggestion) {
        return () => {
            this.props.filterAdded(suggestion);
            this.setState({ inputValue: "" });
        };
    }

    render() {
        return (
            <div className="filter-input__container">
                <input
                    type="text"
                    name="Filter"
                    className="filter-input"
                    placeholder="Syötä raaka-aine"
                    value={this.state.inputValue}
                    ref={input => (this.filterInput = input)}
                    onChange={event => this.onInputChange(event.target.value)}
                />
                {this.state.inputValue.length !== 0 && (
                    <div className="filter-input__list__container">
                        <ul className="filter-input__list">
                            {this.getSuggestions().map(suggestion => (
                                <li
                                    key={suggestion}
                                    className="filter-input__suggestion-list__item"
                                    onClick={this.suggestionOnClick(suggestion)}
                                >
                                    {suggestion}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        );
    }

    getSuggestions(): string[] {
        return this.props.ingredients.filter(ingredient =>
            ingredient.toLowerCase().includes(this.state.inputValue.toLowerCase())
        );
    }
}
