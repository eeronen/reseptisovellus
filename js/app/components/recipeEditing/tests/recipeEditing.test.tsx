import "mocha";
import * as React from "react";
import { shallow } from "enzyme";
import { expect } from "chai";

import { RecipeEditing, RecipeEditingProps } from "../recipeEditing";

const defaultProps: RecipeEditingProps = {
    recipeName: "uusi",
    isRecipesLoaded: true,
    resetEditableRecipe: () => {},
};

describe.skip("recipeEditing", () => {});
