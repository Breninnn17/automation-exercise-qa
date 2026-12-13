import paginaProdutos from '../pages/pagina-produtos';
import paginaCarrinho from '../pages/pagina-carrinho';

describe('Funcionalidade de quantidade de produtos', () => {

  const produto = 'Blue Top';

  beforeEach(() => {
    paginaProdutos.acessar();
    paginaProdutos.visualizarProduto(produto);
  });

  function validarQuantidadeInvalida() {
    paginaProdutos.adicionarAoCarrinho();

    cy.get(paginaProdutos.elementos.modalCarrinho)
      .should('not.be.visible');

    paginaCarrinho.acessar();
    paginaCarrinho.validarCarrinhoVazio();
  }

  it('CT028 - Deve adicionar três unidades do produto ao carrinho', () => {
    paginaProdutos.alterarQuantidade(3);
    paginaProdutos.adicionarAoCarrinho();

    paginaProdutos.validarProdutoAdicionado();
    paginaProdutos.visualizarCarrinho();

    paginaCarrinho.validarProdutoNoCarrinho(produto);
    paginaCarrinho.validarQuantidade(produto, 3);
    paginaCarrinho.validarPrecoTotal(produto);
  });

  it('CT029 - Não deve adicionar produto com quantidade zero', () => {
    paginaProdutos.alterarQuantidade(0);

    validarQuantidadeInvalida();
  });

  it('CT030 - Não deve adicionar produto com quantidade negativa', () => {
    paginaProdutos.alterarQuantidade(-1);

    validarQuantidadeInvalida();
  });

  it('CT031 - Não deve adicionar produto com quantidade decimal', () => {
    paginaProdutos.alterarQuantidade(1.5);

    validarQuantidadeInvalida();
  });

  it('CT032 - Não deve adicionar produto com quantidade vazia', () => {
    cy.get(paginaProdutos.elementos.campoQuantidade)
      .clear();

    validarQuantidadeInvalida();
  });

});
