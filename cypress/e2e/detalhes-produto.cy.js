import paginaProdutos from '../pages/pagina-produtos';

describe('Funcionalidade de detalhes do produto', () => {

  const produto = 'Blue Top';

  beforeEach(() => {
    paginaProdutos.acessar();
  });

  it('CT018 - Deve visualizar os detalhes de um produto', () => {
    paginaProdutos.visualizarProduto(produto);

    cy.url().should('include', '/product_details/');

    paginaProdutos.validarDetalhesDoProduto();

    cy.get('.product-information h2')
      .should('have.text', produto);
  });

  it('CT019 - Deve apresentar o mesmo preço da listagem nos detalhes', () => {
    cy.contains(paginaProdutos.elementos.nomeProduto, produto)
      .closest('.product-image-wrapper')
      .find(paginaProdutos.elementos.precoProduto)
      .invoke('text')
      .then((precoListagem) => {

        paginaProdutos.visualizarProduto(produto);

        cy.get('.product-information span span')
          .invoke('text')
          .should((precoDetalhes) => {
            expect(precoDetalhes.trim())
              .to.equal(precoListagem.trim());
          });
      });
  });

});
