import * as React from "react";
import { HashRouter, Route, Link } from "react-router-dom";
import { Menu } from "./components/menu/menu";
import { ConnectedCategoryList } from "./components/listViews/categoryList";
import { ConnectedRecipeList } from "./components/listViews/recipeList";
import { ConnectedRecipeEditing } from "./components/recipeEditing/recipeEditing";
import { ConnectedManageRecipes } from "./components/listViews/manageRecipesView";
import { ConnectedPrivateRoute } from "./utils/PrivateRoute";
import { LandingPage } from "./components/landingPage/landingPage";
import { showErrorDialog } from "./commonComponents/modalDialog";
import { Provider } from "react-redux";
import { store } from "./state";
import { getRecipes } from "./services/recipeservice";
import { setAllRecipes } from "./state/actions";
import { ConnectedRecipeView } from "./components/recipeView/RecipeView";
import { ConnectedManageIngredients } from "./components/AdminTools/ManageIngredients";
import { initializeColorTheme } from "./utils/colorThemeUtils";

initializeColorTheme();

export class App extends React.Component {
    constructor(props) {
        super(props);
        window.onerror = msg => {
            console.error(msg);
            showErrorDialog({ header: "Tuntematon virhe", message: msg });
        };
        getRecipes().then(recipes => {
            store.dispatch(setAllRecipes(recipes));
        });
    }

    render() {
        return (
            <HashRouter hashType="slash">
                <div className="main-content">
                    <Provider store={store}>
                        <Menu />
                        <div className="content-container">
                            <Route exact path="/" component={LandingPage} />
                            <Route exact path="/reseptit" component={ConnectedCategoryList} />
                            <Route path="/reseptit/:category" component={recipeListComponent} />
                            <Route path="/resepti/:recipeName" component={recipeViewComponent} />
                            <Route
                                path="/reseptin-muokkaus/:recipeName"
                                component={recipeEditingComponent}
                            />
                            <Route path="/ainekset" component={ConnectedManageIngredients} />
                            <ConnectedPrivateRoute
                                path="/hallitse"
                                component={ConnectedManageRecipes}
                            />
                        </div>
                    </Provider>
                </div>
            </HashRouter>
        );
    }
}

const recipeListComponent = ({ match }) => {
    return <ConnectedRecipeList category={match.params.category} />;
};

const recipeViewComponent = ({ match }) => {
    return <ConnectedRecipeView recipeName={match.params.recipeName} />;
};

const recipeEditingComponent = ({ match }) => {
    return <ConnectedRecipeEditing recipeName={match.params.recipeName} />;
};
