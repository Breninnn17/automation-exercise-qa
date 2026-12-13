/*
Boas práticas aplicadas
- Reutilização de dois Page Objects.
- Reutilização do comando personalizado cy.realizarLogin().
- Criação de uma função auxiliar para evitar duplicação de código.
- Validação de regras de negócio.
- Utilização de variáveis de ambiente para credenciais.
- Rastreabilidade com os cenários BDD.
*/

import paginaProdutos from '../pages/pagina-produtos';
import paginaCarrinho from '../pages/pagina-carrinho';

describe('Funcionalidade de carrinho de compras', () => {

  const produto1 = 'Blue Top';
  const produto2 = 'Men Tshirt';

  function adicionarProduto(produto, quantidade = 1) {
    paginaProdutos.acessar();
    paginaProdutos.visualizarProduto(produto);
    paginaProdutos.alterarQuantidade(quantidade);
    paginaProdutos.adicionarAoCarrinho();
    paginaProdutos.validarProdutoAdicionado();
    paginaProdutos.visualizarCarrinho();
  }

  it('CT020 - Deve adicionar um produto ao carrinho', () => {
    adicionarProduto(produto1);

    paginaCarrinho.validarProdutoNoCarrinho(produto1);
    paginaCarrinho.validarQuantidade(produto1, 1);
  });

  it('CT021 - Deve adicionar dois produtos diferentes ao carrinho', () => {
    adicionarProduto(produto1);
    adicionarProduto(produto2);

    paginaCarrinho.validarProdutoNoCarrinho(produto1);
    paginaCarrinho.validarProdutoNoCarrinho(produto2);
    paginaCarrinho.validarQuantidadeDeProdutos(2);
  });

  it('CT022 - Deve atualizar a quantidade ao adicionar o mesmo produto', () => {
    adicionarProduto(produto1);
    adicionarProduto(produto1);

    paginaCarrinho.validarQuantidade(produto1, 2);
    paginaCarrinho.validarQuantidadeDeProdutos(1);
  });

  it('CT023 - Deve calcular corretamente o valor total do produto', () => {
    adicionarProduto(produto1, 3);

    paginaCarrinho.validarQuantidade(produto1, 3);
    paginaCarrinho.validarPrecoTotal(produto1);
  });

  it('CT024 - Deve remover um produto do carrinho', () => {
    adicionarProduto(produto1);
    adicionarProduto(produto2);

    paginaCarrinho.removerProduto(produto1);

    paginaCarrinho.validarProdutoRemovido(produto1);
    paginaCarrinho.validarProdutoNoCarrinho(produto2);
    paginaCarrinho.validarQuantidadeDeProdutos(1);
  });

  it('CT025 - Deve remover todos os produtos do carrinho', () => {
    adicionarProduto(produto1);
    adicionarProduto(produto2);

    paginaCarrinho.removerProduto(produto1);
    paginaCarrinho.validarProdutoRemovido(produto1);

    paginaCarrinho.removerProduto(produto2);
    paginaCarrinho.validarCarrinhoVazio();
  });

  it('CT026 - Deve manter os produtos após navegar pelo site', () => {
    adicionarProduto(produto1);

    paginaProdutos.acessar();
    cy.visit('/');

    paginaCarrinho.acessar();

    paginaCarrinho.validarProdutoNoCarrinho(produto1);
    paginaCarrinho.validarQuantidade(produto1, 1);
  });

  it('CT027 - Deve manter os produtos no carrinho após realizar login', () => {
    const email = Cypress.env('EMAIL_USUARIO');
    const senha = Cypress.env('SENHA_USUARIO');

    expect(email, 'E-mail de teste')
      .to.be.a('string').and.not.be.empty;

    expect(senha, 'Senha de teste')
      .to.be.a('string').and.not.be.empty;

    adicionarProduto(produto1);

    cy.realizarLogin(email, senha);

    cy.contains('a', 'Logged in as')
      .should('be.visible');

    paginaCarrinho.acessar();
    paginaCarrinho.validarProdutoNoCarrinho(produto1);
  });

});
