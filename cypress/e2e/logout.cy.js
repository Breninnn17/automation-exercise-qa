Boas práticas aplicadas
- Reutilização de comandos personalizados.
- Reutilização do Page Object de login.
- Validação de encerramento de sessão.
- Validação de acesso a páginas protegidas.
- Utilização de variáveis de ambiente.
- Rastreabilidade com os cenários BDD.
  

import paginaLogin from '../pages/pagina-login';

describe('Funcionalidade de logout', () => {

  const usuario = {
    nome: Cypress.env('NOME_USUARIO'),
    email: Cypress.env('EMAIL_USUARIO'),
    senha: Cypress.env('SENHA_USUARIO')
  };

  beforeEach(() => {
    cy.realizarLogin(usuario.email, usuario.senha);

    paginaLogin.validarLoginComSucesso(usuario.nome);
  });

  function validarUsuarioDeslogado() {
    cy.get('a[href="/logout"]')
      .should('not.exist');

    cy.contains('a', 'Logged in as')
      .should('not.exist');

    cy.get('a[href="/login"]')
      .should('be.visible');
  }

  it('CT040 - Deve realizar logout com sucesso', () => {
    cy.realizarLogout();

    cy.url().should('include', '/login');

    validarUsuarioDeslogado();

    cy.get(paginaLogin.elementos.campoEmail)
      .should('be.visible');
  });

  it('CT041 - Não deve recuperar a sessão após voltar ou atualizar a página', () => {
    cy.visit('/products');

    cy.realizarLogout();

    cy.go('back');
    cy.reload();

    validarUsuarioDeslogado();

    cy.visit('/checkout');

    cy.location('pathname')
      .should('not.equal', '/checkout');
  });

  it('CT042 - Deve permitir realizar login novamente após logout', () => {
    cy.realizarLogout();

    validarUsuarioDeslogado();

    cy.realizarLogin(usuario.email, usuario.senha);

    paginaLogin.validarLoginComSucesso(usuario.nome);

    cy.get('a[href="/logout"]')
      .should('be.visible');
  });

});
