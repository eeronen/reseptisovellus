import { BASE_URL } from "../support";

const logo = () => cy.get(".landing-page__title__logo");
const versionInfo = () => cy.get(".landing-page__version-info");

describe("Landing page", () => {
    it("Should display all items", () => {
        cy.visit(BASE_URL);
        cy.contains("Reseptivihko");
        cy.contains("Omat suosikit");
        cy.contains("Viimeksi katsotut");
    });

    it("Should display version info", () => {
        cy.contains("Uutta tässä versiossa");
        cy.contains("Asia selvä").click();
        versionInfo().should("not.exist");
    });

    it("Clicking the hat should take to all recipes", () => {
        logo().click();
        cy.url().should("include", "reseptit");
        cy.contains("Kategoriat");
        cy.contains("Kaikki");
    });
});
