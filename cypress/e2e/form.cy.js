describe('Forms tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:1234');
    cy.get('#cardSetPage').click();
  });

  it('creates a new study set (happy path)', () => {
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('[data-cy="set_form"]').should('be.visible');

    cy.get('input[name="titleInput"]').type('Test Set');
    cy.get('input[type="submit"]').click();

    cy.contains('Test Set');
  });

  it('shows error when submitting empty form', () => {
    cy.get('[data-cy="toggle_form"]').click();
    cy.get('input[type="submit"]').click();

    cy.contains('TITLE CANNOT BE EMPTY');
  });
});