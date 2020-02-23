import * as React from "react";
import {
    isLatestVersionSeen,
    markLatestVersionAsSeen,
    getNewFeaturesSince,
    getLastSeenVersion,
} from "../../utils/versionUtils";

export const VersionInfo: React.FC<{}> = () => {
    const [isLatestSeen, setLatestSeen] = React.useState(isLatestVersionSeen());

    if (!isLatestSeen) {
        return (
            <div className="landing-page__version-info">
                <VersionInfoHeader />
                <VersionInfoBody />
                <button
                    className="landing-page__version-info__ok-button"
                    onClick={() => {
                        markLatestVersionAsSeen();
                        setLatestSeen(true);
                    }}
                >
                    Asia selvä!
                </button>
            </div>
        );
    } else {
        return null;
    }
};

const VersionInfoHeader: React.FC<{}> = () => (
    <div className="landing-page__version-info__header">Reseptisovellusta on päivitetty</div>
);

const VersionInfoBody: React.FC<{}> = () => {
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
};
