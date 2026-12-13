# Cenários de Testes - Automation Exercise

## Objetivo

Documentar os cenários de testes das principais funcionalidades
do e-commerce, utilizando BDD para facilitar o entendimento
dos comportamentos esperados da aplicação.

## 1. Login

### CT001 - Login com dados válidos

Prioridade: Alta

Dado que possuo uma conta cadastrada
E estou na página de login
Quando informo um e-mail e uma senha válidos
E clico no botão de login
Então devo ser autenticado com sucesso
E visualizar meu nome de usuário na aplicação.

### CT002 - Login com senha incorreta

Prioridade: Alta

Dado que possuo uma conta cadastrada
E estou na página de login
Quando informo meu e-mail e uma senha incorreta
E clico no botão de login
Então devo visualizar uma mensagem de erro
E não devo ser autenticado.

### CT003 - Login sem informar a senha

Prioridade: Média

Dado que estou na página de login
Quando informo um e-mail válido
E deixo o campo de senha vazio
E clico no botão de login
Então o sistema deve impedir a autenticação
E indicar que a senha é obrigatória.

### CT004 - Login sem informar o e-mail

Prioridade: Média

Dado que estou na página de login
Quando informo uma senha
E deixo o campo de e-mail vazio
E clico no botão de login
Então o sistema deve impedir a autenticação
E indicar que o e-mail é obrigatório.

### CT005 - Login com formato de e-mail inválido

Prioridade: Média

Dado que estou na página de login
Quando informo um e-mail em formato inválido
E preencho o campo de senha
E clico no botão de login
Então o sistema deve impedir a autenticação
E indicar que o e-mail é inválido.

### CT006 - Login com usuário inexistente

Prioridade: Alta

Dado que estou na página de login
Quando informo um e-mail não cadastrado
E preencho o campo de senha
E clico no botão de login
Então devo visualizar uma mensagem de erro
E permanecer deslogado.

## 2. Cadastro de usuários

### CT007 - Cadastro com dados válidos

Prioridade: Alta

Dado que estou na página de cadastro
Quando informo um nome e um e-mail não cadastrado
E preencho todos os campos obrigatórios
E confirmo o cadastro
Então minha conta deve ser criada com sucesso.

### CT008 - Cadastro com e-mail já existente

Prioridade: Alta

Dado que existe uma conta cadastrada
Quando tento realizar um novo cadastro com o mesmo e-mail
Então devo visualizar uma mensagem de erro
E o sistema não deve criar uma conta duplicada.

### CT009 - Cadastro sem informar o nome

Prioridade: Média

Dado que estou na página de cadastro
Quando informo um e-mail válido
E deixo o campo de nome vazio
E tento prosseguir
Então o sistema deve impedir o avanço do cadastro.

### CT010 - Cadastro sem informar o e-mail

Prioridade: Média

Dado que estou na página de cadastro
Quando informo meu nome
E deixo o campo de e-mail vazio
E tento prosseguir
Então o sistema deve indicar que o e-mail é obrigatório.

### CT011 - Cadastro com e-mail inválido

Prioridade: Média

Dado que estou na página de cadastro
Quando informo meu nome e um e-mail em formato inválido
E tento prosseguir
Então o sistema deve impedir o avanço do cadastro.

### CT012 - Cadastro sem preencher campos obrigatórios

Prioridade: Alta

Dado que iniciei o cadastro de uma nova conta
Quando deixo um ou mais campos obrigatórios vazios
E tento finalizar o cadastro
Então o sistema deve impedir a criação da conta
E indicar os campos que precisam ser preenchidos.

## 3. Busca de produtos

### CT013 - Buscar um produto existente

Prioridade: Alta

Dado que estou na página de produtos
Quando realizo uma busca por um produto existente
Então devo visualizar produtos relacionados à busca.

### CT014 - Buscar um produto inexistente

Prioridade: Média

Dado que estou na página de produtos
Quando realizo uma busca por um produto inexistente
Então nenhum produto incompatível com a busca deve ser exibido.

### CT015 - Buscar utilizando parte do nome do produto

Prioridade: Média

Dado que estou na página de produtos
Quando realizo uma busca utilizando parte do nome de um produto
Então devo visualizar produtos correspondentes ao termo informado.

### CT016 - Buscar sem informar um produto

Prioridade: Média

Dado que estou na página de produtos
Quando deixo o campo de busca vazio
E clico no botão de pesquisa
Então a aplicação deve permanecer funcional
E não apresentar erros inesperados.

### CT017 - Buscar utilizando caracteres especiais

Prioridade: Baixa

Dado que estou na página de produtos
Quando realizo uma busca utilizando caracteres especiais
Então a aplicação deve processar a busca sem apresentar erros
E não deve exibir produtos incompatíveis com o termo informado.

## 4. Detalhes do produto

### CT018 - Visualizar detalhes de um produto

Prioridade: Alta

Dado que estou na página de produtos
Quando seleciono a opção de visualizar um produto
Então devo visualizar seu nome, preço, categoria,
disponibilidade, condição e marca.

### CT019 - Validar o preço do produto

Prioridade: Alta

Dado que estou visualizando a listagem de produtos
Quando acesso os detalhes de um produto
Então o preço apresentado deve ser igual ao preço da listagem.

## 5. Carrinho de compras

### CT020 - Adicionar um produto ao carrinho

Prioridade: Alta

Dado que estou na página de produtos
Quando adiciono um produto ao carrinho
E acesso o carrinho de compras
Então devo visualizar o produto adicionado
Com seu nome, preço e quantidade corretos.

### CT021 - Adicionar produtos diferentes ao carrinho

Prioridade: Alta

Dado que estou na página de produtos
Quando adiciono dois produtos diferentes ao carrinho
E acesso o carrinho de compras
Então ambos os produtos devem ser exibidos corretamente.

### CT022 - Adicionar o mesmo produto mais de uma vez

Prioridade: Alta

Dado que possuo um produto no carrinho
Quando adiciono novamente o mesmo produto
Então o carrinho deve representar corretamente a quantidade total
E o valor correspondente ao produto.

### CT023 - Validar o valor total de um produto

Prioridade: Alta

Dado que possuo um produto com quantidade superior a um no carrinho
Quando visualizo o valor total do produto
Então o valor deve corresponder ao preço unitário
multiplicado pela quantidade.

### CT024 - Remover um produto do carrinho

Prioridade: Alta

Dado que possuo um produto no carrinho
Quando seleciono a opção de remover o produto
Então o produto não deve mais ser exibido no carrinho.

### CT025 - Remover todos os produtos do carrinho

Prioridade: Média

Dado que possuo vários produtos no carrinho
Quando removo todos os produtos
Então o carrinho deve ficar vazio
E não deve apresentar valores referentes aos produtos removidos.

### CT026 - Validar persistência do carrinho durante a navegação

Prioridade: Alta

Dado que possuo produtos no carrinho
Quando navego para outra página da aplicação
E retorno ao carrinho
Então os produtos adicionados devem permanecer disponíveis.

### CT027 - Validar persistência do carrinho após login

Prioridade: Alta

Dado que estou deslogado
E possuo produtos no carrinho
Quando realizo login com uma conta válida
E retorno ao carrinho
Então os produtos adicionados devem permanecer disponíveis.

## 6. Quantidade de produtos

### CT028 - Adicionar um produto com quantidade superior a um

Prioridade: Alta

Dado que estou na página de detalhes de um produto
Quando altero a quantidade para três unidades
E adiciono o produto ao carrinho
Então o carrinho deve apresentar três unidades do produto
E calcular corretamente seu valor total.

### CT029 - Adicionar um produto com quantidade zero

Prioridade: Alta

Dado que estou na página de detalhes de um produto
Quando informo a quantidade zero
E tento adicionar o produto ao carrinho
Então o sistema não deve adicionar um produto com quantidade zero.

### CT030 - Adicionar um produto com quantidade negativa

Prioridade: Alta

Dado que estou na página de detalhes de um produto
Quando informo uma quantidade negativa
E tento adicionar o produto ao carrinho
Então o sistema deve impedir a inclusão da quantidade inválida.

### CT031 - Adicionar um produto com quantidade decimal

Prioridade: Média

Dado que estou na página de detalhes de um produto
Quando informo uma quantidade decimal
E tento adicionar o produto ao carrinho
Então o sistema não deve aceitar uma quantidade fracionada.

### CT032 - Adicionar um produto com quantidade vazia

Prioridade: Média

Dado que estou na página de detalhes de um produto
Quando removo o valor do campo de quantidade
E tento adicionar o produto ao carrinho
Então o sistema deve impedir uma quantidade inválida
Ou utilizar uma quantidade padrão válida.

## 7. Checkout

### CT033 - Realizar checkout com usuário autenticado

Prioridade: Alta

Dado que estou autenticado na aplicação
E possuo produtos no carrinho
Quando seleciono a opção de finalizar a compra
Então devo acessar a página de checkout
E visualizar os dados do pedido.

### CT034 - Realizar checkout sem estar autenticado

Prioridade: Alta

Dado que estou deslogado
E possuo produtos no carrinho
Quando tento finalizar a compra
Então o sistema deve solicitar login ou cadastro.

### CT035 - Validar endereço de entrega

Prioridade: Alta

Dado que estou autenticado
E possuo um endereço cadastrado
Quando acesso a página de checkout
Então o endereço de entrega deve corresponder
aos dados cadastrados na minha conta.

### CT036 - Validar os produtos e valores do pedido

Prioridade: Alta

Dado que possuo produtos no carrinho
E estou autenticado
Quando acesso a página de checkout
Então os produtos, quantidades e valores devem corresponder
aos dados apresentados no carrinho.

### CT037 - Finalizar pedido com dados de pagamento válidos

Prioridade: Alta

Dado que estou na etapa de pagamento
Quando preencho os campos com dados fictícios válidos
E confirmo o pagamento simulado
Então devo visualizar a confirmação do pedido.

### CT038 - Finalizar pedido sem preencher dados de pagamento

Prioridade: Alta

Dado que estou na etapa de pagamento
Quando deixo os campos obrigatórios vazios
E tento confirmar o pagamento
Então o sistema deve impedir a finalização do pedido.

### CT039 - Finalizar pedido com dados de pagamento inválidos

Prioridade: Alta

Dado que estou na etapa de pagamento
Quando informo dados fictícios em formatos inválidos
E tento confirmar o pagamento
Então o sistema deve impedir a finalização do pedido.

## 8. Logout

### CT040 - Realizar logout com sucesso

Prioridade: Alta

Dado que estou autenticado na aplicação
Quando seleciono a opção de logout
Então minha sessão deve ser encerrada
E devo ser direcionado para a página de login.

### CT041 - Retornar à página anterior após logout

Prioridade: Alta

Dado que realizei logout da aplicação
Quando retorno à página anterior pelo navegador
E atualizo a página
Então não devo recuperar minha sessão autenticada.

### CT042 - Realizar login novamente após logout

Prioridade: Média

Dado que realizei logout da aplicação
Quando informo novamente minhas credenciais válidas
E clico no botão de login
Então devo ser autenticado com sucesso.

## Resumo dos cenários

| Funcionalidade | Quantidade |
|---|---:|
| Login | 6 |
| Cadastro | 6 |
| Busca de produtos | 5 |
| Detalhes do produto | 2 |
| Carrinho de compras | 8 |
| Quantidade de produtos | 5 |
| Checkout | 7 |
| Logout | 3 |
| Total | 42 |

.

Os resultados serão registrados após a execução dos testes,
incluindo evidências e possíveis defeitos encontrados.
