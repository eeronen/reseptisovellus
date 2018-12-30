describe("Landing page", () => {
    it("Should display all items", () => {
        cy.visit("http://localhost:8080/");
        cy.contains("Reseptivihko");
        cy.contains("Omat suosikit");
        cy.contains("Viimeksi katsotut");
    });

    it("Should display version info", () => {
        cy.contains("Uutta tässä versiossa");
        cy.contains("Asia selvä").click();
        cy.get(".landing-page__version-info").should("not.exist");
    });

    it("Clicking the hat should take to all recipes", () => {
        cy.get(".landing-page__title__logo").click();
        cy.url().should("include", "reseptit");
        cy.contains("Kategoriat");
        cy.contains("Kaikki");
    });
});
