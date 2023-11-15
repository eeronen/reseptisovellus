import * as React from "react";
import { RoundTo2Decimals } from "../../utils/maths";
import { Ingredient } from "../../recipe";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { selectors, useAppDispatch, useAppSelector } from "../../state";
import { setPortionsMultiplierWithPortionsNumber } from "../../state/operations";
import { getAsOtherUnit, getPossibleUnits, UnitName } from "../../utils/unitChanger";
import { classNames } from "../../utils";
import { viewStateAction } from "../../state/viewState";

export const IngredientList: React.FC<{ recipeName: string }> = ({ recipeName }) => {
    const dispatch = useAppDispatch();

    const setPortions = React.useCallback(
        (portions) => {
            dispatch(setPortionsMultiplierWithPortionsNumber(recipeName, portions));
        },
        [dispatch, recipeName]
    );
    const selectUnit = React.useCallback(
        (index, unit) => {
            dispatch(viewStateAction.setUnit({ index, unit }));
        },
        [dispatch]
    );

    const portionMultiplier = useAppSelector((state) => selectors.getPortionsMultiplier(state));
    const recipe = useAppSelector((state) => selectors.getRecipeByName(state, recipeName));
    const selectedUnits = useAppSelector((state) => selectors.getSelectedUnits(state));

    if (recipe !== undefined && recipe.ingredients.length !== 0) {
        return (
            <ul className="ingredient-list">
                {recipe.ingredients.map((ingredient, index) => (
                    <IngredientListItem
                        key={index}
                        ingredient={ingredient}
                        originalPortions={recipe.portions}
                        setPortions={setPortions}
                        portionMultiplier={portionMultiplier}
                        setUnit={(unit) => selectUnit(index, unit)}
                        selectedUnit={selectedUnits[index]}
                    />
                ))}
            </ul>
        );
    } else {
        return <LoadingSpinner />;
    }
};

const IngredientListItem: React.FC<{
    ingredient: Ingredient;
    originalPortions: number;
    setPortions: (newPortions: number) => void;
    portionMultiplier: number;
    setUnit: (unit: UnitName) => void;
    selectedUnit: UnitName | null;
}> = ({ ingredient, originalPortions, setPortions, portionMultiplier, setUnit, selectedUnit }) => {
    const inputRef = React.useRef<HTMLInputElement>(null);
    const [isInEditMode, setEditMode] = React.useState(false);

    if (ingredient.subtitle) {
        return <h1 className="ingredient-list__subtitle">{ingredient.subtitle}</h1>;
    }

    const wholeName = [ingredient.prefix, ingredient.name, ingredient.postfix]
        .filter((str) => str !== undefined)
        .join(" ");

    const displayUnit = selectedUnit || ingredient.unit;
    const displayQuantity = getAsOtherUnit(ingredient.unit, ingredient.quantity, displayUnit);

    if (isInEditMode) {
        return (
            <li className="ingredient-list__ingredient-container" onBlur={() => setEditMode(false)}>
                <div className="ingredient-list__ingredient-input">
                    <input
                        className="ingredient-list__ingredient-quantity ingredient-list__ingredient-quantity--input"
                        type="number"
                        min={0}
                        step="any"
                        autoFocus={true}
                        onFocus={(e) => e.target.select()}
                        onChange={(event) => {
                            const newQuantity = getAsOtherUnit(
                                displayUnit,
                                Number(event.target.value),
                                ingredient.unit
                            );

                            const originalQuantity = ingredient.quantity ?? 1;
                            const portionsOnRecipe = originalPortions || 1;

                            const newPortions = (newQuantity / originalQuantity) * portionsOnRecipe;
                            setPortions(newPortions);
                        }}
                        onKeyPress={(event) => {
                            if (event.key === "Enter") {
                                setEditMode(false);
                            }
                        }}
                        defaultValue={RoundTo2Decimals(displayQuantity * portionMultiplier)}
                        ref={inputRef}
                    />
                    <UnitChanger
                        currentUnit={displayUnit}
                        selectUnit={(newUnit) => {
                            if (inputRef.current !== undefined) {
                                (inputRef.current as any).value =
                                    newUnit === null
                                        ? ingredient.quantity
                                        : RoundTo2Decimals(
                                              getAsOtherUnit(
                                                  ingredient.unit,
                                                  ingredient.quantity,
                                                  newUnit
                                              )
                                          ) * portionMultiplier;
                            }
                            setUnit(newUnit);
                        }}
                    />
                </div>
                <div className="ingredient-list__ingredient-name">{wholeName}</div>
            </li>
        );
    } else {
        return (
            <li className="ingredient-list__ingredient-container">
                <div
                    className="ingredient-list__ingredient-quantity"
                    onClick={() => setEditMode(true)}
                >
                    {ingredient.quantity !== 0 &&
                        RoundTo2Decimals(displayQuantity * portionMultiplier)}{" "}
                    {displayUnit}
                </div>
                <div className="ingredient-list__ingredient-name">{wholeName}</div>
            </li>
        );
    }
};

const UnitChanger: React.FC<{
    currentUnit?: string;
    selectUnit: (unit: UnitName) => void;
}> = (props) => {
    const availableUnits = getPossibleUnits(props.currentUnit);
    if (availableUnits.length > 0) {
        return (
            <div className="unit-changer__list">
                {availableUnits.map((unitName) => {
                    const classes = classNames({
                        "unit-changer__list-item": true,
                        "unit-changer__list-item--selected": unitName === props.currentUnit,
                    });
                    return (
                        <div
                            className={classes}
                            key={unitName}
                            onMouseDown={() => props.selectUnit(unitName)}
                        >
                            {unitName}
                        </div>
                    );
                })}
            </div>
        );
    } else {
        return null;
    }
};
