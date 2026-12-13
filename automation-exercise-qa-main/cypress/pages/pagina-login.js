class PaginaLogin {

  elementos = {
    campoEmail: '[data-qa="login-email"]',
    campoSenha: '[data-qa="login-password"]',
    botaoLogin: '[data-qa="login-button"]',
    mensagemErro: '.login-form p',
    usuarioLogado: 'a:contains("Logged in as")'
  };

  acessar() {
    cy.visit('/login');
  }

  preencherEmail(email) {
    cy.get(this.elementos.campoEmail).type(email);
  }

  preencherSenha(senha) {
    cy.get(this.elementos.campoSenha).type(senha, {
      log: false
    });
  }

  clicarEntrar() {
    cy.get(this.elementos.botaoLogin).click();
  }

  realizarLogin(email, senha) {
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarEntrar();
  }

  validarLoginComSucesso(nome) {
    cy.get(this.elementos.usuarioLogado)
      .should('be.visible')
      .and('contain.text', nome);
  }

  validarMensagemDeErro() {
    cy.get(this.elementos.mensagemErro)
      .should('be.visible')
      .and('contain.text', 'Your email or password is incorrect!');
  }

  validarCampoObrigatorio(campo) {
    cy.get(campo).should(($campo) => {
      expect($campo[0].validity.valueMissing).to.equal(true);
    });
  }

  validarEmailInvalido() {
    cy.get(this.elementos.campoEmail).should(($campo) => {
      expect($campo[0].validity.typeMismatch).to.equal(true);
    });
  }
}

export default new PaginaLogin();
