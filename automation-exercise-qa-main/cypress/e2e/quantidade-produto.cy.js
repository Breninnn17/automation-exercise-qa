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

  it('CT032 - Deve impedir quantidade vazia ou utilizar quantidade padrão válida', () => {
    cy.get(paginaProdutos.elementos.campoQuantidade)
      .clear();

    paginaProdutos.adicionarAoCarrinho();

    paginaCarrinho.acessar();
    cy.get('body').should(($body) => {
      const linhas = $body.find(paginaCarrinho.elementos.listaProdutos);
      if (linhas.length === 0) {
        expect($body.find(paginaCarrinho.elementos.carrinhoVazio)).to.be.visible;
      } else {
        expect(linhas).to.have.length(1);
        expect(linhas.find(paginaCarrinho.elementos.nomeProduto).text()).to.equal(produto);
        const quantidade = Number(linhas.find(paginaCarrinho.elementos.quantidade).text());
        expect(Number.isInteger(quantidade)).to.equal(true);
        expect(quantidade).to.be.greaterThan(0);
      }
    });
  });

});
