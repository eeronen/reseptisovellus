import * as React from "react";
import { isFavorite, toggleFavorite } from "../../utils/favoriteUtils";
import { showEmbeddedRecipe } from "./embeddedRecipe";

export class FavoriteControl extends React.Component<
    { recipeName: string },
    { isFavorite: boolean }
> {
    constructor(props) {
        super(props);
        this.state = {
            isFavorite: isFavorite(this.props.recipeName),
        };
        this.onFavoriteClicked = this.onFavoriteClicked.bind(this);
    }

    onFavoriteClicked() {
        //showEmbeddedRecipe("Mac & cheese");
        toggleFavorite(this.props.recipeName);
        this.setState({
            isFavorite: isFavorite(this.props.recipeName),
        });
    }

    render() {
        return (
            <div
                className={`recipe-details__header__favorite${
                    this.state.isFavorite ? " favorite" : ""
                }`}
                onClick={this.onFavoriteClicked}
            >
                {this.state.isFavorite ? "★" : "☆"}
            </div>
        );
    }
}
