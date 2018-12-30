const getPortionNumber = () => cy.get(".portion-control__portion-number");

describe("Recipe view", () => {
    it("Should display all items", () => {
        cy.visit("http://localhost:8080/#/resepti/recipe1");
        cy.contains("recipe1");
        cy.contains("Annokset");
        cy.contains("ingredient");
        cy.contains("instruction");
    });

    it("should change portions on portion selector", () => {
        getPortionNumber().should("contain", 4);
        cy.contains("+").click();
        getPortionNumber().should("contain", 5);
        cy.contains("-").click();
        getPortionNumber().should("contain", 4);
    });

    it("Should change portions on recipe", () => {
        cy.contains("1 unit1");
        cy.contains("+").click();
        cy.contains("1.25 unit1");
        cy.contains("-").click();
        cy.contains("1 unit1");
    });

    it("Should open and close portion dialog", () => {
        cy.contains("unit1").click();
        cy.contains("Muuta aineksen määrää");
        cy.contains("ingredient1");
        cy.contains("Peruuta").click();
        cy.get(".modal-dialog").should("not.exist");
        cy.contains("1 unit1");
    });

    it("Should change portions from dialog", () => {
        cy.contains("unit1").click();
        cy.get(".modal-dialog__input").type("1.5");
        cy.get(".modal-dialog__primary-button").click();
        cy.get(".modal-dialog").should("not.exist");
        cy.contains("1.5 unit1");
        getPortionNumber().should("contain", 6);
    });

    it("Should add and remove recipe to favorites", () => {
        cy.get(".recipe-details__header__favorite").contains("☆");
        cy.get(".recipe-details__header__favorite").click();
        cy.get(".recipe-details__header__favorite").contains("★");

        cy.visit("http://localhost:8080/");
        cy.get(".landing-page__favorites__container").should("contain", "recipe1");

        cy.contains("recipe1").click();
        cy.get(".recipe-details__header__favorite").contains("★");
        cy.get(".recipe-details__header__favorite").click();
        cy.get(".recipe-details__header__favorite").contains("☆");

        cy.visit("http://localhost:8080/");
        cy.get(".landing-page__favorites__container").should("not.contain", "recipe1");
    });
});
