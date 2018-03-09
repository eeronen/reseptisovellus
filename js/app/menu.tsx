import React from 'react';

export class Menu extends React.Component {
    render() {
        return (
            <nav className="navigation-bar">
                <a href='#/'>Etusivu</a>
                <a href='#/reseptit/Kaikki'>Kaikki reseptit</a>
                <a href='#/reseptin-muokkaus/uusi'>Uusi resepti</a>
                <a href='#/hallitse'>Hallitse reseptejä</a>
            </nav>
        )
    }
}