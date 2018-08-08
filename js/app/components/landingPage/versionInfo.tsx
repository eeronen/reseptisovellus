import React from "react";
import {
    isLatestVersionSeen,
    getLatestVersionInfo,
    markLatestVersionAsSeen,
} from "../../utils/versionUtils";
import { Version } from "../../versions";

export class VersionInfo extends React.Component<
    {},
    { versionInfo: Version; isLatestSeen: boolean }
> {
    constructor(props) {
        super(props);
        this.state = {
            isLatestSeen: isLatestVersionSeen(),
            versionInfo: getLatestVersionInfo(),
        };
        this.versionInfoSeen = this.versionInfoSeen.bind(this);
    }

    versionInfoSeen() {
        markLatestVersionAsSeen();
        this.setState({ isLatestSeen: true });
    }

    render() {
        if (!this.state.isLatestSeen) {
            const versionInfo = getLatestVersionInfo();
            return (
                <div className="landing-page__version-info">
                    <VersionInfoHeader number={versionInfo.number} name={versionInfo.name} />
                    <VersionInfoBody features={versionInfo.features} />
                    <button
                        className="landing-page__version-info__ok-button"
                        onClick={this.versionInfoSeen}
                    >
                        Asia selvä!
                    </button>
                </div>
            );
        } else {
            return null;
        }
    }
}

function VersionInfoHeader(props: { number: string; name: string }) {
    return (
        <div className="landing-page__version-info__header">Reseptisovellusta on päivitetty</div>
    );
}

function VersionInfoBody(props: { features: string[] }) {
    return (
        <div className="landing-page__version-info__body">
            <div className="landing-page__version-info__body__text">Uutta tässä versiossa:</div>
            <ul className="landing-page__version-info__body__feature-list">
                {props.features.map((feature, index) => (
                    <li
                        key={index}
                        className="landing-page__version-info__body__feature-list__item"
                    >
                        {feature}
                    </li>
                ))}
            </ul>
        </div>
    );
}
