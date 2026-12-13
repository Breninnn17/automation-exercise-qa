import paginaLogin from '../pages/pagina-login';
import paginaProdutos from '../pages/pagina-produtos';
import paginaCarrinho from '../pages/pagina-carrinho';

// Realiza login na aplicação.
Cypress.Commands.add('realizarLogin', (email, senha) => {
  paginaLogin.acessar();
  paginaLogin.realizarLogin(email, senha);
});

// Realiza logout da aplicação.
Cypress.Commands.add('realizarLogout', () => {
  cy.get('a[href="/logout"]').click();
  cy.url().should('include', '/login');
});

// Realiza a busca de um produto.
Cypress.Commands.add('buscarProduto', (produto) => {
  paginaProdutos.acessar();
  paginaProdutos.buscarProduto(produto);
});

// Acessa o carrinho de compras.
Cypress.Commands.add('acessarCarrinho', () => {
  paginaCarrinho.acessar();
  cy.url().should('include', '/view_cart');
});
