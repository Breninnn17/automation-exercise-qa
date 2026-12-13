class PaginaProdutos {

  elementos = {
    campoBusca: '#search_product',
    botaoBuscar: '#submit_search',
    listaProdutos: '.features_items .product-image-wrapper',
    nomeProduto: '.productinfo p',
    precoProduto: '.productinfo h2',
    tituloResultados: '.features_items .title',
    botaoVisualizarProduto: 'a[href^="/product_details/"]',
    detalhesProduto: '.product-information',
    campoQuantidade: '#quantity',
    botaoAdicionarCarrinho: '.product-information .cart',
    modalCarrinho: '#cartModal',
    botaoContinuarComprando: '#cartModal button',
    botaoVisualizarCarrinho: '#cartModal a[href="/view_cart"]'
  };

  acessar() {
    cy.visit('/products');
  }

  buscarProduto(produto) {
    cy.get(this.elementos.campoBusca)
      .clear()
      .type(produto);

    cy.get(this.elementos.botaoBuscar).click();
  }

  buscarSemPreencher() {
    cy.get(this.elementos.campoBusca).clear();
    cy.get(this.elementos.botaoBuscar).click();
  }

  validarResultadosDaBusca() {
    cy.get(this.elementos.tituloResultados)
      .should('be.visible')
      .and('contain.text', 'Searched Products');
  }

  validarProdutoEncontrado(produto) {
    cy.get(this.elementos.listaProdutos)
      .should('have.length.greaterThan', 0);

    cy.contains(this.elementos.nomeProduto, produto)
      .should('be.visible');
  }

  validarBuscaSemResultados() {
    cy.get(this.elementos.listaProdutos)
      .should('not.exist');
  }

  visualizarProduto(produto) {
    cy.contains(this.elementos.nomeProduto, produto)
      .closest('.product-image-wrapper')
      .find(this.elementos.botaoVisualizarProduto)
      .click();
  }

  validarDetalhesDoProduto() {
    cy.get(this.elementos.detalhesProduto)
      .should('be.visible')
      .and('contain.text', 'Category:')
      .and('contain.text', 'Availability:')
      .and('contain.text', 'Condition:')
      .and('contain.text', 'Brand:');

    cy.get('.product-information h2')
      .should('be.visible')
      .and('not.be.empty');

    cy.get('.product-information span span')
      .should('be.visible')
      .and('not.be.empty');
  }

  alterarQuantidade(quantidade) {
    cy.get(this.elementos.campoQuantidade)
      .clear()
      .type(String(quantidade));
  }

  adicionarAoCarrinho() {
    cy.get(this.elementos.botaoAdicionarCarrinho)
      .click();
  }

  validarProdutoAdicionado() {
    cy.get(this.elementos.modalCarrinho)
      .should('be.visible')
      .and('contain.text', 'Added!');
  }

  continuarComprando() {
    cy.get(this.elementos.botaoContinuarComprando)
      .click();
  }

  visualizarCarrinho() {
    cy.get(this.elementos.botaoVisualizarCarrinho)
      .click();
  }
}

export default new PaginaProdutos();
