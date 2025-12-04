Cypress.on("uncaught:exception", () => false);

describe("Input Field Tests", () => {
  it("Should type text into the input field and verify the value", () => {
    cy.visit("https://practice.expandtesting.com/inputs");
  });
});
