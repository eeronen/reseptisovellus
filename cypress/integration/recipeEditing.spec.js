const inputContainer = title => cy.get(".recipeform-block").contains(title);
const inputField = title => inputContainer(title).find(".recipeform__input");

const RECIPENAME = "testRecipe";

describe("Recipe editing", () => {
    describe("Basic info", () => {
        it("Should display errors for empty name", () => {
            cy.visit("http://localhost:8080/#/reseptin-muokkaus/uusi");
            inputContainer("Reseptin nimi:").contains("Ei saa olla tyhjä");
            inputField("Reseptin nimi:").type(RECIPENAME);
            inputContainer("Reseptin nimi:")
                .contains("Ei saa olla tyhjä")
                .should("not.exist");
        });

        it("Category should be selectable", () => {
            inputField("Kategoria").select("Pääruuat");
        });

        it("Should not allow incorrect cooking times", () => {
            const cookingTimeContainer = () => inputContainer("Valmistusaika");
            const cookingTimeField = () => inputField("Valmistusaika");

            cookingTimeField().clear();
            cookingTimeContainer().contains("Ei saa olla tyhjä");

            cookingTimeField().type("-1");
            cookingTimeContainer().contains("Ei saa olla negatiivinen");

            cookingTimeField()
                .clear()
                .type("1");
            cookingTimeContainer()
                .contains("Ei saa")
                .should("not.exist");
        });

        it("Should not allow incorrect portions", () => {
            const portionsContainer = () => inputContainer("Annokset");
            const portionsField = () => inputField("Annokset");

            portionsField().clear();
            portionsContainer().contains("Ei saa olla tyhjä");

            portionsField().type("-1");
            portionsContainer().contains("Ei saa olla negatiivinen");

            portionsField()
                .clear()
                .type("1");
            portionsContainer()
                .contains("Ei saa")
                .should("not.exist");
        });
    });

    const ingredientItemClass = ".ingredient-block";
    const addIngredientButton = () => cy.contains("Lisää aines");
    const addSubtitleButton = () => cy.contains("Lisää alaotsikko");
    const shouldHaveXIngredients = x => cy.get(ingredientItemClass).should("have.lengthOf", x);
    const getNthIngredientBlock = n => cy.get(ingredientItemClass).eq(n);
    const getNthNameInput = n =>
        getNthIngredientBlock(n)
            .contains("Nimi")
            .find("input");

    describe("Ingredients", () => {
        it("Should add subtitles", () => {
            cy.contains("Alaotsikko").should("not.exist");
            addSubtitleButton().click();
            cy.contains("Alaotsikko");
            inputField("Alaotsikko").type("subtitle");
            shouldHaveXIngredients(1);
        });

        it("Should add ingredient", () => {
            cy.contains("Määrä").should("not.exist");
            addIngredientButton().click();
            shouldHaveXIngredients(2);
            cy.contains("Määrä");
            inputField("Määrä").type("1");
            inputField("Yksikkö").type("ml");
            inputField("Nimi").type("ingredient1");
        });

        it("Should reorder ingredients", () => {
            addIngredientButton().click();
            shouldHaveXIngredients(3);
            getNthNameInput(2).should("have.value", "");
            getNthIngredientBlock(2)
                .find(".moveup")
                .click();
            getNthNameInput(2).should("have.value", "ingredient1");

            getNthIngredientBlock(1)
                .find(".movedown")
                .click();
            getNthNameInput(1).should("have.value", "ingredient1");
        });

        it("Should remove ingredients", () => {
            const removeNthIngredient = n =>
                getNthIngredientBlock(n)
                    .find(".remove")
                    .click();

            shouldHaveXIngredients(3);
            removeNthIngredient(1);
            shouldHaveXIngredients(2);
            removeNthIngredient(0);
            shouldHaveXIngredients(1);
            removeNthIngredient(0);
            cy.get(ingredientItemClass).should("not.exist");
        });
    });

    const getInstructionBlock = () => cy.get(".instruction-block");
    const shoudContainNInstructions = n => getInstructionBlock().should("have.lengthOf", n);
    const getNthInstruction = n => getInstructionBlock().eq(n);
    const getInstructionInput = n => getNthInstruction(n).find("input");
    const addInstruction = () => cy.contains("Lisää työvaihe").click();

    describe("Instructions", () => {
        it("Should add instructions", () => {
            addInstruction();
            shoudContainNInstructions(1);
            getInstructionInput(0).type("instruction1");

            addInstruction();
            shoudContainNInstructions(2);
            getInstructionInput(1).type("instruction2");
        });

        it("Should move instructions", () => {
            getNthInstruction(1)
                .find(".moveup")
                .click();
            getInstructionInput(0).should("have.value", "instruction2");
            getInstructionInput(1).should("have.value", "instruction1");

            getNthInstruction(0)
                .find(".movedown")
                .click();
            getInstructionInput(1).should("have.value", "instruction2");
            getInstructionInput(0).should("have.value", "instruction1");
        });

        it("Should remove instructions", () => {
            shoudContainNInstructions(2);
            getNthInstruction(1)
                .find(".remove")
                .click();
            shoudContainNInstructions(1);
            getNthInstruction(0)
                .find(".remove")
                .click();
            getInstructionBlock().should("not.exist");
        });
    });

    describe("Add recipe", () => {
        before(() => {
            addIngredientButton().click();
            inputField("Määrä")
                .clear()
                .type("1");
            inputField("Yksikkö").type("ml");
            inputField("Nimi").type("ingredient1");

            addInstruction();
            getInstructionInput(0).type("instruction1");
        });

        it.skip("Should react to server outage", () => {
            cy.get(".submitbutton.submit").click();
        });

        it("Should add new recipe", () => {
            cy.route("POST", "/api/post_recipe.php?is_new=true", "OK");

            cy.get(".submitbutton.submit").click();
            cy.contains("Resepti lisätty");
            cy.contains("Ok").click();
        });
    });

    describe("Edit Recipe", () => {
        it("Should display error for wrong password", () => {
            cy.route({
                method: "POST",
                url: "/api/check_token.php",
                status: 401,
                response: "",
            });
            cy.route({
                method: "POST",
                url: "/api/login.php",
                status: 401,
                response: "",
            });
            cy.visit("http://localhost:8080/#/hallitse");
            cy.contains("Salasana");
            cy.get("input").type("wrongpassword");
            cy.contains("Kirjaudu").click();
            cy.contains("Virheellinen salasana");
        });

        it("Should open recipe for editing", () => {
            cy.route({
                method: "POST",
                url: "/api/login.php",
                status: 200,
                response: "ok",
            });
            cy.route({
                method: "POST",
                url: "/api/check_token.php*",
                status: 200,
                response: "valid",
            });
            cy.get("input").type("testpassword");
            cy.contains("Kirjaudu").click();
            cy.contains("recipe1").click();

            getNthNameInput(0).should("have.value", "ingredient1");
            inputField("Reseptin nimi").should("have.value", "recipe1");

            cy.contains("Peru muutokset");
            cy.contains("Poista Resepti");
        });

        it("Should cancel edits", () => {
            addIngredientButton().click();
            addSubtitleButton().click();
            addInstruction();
            shoudContainNInstructions(3);
            shouldHaveXIngredients(3);

            cy.get(".submitbutton.submit").scrollIntoView();
            cy.contains("Peru muutokset").click();
            shoudContainNInstructions(2);
            shouldHaveXIngredients(1);
        });

        it("Should delete recipe", () => {
            cy.route({
                method: "DELETE",
                url: "/api/delete_recipe.php*",
                status: 200,
                response: "ok",
            });
            cy.contains("Poista Resepti").click();
            cy.contains("Resepti poistettu onnistuneesti.");
            cy.contains("Ok").click();
            cy.contains("Reseptivihko");
        });
    });
});
