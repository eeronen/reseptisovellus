import * as React from "react";
import { isFavorite, toggleFavorite } from "../../utils/favoriteUtils";

export const FavoriteControl: React.FC<{ recipeName: string }> = props => {
    const [isFavoriteState, setFavoriteState] = React.useState(isFavorite(props.recipeName));

    return (
        <div
            className={`recipe-details__header__favorite${isFavoriteState ? " favorite" : ""}`}
            onClick={() => {
                toggleFavorite(props.recipeName);
                setFavoriteState(!isFavoriteState);
            }}
        >
            {isFavoriteState ? "★" : "☆"}
        </div>
    );
};
