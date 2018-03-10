import React from 'react';
import { HashRouter, Route, Link } from "react-router-dom";
import { Menu } from './menu';
import { CategoryList } from "./categoryList";
import { RecipeList } from "./recipeList";
import { RecipeView } from "./recipeView";
import { RecipeEditing } from "./recipeEditing/recipeEditing";
import { ManageRecipes } from "./manageRecipesView";
import { PrivateRoute } from "./PrivateRoute";
import { LoginPage, checkAuthenthication } from "./PrivateRoute";

export class App extends React.Component {
    constructor(props) {
        super(props);
        checkAuthenthication();
    }

    render() {
        return (<div className="main-content">
            <Menu />
            <HashRouter hashType="slash">
                <div className="content-container">
                    <Route exact path="/" component={CategoryList} />
                    <Route path="/reseptit/:category" component={recipeListComponent} />
                    <Route path="/resepti/:recipeName" component={recipeViewComponent} />
                    <Route path="/reseptin-muokkaus/:recipeName" component={recipeEditingComponent} />
                    <PrivateRoute path="/hallitse" component={ManageRecipes} />
                    <Route path="/kirjaudu" component={LoginPage} />
                </div>
            </HashRouter>
        </div>
        )
    }
}

const recipeListComponent = ({match}) => {
    return <RecipeList category={match.params.category} />
}

const recipeViewComponent = ({match}) => {
    return <RecipeView recipeName={match.params.recipeName} />
}

const recipeEditingComponent = ({match}) => {
    return <RecipeEditing recipeName={match.params.recipeName} />
}