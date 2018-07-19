import * as React from "react";
import {
    isLatestVersionSeen,
    markLatestVersionAsSeen,
    getNewFeaturesSince,
    getLastSeenVersion,
} from "../../utils/versionUtils";

export class VersionInfo extends React.Component<{}, { isLatestSeen: boolean }> {
    constructor(props) {
        super(props);
        this.state = {
            isLatestSeen: isLatestVersionSeen(),
        };
        this.versionInfoSeen = this.versionInfoSeen.bind(this);
    }

    versionInfoSeen() {
        markLatestVersionAsSeen();
        this.setState({ isLatestSeen: true });
    }

    render() {
        if (!this.state.isLatestSeen) {
            return (
                <div className="landing-page__version-info">
                    <VersionInfoHeader />
                    <VersionInfoBody />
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

function VersionInfoHeader() {
    return (
        <div className="landing-page__version-info__header">Reseptisovellusta on päivitetty</div>
    );
}

function VersionInfoBody() {
    const features = getNewFeaturesSince(getLastSeenVersion());
    return (
        <div className="landing-page__version-info__body">
            <div className="landing-page__version-info__body__text">Uutta tässä versiossa:</div>
            <ul className="landing-page__version-info__body__feature-list">
                {features.map((feature, index) => (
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
