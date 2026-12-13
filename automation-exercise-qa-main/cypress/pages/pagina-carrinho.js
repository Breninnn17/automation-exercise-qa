class PaginaCarrinho {

  elementos = {
    listaProdutos: '#cart_info_table tbody tr',
    nomeProduto: '.cart_description h4 a',
    precoUnitario: '.cart_price p',
    quantidade: '.cart_quantity button',
    precoTotal: '.cart_total_price',
    botaoRemover: '.cart_quantity_delete',
    carrinhoVazio: '#empty_cart',
    botaoCheckout: '.check_out'
  };

  acessar() {
    cy.visit('/view_cart');
  }

  localizarProduto(produto) {
    return cy.contains(this.elementos.nomeProduto, produto)
      .closest('tr');
  }

  validarProdutoNoCarrinho(produto) {
    this.localizarProduto(produto)
      .should('be.visible');
  }

  validarQuantidade(produto, quantidade) {
    this.localizarProduto(produto)
      .find(this.elementos.quantidade)
      .should('have.text', String(quantidade));
  }

  converterPreco(valor) {
    return Number(valor.replace(/[^\d.]/g, ''));
  }

  validarPrecoTotal(produto) {
    this.localizarProduto(produto).then(($produto) => {

      const preco = this.converterPreco(
        $produto.find(this.elementos.precoUnitario).text()
      );

      const quantidade = Number(
        $produto.find(this.elementos.quantidade).text()
      );

      const total = this.converterPreco(
        $produto.find(this.elementos.precoTotal).text()
      );

      expect(preco, 'Preço unitário').to.be.greaterThan(0);
      expect(quantidade, 'Quantidade').to.be.greaterThan(0);

      expect(total, 'Valor total do produto')
        .to.equal(preco * quantidade);
    });
  }

  removerProduto(produto) {
    this.localizarProduto(produto)
      .find(this.elementos.botaoRemover)
      .click();
  }

  validarProdutoRemovido(produto) {
    cy.contains(this.elementos.nomeProduto, produto)
      .should('not.exist');
  }

  validarCarrinhoVazio() {
    cy.get(this.elementos.carrinhoVazio)
      .should('be.visible')
      .and('contain.text', 'Cart is empty!');

    cy.get(this.elementos.listaProdutos)
      .should('not.exist');
  }

  validarQuantidadeDeProdutos(quantidade) {
    cy.get(this.elementos.listaProdutos)
      .should('have.length', quantidade);
  }

  prosseguirParaCheckout() {
    cy.get(this.elementos.botaoCheckout)
      .click();
  }
}

export default new PaginaCarrinho();
