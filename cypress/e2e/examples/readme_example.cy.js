describe('Example Test Structure', () => {
  it('visits the application home page', () => {
    cy.visit('/');
    cy.title().should('not.be.empty');
  });
});
