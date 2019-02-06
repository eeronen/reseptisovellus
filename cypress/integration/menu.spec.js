import { BASE_URL } from "../support";

const searchIcon = () => cy.get(".search__icon");
const searchInput = () => cy.get(".search__input");
const menuIcon = () => cy.get(".navigation-bar__menu-icon");
const navigationLink = () => cy.get(".navigation-bar__link");

describe("Menu", () => {
    it("Should display all items", () => {
        cy.visit(BASE_URL);
        menuIcon().should("exist");
        searchIcon().should("exist");
    });

    it("Should expand and collapse", () => {
        navigationLink().should("not.be.visible");
        menuIcon().click();
        cy.contains("Etusivu");
        cy.contains("Reseptit");
        cy.contains("Uusi resepti");
        cy.contains("Hallitse reseptejä");

        menuIcon().click();
        navigationLink().should("not.be.visible");
    });

    it("Search should be expandable", () => {
        searchIcon().click();
        searchInput().should("exist");
        cy.contains("Omat suosikit").click();
        searchIcon().should("exist");
        searchInput().should("not.exist");
    });

    it("Should do search and display matching links", () => {
        searchIcon().click();
        searchInput().type("1");
        cy.contains("recipe1").click();
        cy.contains("ingredient1");
    });

    it("Should navigate with menu", () => {
        menuIcon().click();
        cy.contains("Etusivu").click();
        cy.contains("Reseptivihko");
    });
});
