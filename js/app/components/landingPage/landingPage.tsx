import React from "react";
import * as Logo from "../../../assets/logo.png";

interface LandingPageProps {}
interface LandingPageState {}

export class LandingPage extends React.Component<LandingPageProps, LandingPageState> {
    constructor(props) {
        super(props);
    }

    render() {
        return <div className="landing-page__container">
            <LandingPageTitle />
        </div>
    }
}

function LandingPageTitle() {
    return <a className="landing-page__title__container" href="#/reseptit">
        <img className="landing-page__title__logo" src={Logo} />
        <div className="landing-page__title__title">Reseptivihko</div>       
    </a>
}
