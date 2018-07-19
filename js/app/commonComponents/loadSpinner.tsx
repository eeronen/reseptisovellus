import * as React from "react";
import * as $ from "jquery";
//@ts-ignore
import PotIcon from "../../assets/icon-pot.inline.svg";
import { TimelineMax, Linear } from "gsap";

export class LoadingSpinner extends React.Component<{}, {}> {
    render() {
        return <div className="loading-spinner" />;
    }
}

export class LoadingPot extends React.Component<{}, {}> {
    render() {
        return (
            <div className="loading-pot">
                <PotIcon />
            </div>
        );
    }

    componentDidMount() {
        const middleSteam = $("#middle-steam");
        const steams1 = [$("#middle-steam")];
        const steams2 = [$("#left-steam")];
        const steams3 = [$("#right-steam")];

        const steamTimeline1 = new TimelineMax({ repeat: -1, yoyo: true });
        const steamTimeline2 = new TimelineMax({ repeat: -1, yoyo: true });
        const steamTimeline3 = new TimelineMax({ repeat: -1, yoyo: true });
        steamTimeline1.staggerTo(
            steams1,
            5,
            {
                y: -8.5,
                ease: Linear.easeNone,
            },
            1
        );
        steamTimeline2.staggerTo(
            steams2,
            4,
            {
                y: -8.5,
                ease: Linear.easeNone,
            },
            1
        );
        steamTimeline3.staggerTo(
            steams3,
            3.5,
            {
                y: -8.5,
                ease: Linear.easeNone,
            },
            1
        );
    }
}
