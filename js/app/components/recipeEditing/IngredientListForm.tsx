import * as React from "react";
import { Recipe, Ingredient, newSubtitle, newIngredient } from "../../recipe";
import { bindAll } from "../../utils/bindAll";
import { ReactTabulator } from "react-tabulator";

const TABULATOR_COLUMNS = [
    { title: "Alaotsikko", field: "subtitle", visible: false },
    { rowHandle: true, formatter: "handle", headerSort: false, width: 25 },
    { title: "Määrä", field: "quantity", editor: "input", width: 80 },
    { title: "Yksikkö", field: "unit", editor: "input", width: 50 },
    { title: "Aines", field: "name", editor: "input" },
];

type IngredientListFormProps = {
    recipe: Recipe;
    valueChangeHandler: Function;
    addIngredient: Function;
    removeIngredient: any;
    moveIngredient: Function;
};

export class IngredientListForm extends React.Component<IngredientListFormProps, {}> {
    private selectedRowIndex: number | undefined;
    constructor(props) {
        super(props);
        this.selectedRowIndex = undefined;
        bindAll(this, "rowSelected", "onIngredientRemoved", "rowMoveHandler");
    }

    rowSelected(index) {
        this.selectedRowIndex = index;
    }

    onIngredientRemoved() {
        this.props.removeIngredient(this.selectedRowIndex);
        this.selectedRowIndex = undefined;
    }

    render() {
        const groupedIngredients = parseData(this.props.recipe.ingredients);

        return (
            <div className="recipeform-group ingredientlist">
                <div className="recipeform-group__header">Ainekset:</div>
                <AddSubtitleComponent addSubtitle={this.props.addIngredient} />
                <ReactTabulator
                    className="ingredient-table"
                    data={groupedIngredients}
                    columns={TABULATOR_COLUMNS}
                    layout={"fitData"}
                    movableRows={true}
                    groupBy={"subtitle"}
                    selectable={1}
                    rowSelected={row => {
                        this.rowSelected(row.getData().id);
                    }}
                    rowDeselected={_row => {
                        this.rowSelected(undefined);
                    }}
                    cellEdited={cell =>
                        this.props.valueChangeHandler(
                            cell.getData().id,
                            cell.getField(),
                            cell.getValue()
                        )
                    }
                    rowMoved={this.rowMoveHandler}
                    groupHeader={value => value}
                />
                <button
                    className="recipeform-add-button"
                    type="button"
                    onClick={() => this.props.addIngredient(newIngredient())}
                >
                    Lisää aines
                </button>
                <button
                    className="recipeform-remove-button"
                    type="button"
                    onClick={this.onIngredientRemoved}
                >
                    Poista valittu
                </button>
            </div>
        );
    }

    rowMoveHandler(row) {
        let index = row.getPosition();
        this.props.recipe.ingredients
            .filter((_ingredient, i) => i !== row.getData().id)
            .forEach((ingredient, i) => {
                if (ingredient.subtitle && i <= index) {
                    index++;
                }
            });
        this.props.moveIngredient(row.getData().id, index);
    }
}

function parseData(data: Ingredient[]) {
    const hasSubtitles = data.some(ingredient => !!ingredient.subtitle);
    let groupName = hasSubtitles ? "Muut" : "Kaikki ainekset";
    return data
        .map((ingredient, id) => {
            if (ingredient.subtitle) {
                groupName = ingredient.subtitle;
            } else {
                return { ...ingredient, subtitle: groupName, id };
            }
        })
        .filter(ingredient => !!ingredient);
}

class AddSubtitleComponent extends React.Component<{ addSubtitle: any }, {}> {
    private inputElement;
    constructor(props) {
        super(props);
        this.inputElement = React.createRef();
        bindAll(this, "addSubtitle");
    }

    render() {
        return (
            <div className="recipeform__add-subtitle-wrapper">
                <input
                    type="text"
                    ref={this.inputElement}
                    className="recipeform__input add-subtitle-field"
                />
                <button className="recipeform-add-button" type="button" onClick={this.addSubtitle}>
                    Lisää alaotsikko
                </button>
            </div>
        );
    }

    addSubtitle() {
        const name = this.inputElement.current.value;
        if (name) {
            this.props.addSubtitle(newSubtitle(this.inputElement.current.value));
            this.props.addSubtitle(newIngredient());
            this.inputElement.current.value = "";
        }
    }
}
