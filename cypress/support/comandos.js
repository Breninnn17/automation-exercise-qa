// Realiza login na aplicação.
Cypress.Commands.add('realizarLogin', (email, senha) => {
  cy.visit('/login');

  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(senha, { log: false });
  cy.get('[data-qa="login-button"]').click();
});

// Realiza logout da aplicação.
Cypress.Commands.add('realizarLogout', () => {
  cy.get('a[href="/logout"]').click();

  cy.url().should('include', '/login');
});

// Realiza a busca de um produto.
Cypress.Commands.add('buscarProduto', (produto) => {
  cy.visit('/products');

  cy.get('#search_product').type(produto);
  cy.get('#submit_search').click();
});

// Acessa o carrinho de compras.
Cypress.Commands.add('acessarCarrinho', () => {
  cy.visit('/view_cart');

  cy.url().should('include', '/view_cart');
});
