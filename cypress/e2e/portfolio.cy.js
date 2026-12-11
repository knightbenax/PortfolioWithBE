describe("Portfolio Full-Stack E2E Tests", () => {
  it("loads the Home page, verifies API health, and navigates across all portfolio pages", () => {
    cy.request("/api/health").its("status").should("eq", 200);

    cy.visit("/");
    cy.contains("h1", "Building software").should("be.visible");
    cy.contains("Reuben Ashefor").should("be.visible");

    cy.contains("button", "About Me").click();
    cy.url().should("include", "/about");
    cy.contains("h1", "A developer who likes building things.").should("be.visible");
    cy.get('img[alt="Profile Picture for Reuben Ashefor"]').should("be.visible");

    cy.get("nav").contains("a", "Projects").click();
    cy.url().should("include", "/projects");
    cy.contains("h1", "Selected work.").should("be.visible");

    cy.get("nav").contains("a", "Education").click();
    cy.url().should("include", "/education");
    cy.contains("h1", "Education & qualifications.").should("be.visible");

    cy.get("nav").contains("a", "Services").click();
    cy.url().should("include", "/services");
    cy.contains("Web Development").should("be.visible");
    cy.contains("Mobile Applications").should("be.visible");
  });

  it("submits the Contact form and resets for another message", () => {
    cy.intercept("POST", "/api/contacts", {
      statusCode: 201,
      body: {
        _id: "e2e-contact-1",
        firstname: "Cypress",
        lastname: "Tester",
        email: "cypress@example.com",
        phone: "416-555-0100",
        message: "Automated E2E verification message."
      }
    }).as("createContact");

    cy.visit("/contact");
    cy.get('input[name="firstName"]').type("Cypress");
    cy.get('input[name="lastName"]').type("Tester");
    cy.get('input[name="phone"]').type("416-555-0100");
    cy.get('input[name="email"]').type("cypress@example.com");
    cy.get('textarea[name="message"]').type("Automated E2E verification message.");
    cy.contains("button", "Send Message").click();

    cy.wait("@createContact");
    cy.contains("h2", "Message sent.").should("be.visible");
    cy.contains("button", "Send Another").click();
    cy.get('input[name="firstName"]').should("have.value", "");
  });

  it("loads the Spotify player on demand and guards the admin route", () => {
    cy.visit("/");
    cy.contains("button", "Load Spotify Player").click();
    cy.get('[data-testid="embed-iframe"]').should("exist");

    cy.visit("/admin");
    cy.contains("h1", "Admin access required.").should("be.visible");
    cy.screenshot("portfolio-e2e-summary");
  });
});
