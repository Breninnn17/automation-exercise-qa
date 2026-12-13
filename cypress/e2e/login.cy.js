Descrição detalhada
Implementa seis cenários automatizados de login, contemplando fluxos positivos, negativos e validações de campos obrigatórios.

Boas práticas aplicadas
- Page Object para reutilização de código.
- Rastreabilidade com os identificadores dos cenários BDD.
- beforeEach para preparar o ambiente antes de cada teste.
- Variáveis de ambiente para proteger credenciais.
- Massa de dados dinâmica.
- Independência entre os cenários

import paginaLogin from '../pages/pagina-login';

describe('Funcionalidade de login', () => {

  const usuario = {
    nome: Cypress.env('NOME_USUARIO'),
    email: Cypress.env('EMAIL_USUARIO'),
    senha: Cypress.env('SENHA_USUARIO')
  };

  beforeEach(() => {
    paginaLogin.acessar();
  });

  it('CT001 - Deve realizar login com dados válidos', () => {
    paginaLogin.realizarLogin(usuario.email, usuario.senha);

    paginaLogin.validarLoginComSucesso(usuario.nome);
  });

  it('CT002 - Não deve realizar login com senha incorreta', () => {
    paginaLogin.realizarLogin(usuario.email, 'SenhaIncorreta123');

    paginaLogin.validarMensagemDeErro();
  });

  it('CT003 - Não deve realizar login sem informar a senha', () => {
    paginaLogin.preencherEmail('teste@exemplo.com');
    paginaLogin.clicarEntrar();

    paginaLogin.validarCampoObrigatorio(
      paginaLogin.elementos.campoSenha
    );
  });

  it('CT004 - Não deve realizar login sem informar o e-mail', () => {
    paginaLogin.preencherSenha('Teste123');
    paginaLogin.clicarEntrar();

    paginaLogin.validarCampoObrigatorio(
      paginaLogin.elementos.campoEmail
    );
  });

  it('CT005 - Não deve realizar login com e-mail inválido', () => {
    paginaLogin.preencherEmail('email-invalido');
    paginaLogin.preencherSenha('Teste123');
    paginaLogin.clicarEntrar();

    paginaLogin.validarEmailInvalido();
  });

  it('CT006 - Não deve realizar login com usuário inexistente', () => {
    const emailInexistente = `teste${Date.now()}@exemplo.com`;

    paginaLogin.realizarLogin(emailInexistente, 'Teste123');

    paginaLogin.validarMensagemDeErro();
  });

});
