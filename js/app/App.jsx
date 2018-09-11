import * as React from "react";
import { HashRouter, Route, Link } from "react-router-dom";
import { Menu } from "./components/menu/menu";
import { CategoryList } from "./components/listViews/categoryList";
import { RecipeList } from "./components/listViews/recipeList";
import { RecipeView } from "./components/recipeView/recipeView";
import { RecipeEditing } from "./components/recipeEditing/recipeEditing";
import { ManageRecipes } from "./components/listViews/manageRecipesView";
import { PrivateRoute } from "./utils/PrivateRoute";
import { LandingPage } from "./components/landingPage/landingPage";
import { showErrorDialog } from "./commonComponents/modalDialog";

export class App extends React.Component {
    constructor(props) {
        super(props);
        window.onerror = (msg) => {
            console.error(msg);
            showErrorDialog({header: "Tuntematon virhe", message: msg});
        }
    }

    render() {
        return (
            <HashRouter hashType="slash">
                <div className="main-content">
                    <Menu />
                    <div className="content-container">
                        <Route exact path="/" component={LandingPage} />
                        <Route exact path="/reseptit" component={CategoryList} />
                        <Route path="/reseptit/:category" component={recipeListComponent} />
                        <Route path="/resepti/:recipeName" component={recipeViewComponent} />
                        <Route
                            path="/reseptin-muokkaus/:recipeName"
                            component={recipeEditingComponent}
                        />
                        <PrivateRoute path="/hallitse" component={ManageRecipes} />
                    </div>
                </div>
            </HashRouter>
        );
    }
}

const recipeListComponent = ({ match }) => {
    return <RecipeList category={match.params.category} />;
};

const recipeViewComponent = ({ match }) => {
    return <RecipeView recipeName={match.params.recipeName} />;
};

const recipeEditingComponent = ({ match }) => {
    return <RecipeEditing recipeName={match.params.recipeName} />;
};
