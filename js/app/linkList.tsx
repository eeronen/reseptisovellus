import React from 'react';

export class LinkList extends React.Component{
    private listItems: Array<string>;
    render() {
        return this.listItems.map(item => {
            <li className="foobar">item</li>
        });
    }
}