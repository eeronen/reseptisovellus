import * as React from "react";
import { Link } from "react-router-dom";
import { selectors } from "../../state";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { connect } from "react-redux";

interface OwnProps {}

interface StateProps {
    recipes: string[];
    isLoaded: boolean;
}

interface DispatchProps {}

type RecipeListProps = OwnProps & StateProps & DispatchProps;

function mapStateToProps(state): StateProps {
    const recipes = selectors.getAllRecipeNames(state);
    const isLoaded = selectors.isRecipesLoaded(state);
    return {
        recipes,
        isLoaded,
    };
}

export const ManageRecipes: React.SFC<RecipeListProps> = props => {
    if (!props.isLoaded) {
        return <LoadingSpinner />;
    } else {
        return (
            <ul className="recipe-list">
                <ManageRecipesListItems recipes={props.recipes} />
            </ul>
        );
    }
};

export const ConnectedManageRecipes = connect(
    mapStateToProps,
    undefined
)(ManageRecipes);

export function ManageRecipesListItems(props: { recipes: string[] }): any {
    return props.recipes.map((name, i) => (
        <li className="recipelist-item" key={i}>
            <Link to={"/reseptin-muokkaus/" + name} className="recipelist-item__link">
                {name}
            </Link>
        </li>
    ));
}
