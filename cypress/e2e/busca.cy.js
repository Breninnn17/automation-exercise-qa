import paginaProdutos from '../pages/pagina-produtos';

describe('Funcionalidade de busca de produtos', () => {

  beforeEach(() => {
    paginaProdutos.acessar();
  });

  it('CT013 - Deve buscar um produto existente', () => {
    paginaProdutos.buscarProduto('Blue Top');

    paginaProdutos.validarResultadosDaBusca();
    paginaProdutos.validarProdutoEncontrado('Blue Top');
  });

  it('CT014 - Não deve encontrar um produto inexistente', () => {
    paginaProdutos.buscarProduto('ProdutoInexistente123');

    paginaProdutos.validarResultadosDaBusca();
    paginaProdutos.validarBuscaSemResultados();
  });

  it('CT015 - Deve buscar utilizando parte do nome do produto', () => {
    paginaProdutos.buscarProduto('Blue');

    paginaProdutos.validarResultadosDaBusca();
    paginaProdutos.validarProdutoEncontrado('Blue Top');
  });

  it('CT016 - Deve permitir busca com o campo vazio sem apresentar erros', () => {
    paginaProdutos.buscarSemPreencher();

    cy.get(paginaProdutos.elementos.campoBusca)
      .should('be.visible')
      .and('have.value', '');

    cy.get(paginaProdutos.elementos.listaProdutos)
      .should('have.length.greaterThan', 0);
  });

  it('CT017 - Deve processar uma busca com caracteres especiais', () => {
    paginaProdutos.buscarProduto('@#$%&*');

    paginaProdutos.validarResultadosDaBusca();
    paginaProdutos.validarBuscaSemResultados();
  });

});
