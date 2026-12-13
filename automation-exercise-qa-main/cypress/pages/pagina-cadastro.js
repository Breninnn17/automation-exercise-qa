class PaginaCadastro {

  elementos = {
    campoNome: '[data-qa="signup-name"]',
    campoEmail: '[data-qa="signup-email"]',
    botaoCadastro: '[data-qa="signup-button"]',
    campoSenha: '[data-qa="password"]',
    campoPrimeiroNome: '[data-qa="first_name"]',
    campoSobrenome: '[data-qa="last_name"]',
    campoEndereco: '[data-qa="address"]',
    campoPais: '[data-qa="country"]',
    campoEstado: '[data-qa="state"]',
    campoCidade: '[data-qa="city"]',
    campoCep: '[data-qa="zipcode"]',
    campoTelefone: '[data-qa="mobile_number"]',
    botaoCriarConta: '[data-qa="create-account"]',
    mensagemSucesso: '[data-qa="account-created"]',
    mensagemErro: '.signup-form p',
    botaoContinuar: '[data-qa="continue-button"]'
  };

  acessar() {
    cy.visit('/login');
  }

  preencherNome(nome) {
    cy.get(this.elementos.campoNome).type(nome);
  }

  preencherEmail(email) {
    cy.get(this.elementos.campoEmail).type(email);
  }

  clicarCadastrar() {
    cy.get(this.elementos.botaoCadastro).click();
  }

  iniciarCadastro(nome, email) {
    this.preencherNome(nome);
    this.preencherEmail(email);
    this.clicarCadastrar();
  }

  preencherDadosPessoais(usuario) {
    cy.get(this.elementos.campoSenha)
      .type(usuario.senha, { log: false });

    cy.get(this.elementos.campoPrimeiroNome)
      .type(usuario.nome);

    cy.get(this.elementos.campoSobrenome)
      .type(usuario.sobrenome);
  }

  preencherEndereco(usuario) {
    cy.get(this.elementos.campoEndereco)
      .type(usuario.endereco);

    cy.get(this.elementos.campoPais)
      .select(usuario.pais);

    cy.get(this.elementos.campoEstado)
      .type(usuario.estado);

    cy.get(this.elementos.campoCidade)
      .type(usuario.cidade);

    cy.get(this.elementos.campoCep)
      .type(usuario.cep);

    cy.get(this.elementos.campoTelefone)
      .type(usuario.telefone);
  }

  criarConta() {
    cy.get(this.elementos.botaoCriarConta).click();
  }

  validarCadastroComSucesso() {
    cy.get(this.elementos.mensagemSucesso)
      .should('be.visible')
      .and('contain.text', 'Account Created!');
  }

  validarEmailDuplicado() {
    cy.get(this.elementos.mensagemErro)
      .should('be.visible')
      .and('contain.text', 'Email Address already exist!');
  }

  validarCampoObrigatorio(campo) {
    cy.get(campo).should(($campo) => {
      expect($campo[0].validity.valueMissing)
        .to.equal(true);
    });
  }

  validarEmailInvalido() {
    cy.get(this.elementos.campoEmail).should(($campo) => {
      expect($campo[0].validity.typeMismatch)
        .to.equal(true);
    });
  }

  continuar() {
    cy.get(this.elementos.botaoContinuar).click();
  }

  excluirConta() {
    cy.get('a[href="/delete_account"]').click();

    cy.get('[data-qa="account-deleted"]')
      .should('be.visible');
  }
}

export default new PaginaCadastro();
