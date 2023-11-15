import * as React from "react";
import { putRecipe, editRecipe, deleteRecipe } from "../../services/recipeservice";
import { BasicInfoForm } from "./BasicInfoForm";
import { IngredientListForm } from "./IngredientListForm";
import { InstructionListForm } from "./InstructionsListForm";
import { showModalDialog, showErrorDialog } from "../../commonComponents/modalDialog";
import { ValidateName } from "./FormValidators";

//@ts-ignore
import * as ArrowIcon from "../../../assets/icon-arrow.inline.svg";
import { store, selectors, useAppDispatch, useAppSelector } from "../../state";
import { resetEditableRecipe as resetEditableRecipeOperation } from "../../state/operations";
import { getEditableRecipe } from "../../state/selectors";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";

export const RecipeEditing: React.FC<{ recipeName: string }> = ({ recipeName }) => {
    const dispatch = useAppDispatch();
    const resetEditableRecipe = React.useCallback(
        (name) => {
            dispatch(resetEditableRecipeOperation(name));
        },
        [dispatch]
    );

    const isRecipesLoaded = useAppSelector((state) => selectors.isRecipesLoaded(state));

    React.useEffect(() => {
        resetEditableRecipe(recipeName);
    }, [isRecipesLoaded, recipeName]);

    if (isRecipesLoaded) {
        return (
            <div>
                <div className="recipeform-header">
                    {recipeName === "uusi" ? "Lisää Resepti" : "Muokkaa reseptiä"}
                </div>
                <div className="recipeform">
                    <BasicInfoForm />
                    <IngredientListForm />
                    <InstructionListForm />
                </div>
                <button
                    className="submitbutton submit"
                    onClick={() => {
                        onSubmit(recipeName);
                    }}
                >
                    {recipeName === "uusi" ? "Lisää" : "Tallenna"}
                </button>
                <button
                    className="submitbutton reset"
                    onClick={() => resetEditableRecipe(recipeName)}
                >
                    Peru muutokset
                </button>
                {recipeName !== "uusi" && (
                    <button
                        className="submitbutton delete"
                        onClick={() => onDeleteRecipe(recipeName)}
                    >
                        Poista Resepti
                    </button>
                )}
            </div>
        );
    } else {
        return <LoadingSpinner />;
    }
};

export const MoveButtons: React.FC<{
    index: number;
    moveUpFunction: (index: number) => void;
    moveDownFunction: (index: number) => void;
}> = (props) => (
    <div className="movebuttons-container">
        <div className="icon movebutton moveup" onClick={() => props.moveUpFunction(props.index)}>
            <ArrowIcon />
        </div>
        <div
            className="icon movebutton movedown"
            onClick={() => props.moveDownFunction(props.index)}
        >
            <ArrowIcon />
        </div>
    </div>
);

export const RemoveButton: React.FC<{ removeFunction: any }> = (props) => (
    <div className="icon-container icon-remove" onClick={props.removeFunction}>
        X
    </div>
);

const validateRecipe = async (recipeName: string) => {
    if (document.getElementsByClassName("invalid").length !== 0) {
        return false;
    } else if (!(await ValidateName(recipeName, getEditableRecipe(store.getState()).name))) {
        return false;
    }
    return true;
};

const onSubmit = async (recipeName: string) => {
    const isFormValid = await validateRecipe(recipeName);

    if (!isFormValid) {
        showErrorDialog({
            header: "Virhe!",
            message: "Reseptissä on virheitä. tarkista resepti",
        });
    } else if (recipeName === "uusi") {
        putRecipe(getEditableRecipe(store.getState())).then(() => {
            showModalDialog({
                header: "Valmis",
                message: "Resepti lisätty onnistuneesti.",
                primaryAction: redirectToFrontpage,
            });
        });
    } else {
        editRecipe(getEditableRecipe(store.getState())).then(() => {
            showModalDialog({
                header: "Valmis",
                message: "Resepti päivitetty onnistuneesti.",
                primaryAction: redirectToFrontpage,
            });
        });
    }
};

const onDeleteRecipe = (recipeName: string) => {
    const confirmation = confirm("Haluatko varmasti poistaa tämän reseptin?");
    if (confirmation) {
        deleteRecipe(recipeName).then(() => {
            showModalDialog({
                header: "Valmis",
                message: "Resepti poistettu onnistuneesti.",
                primaryAction: redirectToFrontpage,
            });
        });
    }
};

const redirectToFrontpage = () => window.location.replace(window.location.origin);
