import * as React from "react";
import { Link } from "react-router-dom";
import { getFavorites } from "../../utils/favoriteUtils";
import { getHistory } from "../../utils/historyUtils";
//@ts-ignore
import * as Logo from "../../../assets/icon-main.svg";
import { VersionInfo } from "./versionInfo";

interface LandingPageProps {}
interface LandingPageState {
    favorites: string[];
    history: string[];
}

export class LandingPage extends React.Component<LandingPageProps, LandingPageState> {
    constructor(props) {
        super(props);
        this.state = {
            favorites: getFavorites(),
            history: getHistory(),
        };
    }

    render() {
        return (
            <div className="landing-page__container">
                <LandingPageTitle />
                <VersionInfo />
                <FavoriteList favorites={this.state.favorites} />
                <HistoryList history={this.state.history} />
            </div>
        );
    }
}

export const LandingPageTitle: React.SFC<{}> = () => (
    <a className="landing-page__title__container" href="#/reseptit">
        <img className="landing-page__title__logo" src={Logo} />
        <div className="landing-page__title__title">Reseptivihko</div>
    </a>
);

export const FavoriteList: React.SFC<{ favorites: string[] }> = props => (
    <div className="landing-page__favorites__container">
        <ul className="landing-page__favorites__list">
            <div className="landing-page__favorites__list__title">Omat suosikit</div>
            {props.favorites.length === 0 && (
                <div className="landing-page__favorites__list--no-favorites">Ei suosikkeja</div>
            )}
            {props.favorites.map(recipe => (
                <li key={recipe} className="landing-page__favorites__list__item">
                    <Link
                        className="landing-page__favorites__list__item__link"
                        to={"/resepti/" + recipe}
                    >
                        {recipe}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);

export const HistoryList: React.SFC<{ history: string[] }> = props => (
    <div className="landing-page__history__container">
        <ul className="landing-page__history__list">
            <div className="landing-page__history__list__title">Viimeksi katsotut</div>
            {props.history.length === 0 && (
                <div className="landing-page__history__list--no-history">
                    Ei viimeksi katsottuja reseptejä
                </div>
            )}
            {props.history.map(recipe => (
                <li key={recipe} className="landing-page__history__list__item">
                    <Link
                        className="landing-page__history__list__item__link"
                        to={"/resepti/" + recipe}
                    >
                        {recipe}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
);
