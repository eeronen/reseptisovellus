import { BASE_URL } from "../support";

const filterInput = () => cy.get(".filter-input__input");
const filterItem = () => cy.get(".filter-list__item");

describe("Recipe list", () => {
    it("Should display available categories", () => {
        cy.visit(`${BASE_URL}#/reseptit`);
        cy.contains("Kategoriat");
        cy.contains("Kaikki");
        cy.contains("category1");
    });

    it("Should display all recipes", () => {
        cy.contains("Kaikki").click();
        cy.contains("recipe1");
        cy.contains("recipe2");
    });

    describe("Filtering", () => {
        it("Should suggest filters", () => {
            filterInput().type("in");
            cy.contains("ingredient1");
        });

        it("Should filter recipes", () => {
            cy.contains("ingredient1").click();
            filterItem().should("have.lengthOf", 1);
            cy.contains("recipe1");
            cy.contains("recipe2").should("not.exist");
        });

        it("Should clear filters", () => {
            filterItem()
                .get(".filter-list__remove-icon")
                .click();
            filterItem().should("not.exist");
            cy.contains("recipe1");
            cy.contains("recipe2");
        });
    });
});
