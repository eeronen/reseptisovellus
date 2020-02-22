import * as React from "react";

export const Calculator: React.FC<any> = props => {
    const [inputs, setInputs] = React.useState({});

    return (
        <div className="calculator__container">
            <HydrationCalculator />
        </div>
    );
};

const enum VariableType {
    "HYDRATION",
    "WATER",
    "FLOUR",
}

export const HydrationCalculator: React.FC<any> = props => {
    const [water, setWater] = React.useState(0);
    const [flour, setFlour] = React.useState(0);
    const [hydration, setHydration] = React.useState(0);
    const [locked, setLocked] = React.useState(VariableType.HYDRATION);

    return (
        <div className="calculator__hydration__wrapper">
            <div onClick={event => setLocked(VariableType.WATER)}>Laske vesi</div>
            <input
                className="calculator__hydration__input calculator__hydration__input--water"
                value={locked === VariableType.WATER ? (hydration / 100) * flour : water}
                onChange={event => setWater(Number(event.target.value))}
                disabled={locked === VariableType.WATER}
            />
            <div onClick={event => setLocked(VariableType.FLOUR)}>Laske jauhot</div>
            <input
                className="calculator__hydration__input calculator__hydration__input--flour"
                value={locked === VariableType.FLOUR ? (100 * water) / hydration : flour}
                onChange={event => setFlour(Number(event.target.value))}
                disabled={locked === VariableType.FLOUR}
            />
            <div onClick={event => setLocked(VariableType.HYDRATION)}>Laske hydraatio</div>
            <input
                className="calculator__hydration__input calculator__hydration__input--hydration"
                value={locked === VariableType.HYDRATION ? (100 * water) / flour : hydration}
                onChange={event => setHydration(Number(event.target.value))}
                disabled={locked === VariableType.HYDRATION}
            />
        </div>
    );
};
