class PaginaCheckout {

  elementos = {
    enderecoEntrega: '#address_delivery',
    enderecoCobranca: '#address_invoice',
    listaProdutos: '#cart_info_table tbody tr',
    nomeProduto: '.cart_description h4 a',
    precoUnitario: '.cart_price p',
    quantidade: '.cart_quantity button',
    precoTotal: '.cart_total_price',
    campoComentario: 'textarea[name="message"]',
    botaoRealizarPedido: 'a[href="/payment"]',
    modalLogin: '#checkoutModal',
    linkLogin: '#checkoutModal a[href="/login"]',
    nomeCartao: '[data-qa="name-on-card"]',
    numeroCartao: '[data-qa="card-number"]',
    codigoSeguranca: '[data-qa="cvc"]',
    mesValidade: '[data-qa="expiry-month"]',
    anoValidade: '[data-qa="expiry-year"]',
    botaoConfirmarPagamento: '[data-qa="pay-button"]',
    mensagemPedidoConfirmado: '[data-qa="order-placed"]'
  };

  validarPaginaCheckout() {
    cy.url().should('include', '/checkout');

    cy.get(this.elementos.enderecoEntrega)
      .should('be.visible');
  }

  validarLoginObrigatorio() {
    cy.get(this.elementos.modalLogin)
      .should('be.visible');

    cy.get(this.elementos.linkLogin)
      .should('be.visible');
  }

  validarEnderecoEntrega(endereco) {
    cy.get(this.elementos.enderecoEntrega)
      .should('be.visible')
      .and('contain.text', endereco);
  }

  validarEnderecoCobranca(endereco) {
    cy.get(this.elementos.enderecoCobranca)
      .should('be.visible')
      .and('contain.text', endereco);
  }

  validarProdutoNoPedido(produto, quantidade, preco, total) {
    cy.contains(this.elementos.nomeProduto, produto)
      .closest('tr')
      .within(() => {

        cy.get(this.elementos.quantidade)
          .should('have.text', String(quantidade));

        cy.get(this.elementos.precoUnitario)
          .should('have.text', preco);

        cy.get(this.elementos.precoTotal)
          .should('have.text', total);
      });
  }

  adicionarComentario(comentario) {
    cy.get(this.elementos.campoComentario)
      .clear()
      .type(comentario);
  }

  realizarPedido() {
    cy.get(this.elementos.botaoRealizarPedido)
      .click();

    cy.url().should('include', '/payment');
  }

  preencherDadosPagamento(cartao) {
    cy.get(this.elementos.nomeCartao)
      .type(cartao.nome);

    cy.get(this.elementos.numeroCartao)
      .type(cartao.numero, { log: false });

    cy.get(this.elementos.codigoSeguranca)
      .type(cartao.cvc, { log: false });

    cy.get(this.elementos.mesValidade)
      .type(cartao.mes);

    cy.get(this.elementos.anoValidade)
      .type(cartao.ano);
  }

  confirmarPagamento() {
    cy.get(this.elementos.botaoConfirmarPagamento)
      .click();
  }

  validarPagamentoComSucesso() {
    cy.get(this.elementos.mensagemPedidoConfirmado)
      .should('be.visible')
      .and('contain.text', 'Order Placed!');
  }

  validarCampoObrigatorio(campo) {
    cy.get(campo).should(($campo) => {
      expect($campo[0].validity.valueMissing)
        .to.equal(true);
    });
  }

  validarPagamentoNaoRealizado() {
    cy.location('pathname')
      .should('equal', '/payment');

    cy.get(this.elementos.mensagemPedidoConfirmado)
      .should('not.exist');
  }
}

export default new PaginaCheckout();
