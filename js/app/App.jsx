import React from 'react';
import { HashRouter, Route, Link } from "react-router-dom";
import { Menu } from './menu';
import { CategoryList } from "./categoryList";
import { RecipeList } from "./recipeList";
import { RecipeView } from "./recipeView";

export class App extends React.Component {
    render() {
        return (<div className="main-content">
            <Menu />
            <HashRouter hashType="slash">
                <div>
                    <Route exact path="/" component={CategoryList} />
                    <Route path="/reseptit/:category" component={recipeListComponent} />
                    <Route path="/resepti/:recipeName" component={recipeViewComponent} />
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