import React from 'react';
import { HashRouter, Route, Link } from "react-router-dom";
import { Menu } from './menu';
import { CategoryList } from "./categoryList";
import { RecipeList } from "./recipeList";

export class App extends React.Component {
    render() {
        return (<div className="main-content">
            <Menu />
            <HashRouter hashType="slash">
                <div>
                    <Route exact path="/" component={CategoryList} />
                    <Route path="/reseptit/:category" component={recipeListComponent} />
                </div>
            </HashRouter>
        </div>
        )
    }
}

const recipeListComponent = ({match}) => {
    return <RecipeList category={match.params.category} />
}