/*
Boas práticas aplicadas
- Reutilização de quatro Page Objects.
- Geração dinâmica de usuários.
- Independência entre os cenários.
- Utilização do beforeEach para preparação dos dados.
- Utilização do afterEach para limpeza das contas criadas.
- Validação da consistência dos dados entre páginas.
- Utilização de dados fictícios de pagamento.
*/

import paginaCadastro from '../pages/pagina-cadastro';
import paginaProdutos from '../pages/pagina-produtos';
import paginaCarrinho from '../pages/pagina-carrinho';
import paginaCheckout from '../pages/pagina-checkout';

describe('Funcionalidade de checkout e pagamento', () => {

  const produto = 'Blue Top';

  const cartao = {
    nome: 'Usuario Teste',
    numero: '4111111111111111',
    cvc: '123',
    mes: '12',
    ano: '2030'
  };

  let usuario;
  let contaCriada;

  beforeEach(() => {
    contaCriada = false;

    usuario = {
      nome: 'Usuario Teste',
      sobrenome: 'Automacao',
      email: `qa.checkout.${Date.now()}@exemplo.com`,
      senha: 'Teste@123456',
      endereco: 'Rua de Teste, 100',
      pais: 'Canada',
      estado: 'Ontario',
      cidade: 'Toronto',
      cep: '12345',
      telefone: '1234567890'
    };
  });

  afterEach(() => {
    if (contaCriada) {
      cy.visit('/');
      paginaCadastro.excluirConta();
    }
  });

  function cadastrarUsuario() {
    paginaCadastro.acessar();
    paginaCadastro.iniciarCadastro(usuario.nome, usuario.email);
    paginaCadastro.preencherDadosPessoais(usuario);
    paginaCadastro.preencherEndereco(usuario);
    paginaCadastro.criarConta();
    paginaCadastro.validarCadastroComSucesso();

    cy.then(() => {
      contaCriada = true;
    });

    paginaCadastro.continuar();
  }

  function adicionarProduto(quantidade = 1) {
    paginaProdutos.acessar();
    paginaProdutos.visualizarProduto(produto);
    paginaProdutos.alterarQuantidade(quantidade);
    paginaProdutos.adicionarAoCarrinho();
    paginaProdutos.validarProdutoAdicionado();
    paginaProdutos.visualizarCarrinho();
  }

  function iniciarCheckout() {
    cadastrarUsuario();
    adicionarProduto();
    paginaCarrinho.prosseguirParaCheckout();
    paginaCheckout.validarPaginaCheckout();
  }

  function acessarPagamento() {
    iniciarCheckout();
    paginaCheckout.realizarPedido();
  }

  it('CT033 - Deve acessar o checkout com usuário autenticado', () => {
    iniciarCheckout();

    paginaCheckout.validarPaginaCheckout();
  });

  it('CT034 - Deve solicitar login ao tentar finalizar compra sem autenticação', () => {
    adicionarProduto();

    paginaCarrinho.prosseguirParaCheckout();
    paginaCheckout.validarLoginObrigatorio();
  });

  it('CT035 - Deve apresentar corretamente o endereço de entrega', () => {
    iniciarCheckout();

    paginaCheckout.validarEnderecoEntrega(usuario.endereco);
    paginaCheckout.validarEnderecoEntrega(usuario.cidade);
    paginaCheckout.validarEnderecoEntrega(usuario.estado);
    paginaCheckout.validarEnderecoEntrega(usuario.cep);
    paginaCheckout.validarEnderecoEntrega(usuario.pais);

    paginaCheckout.validarEnderecoCobranca(usuario.endereco);
  });

  it('CT036 - Deve manter os dados do carrinho no checkout', () => {
    cadastrarUsuario();
    adicionarProduto(3);

    paginaCarrinho.localizarProduto(produto)
      .then(($produto) => {

        const preco = $produto
          .find(paginaCarrinho.elementos.precoUnitario)
          .text();

        const total = $produto
          .find(paginaCarrinho.elementos.precoTotal)
          .text();

        paginaCarrinho.prosseguirParaCheckout();

        paginaCheckout.validarPaginaCheckout();

        paginaCheckout.validarProdutoNoPedido(
          produto,
          3,
          preco,
          total
        );
      });
  });

  it('CT037 - Deve finalizar uma compra com dados de pagamento válidos', () => {
    acessarPagamento();

    paginaCheckout.preencherDadosPagamento(cartao);
    paginaCheckout.confirmarPagamento();
    paginaCheckout.validarPagamentoComSucesso();
  });

  it('CT038 - Não deve finalizar pagamento com campos obrigatórios vazios', () => {
    acessarPagamento();

    paginaCheckout.confirmarPagamento();

    paginaCheckout.validarCampoObrigatorio(
      paginaCheckout.elementos.nomeCartao
    );

    paginaCheckout.validarPagamentoNaoRealizado();
  });

  it('CT039 - Não deve finalizar pagamento com dados inválidos', () => {
    acessarPagamento();

    const cartaoInvalido = {
      nome: 'Usuario Teste',
      numero: '123',
      cvc: '1',
      mes: '99',
      ano: '2000'
    };

    paginaCheckout.preencherDadosPagamento(cartaoInvalido);
    paginaCheckout.confirmarPagamento();

    paginaCheckout.validarPagamentoNaoRealizado();
  });

});
