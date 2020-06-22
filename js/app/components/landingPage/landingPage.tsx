import * as React from "react";
import { Link } from "react-router-dom";
import { getFavorites } from "../../utils/favoriteUtils";
import { getHistory } from "../../utils/historyUtils";
//@ts-ignore
import * as Logo from "../../../assets/icon-main.svg";
import { VersionInfo } from "./versionInfo";

export const LandingPage: React.FC<{}> = () => {
    return (
        <div className="landing-page__container">
            <LandingPageTitle />
            <VersionInfo />
            <FavoriteList favorites={getFavorites()} />
            <HistoryList history={getHistory()} />
            <UseNewAPISwitcher />
        </div>
    );
};

export const UseNewAPISwitcher: React.FC<{}> = () => (
    <div className="use-new-api">
        <label className="use-new-api__container">
            <input
                type="checkbox"
                className="use-new-api__input"
                checked={localStorage.getItem("useNewAPI") === "true"}
                onChange={event => {
                    event.target.checked = !event.target.checked;
                    const useNewAPI = localStorage.getItem("useNewAPI");
                    if (useNewAPI !== null) {
                        localStorage.setItem("useNewAPI", useNewAPI === "true" ? "false" : "true");
                    } else {
                        localStorage.setItem("useNewAPI", "true");
                    }
                    window.location.reload();
                }}
            />
            <span className="use-new-api__slider" />
        </label>
        Käytä uutta reseptiserveriä
    </div>
);

export const LandingPageTitle: React.FC<{}> = () => (
    <a className="landing-page__title__container" href="#/reseptit">
        <img className="landing-page__title__logo" src={Logo} />
        <div className="landing-page__title__title">Reseptivihko</div>
    </a>
);

export const FavoriteList: React.FC<{ favorites: string[] }> = props => (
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

export const HistoryList: React.FC<{ history: string[] }> = props => (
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
