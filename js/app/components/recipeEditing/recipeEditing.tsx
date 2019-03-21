import * as React from "react";
import { putRecipe, editRecipe, deleteRecipe } from "../../services/recipeservice";
import { ConnectedBasicInfoForm } from "./BasicInfoForm";
import { ConnectedIngredientListForm } from "./IngredientListForm";
import { ConnectedInstructionListForm } from "./InstructionsListForm";
import { showModalDialog, showErrorDialog } from "../../commonComponents/modalDialog";
import { ValidateName } from "./FormValidators";

//@ts-ignore
import * as arrowIcon from "../../../assets/icon-arrow.svg";
import { store, selectors } from "../../state";
import { resetEditableRecipe } from "../../state/operations";
import { getEditableRecipe } from "../../state/selectors";
import { LoadingSpinner } from "../../commonComponents/loadSpinner";
import { connect } from "react-redux";
import { bindAll } from "../../utils";

interface OwnProps {
    recipeName: string;
}

interface StateProps {
    isRecipesLoaded: boolean;
}

interface DispatchProps {
    resetEditableRecipe: (name: string) => void;
}

export type RecipeEditingProps = OwnProps & StateProps & DispatchProps;

const mapStateToProps = (state, ownProps): OwnProps & StateProps => {
    const isRecipesLoaded = selectors.isRecipesLoaded(state);
    return {
        isRecipesLoaded,
        ...ownProps,
    };
};

const mapDispatchToProps = (dispatch): DispatchProps => {
    return {
        resetEditableRecipe: name => {
            resetEditableRecipe(dispatch, store.getState(), name);
        },
    };
};

export class RecipeEditing extends React.Component<RecipeEditingProps, {}> {
    constructor(props) {
        super(props);
        bindAll(this, "onSubmit", "deleteRecipe");
    }

    componentWillUpdate(nextProps: RecipeEditingProps) {
        if (
            nextProps.isRecipesLoaded !== this.props.isRecipesLoaded ||
            nextProps.recipeName !== this.props.recipeName
        ) {
            this.props.resetEditableRecipe(nextProps.recipeName);
        }
    }

    componentDidMount() {
        this.props.resetEditableRecipe(this.props.recipeName);
    }

    isNewRecipe() {
        return this.props.recipeName === "uusi";
    }

    async onSubmit() {
        const isFormValid = await this.validateRecipe();

        if (!isFormValid) {
            showErrorDialog({
                header: "Virhe!",
                message: "Reseptissä on virheitä. tarkista resepti",
            });
        } else if (this.props.recipeName === "uusi") {
            putRecipe(getEditableRecipe(store.getState())).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti lisätty onnistuneesti.",
                    primaryAction: this.redirectToFrontpage,
                });
            });
        } else {
            editRecipe(getEditableRecipe(store.getState())).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti päivitetty onnistuneesti.",
                    primaryAction: this.redirectToFrontpage,
                });
            });
        }
    }

    async validateRecipe() {
        if (document.getElementsByClassName("invalid").length !== 0) {
            return false;
        } else if (
            !(await ValidateName(this.props.recipeName, getEditableRecipe(store.getState()).name))
        ) {
            return false;
        }
        return true;
    }

    deleteRecipe() {
        const confirmation = confirm("Haluatko varmasti poistaa tämän reseptin?");
        if (confirmation) {
            deleteRecipe(this.props.recipeName).then(() => {
                showModalDialog({
                    header: "Valmis",
                    message: "Resepti poistettu onnistuneesti.",
                    primaryAction: this.redirectToFrontpage,
                });
            });
        }
    }

    redirectToFrontpage() {
        window.location.replace(window.location.origin);
    }

    render() {
        if (this.props.isRecipesLoaded) {
            return (
                <div>
                    <div className="recipeform-header">
                        {this.props.recipeName === "uusi" ? "Lisää Resepti" : "Muokkaa reseptiä"}
                    </div>
                    <div className="recipeform">
                        <ConnectedBasicInfoForm />
                        <ConnectedIngredientListForm />
                        <ConnectedInstructionListForm />
                    </div>
                    <button className="submitbutton submit" onClick={this.onSubmit}>
                        {this.props.recipeName === "uusi" ? "Lisää" : "Tallenna"}
                    </button>
                    <button
                        className="submitbutton reset"
                        onClick={() => this.props.resetEditableRecipe(this.props.recipeName)}
                    >
                        Peru muutokset
                    </button>
                    {this.props.recipeName !== "uusi" && (
                        <button className="submitbutton delete" onClick={this.deleteRecipe}>
                            Poista Resepti
                        </button>
                    )}
                </div>
            );
        } else {
            return <LoadingSpinner />;
        }
    }
}

export const ConnectedRecipeEditing = connect(
    mapStateToProps,
    mapDispatchToProps
)(RecipeEditing);

export function MoveButtons(props: {
    index: number;
    moveUpFunction: (index: number) => void;
    moveDownFunction: (index: number) => void;
}): JSX.Element {
    return (
        <div className="movebuttons-container">
            <img
                src={arrowIcon}
                className="movebutton moveup"
                onClick={() => props.moveUpFunction(props.index)}
            />
            <img
                src={arrowIcon}
                className="movebutton movedown"
                onClick={() => props.moveDownFunction(props.index)}
            />
        </div>
    );
}

export function RemoveButton(props: { removeFunction: any }) {
    return (
        <div className="icon-container icon-remove" onClick={props.removeFunction}>
            X
        </div>
    );
}
