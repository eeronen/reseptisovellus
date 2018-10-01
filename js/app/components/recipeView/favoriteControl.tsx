import * as React from "react";
import { isFavorite } from "../../utils/favoriteUtils";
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
    }

    onFavoriteClicked() {
        showEmbeddedRecipe("Mac & cheese");
        /*
        toggleFavorite(this.state.recipe.name);
        this.setState({
            isFavorite: isFavorite(this.state.recipe.name),
        });*/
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
