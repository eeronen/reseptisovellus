import React from 'react';

export class Menu extends React.Component {
    render() {
        return (
            <nav className="navigation-bar">
                <a>Etusivu</a>
                <a>Kaikki reseptit</a>
                <a>Uusi resepti</a>
                <a>Hallitse reseptejä</a>
            </nav>
        )
    }
}