Descrição detalhada
Implementa seis cenários automatizados de cadastro, incluindo dados válidos, e-mail duplicado, campos obrigatórios e formato inválido de e-mail.

Boas práticas aplicadas
- Geração dinâmica de e-mails para evitar duplicidade.
- Utilização de dados fictícios.
- Reutilização do Page Object.
- Exclusão da conta após o cadastro bem-sucedido.
- Rastreabilidade com os cenários BDD.

import paginaCadastro from '../pages/pagina-cadastro';

describe('Funcionalidade de cadastro', () => {

  let usuario;

  beforeEach(() => {
    usuario = {
      nome: 'Usuario Teste',
      sobrenome: 'Automacao',
      email: `qa.${Date.now()}@exemplo.com`,
      senha: 'Teste@123456',
      endereco: 'Rua de Teste, 100',
      pais: 'Canada',
      estado: 'Ontario',
      cidade: 'Toronto',
      cep: '12345',
      telefone: '1234567890'
    };

    paginaCadastro.acessar();
  });

  it('CT007 - Deve realizar cadastro com dados válidos', () => {
    paginaCadastro.iniciarCadastro(usuario.nome, usuario.email);
    paginaCadastro.preencherDadosPessoais(usuario);
    paginaCadastro.preencherEndereco(usuario);
    paginaCadastro.criarConta();

    paginaCadastro.validarCadastroComSucesso();
    paginaCadastro.continuar();

    cy.contains('a', 'Logged in as')
      .should('be.visible')
      .and('contain.text', usuario.nome);

    paginaCadastro.excluirConta();
  });

  it('CT008 - Não deve cadastrar um e-mail já existente', () => {
    const emailExistente = Cypress.env('EMAIL_USUARIO');

    expect(emailExistente, 'E-mail previamente cadastrado')
      .to.be.a('string').and.not.be.empty;

    paginaCadastro.iniciarCadastro(
      usuario.nome,
      emailExistente
    );

    paginaCadastro.validarEmailDuplicado();
  });

  it('CT009 - Não deve cadastrar sem informar o nome', () => {
    paginaCadastro.preencherEmail(usuario.email);
    paginaCadastro.clicarCadastrar();

    paginaCadastro.validarCampoObrigatorio(
      paginaCadastro.elementos.campoNome
    );
  });

  it('CT010 - Não deve cadastrar sem informar o e-mail', () => {
    paginaCadastro.preencherNome(usuario.nome);
    paginaCadastro.clicarCadastrar();

    paginaCadastro.validarCampoObrigatorio(
      paginaCadastro.elementos.campoEmail
    );
  });

  it('CT011 - Não deve cadastrar com e-mail inválido', () => {
    paginaCadastro.iniciarCadastro(
      usuario.nome,
      'email-invalido'
    );

    paginaCadastro.validarEmailInvalido();
  });

  it('CT012 - Não deve cadastrar sem preencher a senha', () => {
    paginaCadastro.iniciarCadastro(usuario.nome, usuario.email);

    paginaCadastro.preencherDadosPessoais(usuario);
    paginaCadastro.preencherEndereco(usuario);

    cy.get(paginaCadastro.elementos.campoSenha).clear();

    paginaCadastro.criarConta();

    paginaCadastro.validarCampoObrigatorio(
      paginaCadastro.elementos.campoSenha
    );
  });

});
