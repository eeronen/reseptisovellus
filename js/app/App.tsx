import React from 'react';
import { Menu } from './menu';
import { CategoryList } from "./categoryList";

export class App extends React.Component {
    render() {
        return (<div className="main-content">
            <Menu />
            <CategoryList />
        </div>
        )
    }
}