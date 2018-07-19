import * as React from "react";
import { Link } from "react-router-dom";
import { getFavorites } from "../../utils/favoriteUtils";
import { getHistory } from "../../utils/historyUtils";
//@ts-ignore
import * as Logo from "../../../assets/icon-main.svg";
import { VersionInfo } from "./versionInfo";

interface LandingPageProps {}
interface LandingPageState {}

export class LandingPage extends React.Component<LandingPageProps, LandingPageState> {
    constructor(props) {
        super(props);
    }

    render() {
        return (
            <div className="landing-page__container">
                <LandingPageTitle />
                <VersionInfo />
                <FavoriteList />
                <HistoryList />
            </div>
        );
    }
}

function LandingPageTitle() {
    return (
        <a className="landing-page__title__container" href="#/reseptit">
            <img className="landing-page__title__logo" src={Logo} />
            <div className="landing-page__title__title">Reseptivihko</div>
        </a>
    );
}

function FavoriteList() {
    const favorites = getFavorites();
    return (
        <div className="landing-page__favorites__container">
            <ul className="landing-page__favorites__list">
                <div className="landing-page__favorites__list__title">Omat suosikit</div>
                {favorites.length === 0 && (
                    <div className="landing-page__favorites__list--no-favorites">Ei suosikkeja</div>
                )}
                {favorites.map(recipe => (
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
}

function HistoryList() {
    const historyItems = getHistory();
    return (
        <div className="landing-page__history__container">
            <ul className="landing-page__history__list">
                <div className="landing-page__history__list__title">Viimeksi katsotut</div>
                {historyItems.length === 0 && (
                    <div className="landing-page__history__list--no-history">
                        Ei viimeksi katsottuja reseptejä
                    </div>
                )}
                {historyItems.map(recipe => (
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
}
