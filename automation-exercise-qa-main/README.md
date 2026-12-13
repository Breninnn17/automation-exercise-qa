# Automation Exercise - Projeto de QA

## Sobre o projeto

Este projeto tem como objetivo aplicar na prática os conhecimentos
de qualidade de software em um ambiente de e-commerce.

A proposta é explorar o sistema, identificar possíveis falhas,
documentar cenários de testes e automatizar os principais fluxos
da aplicação.

## Sistema testado

https://automationexercise.com/

## Tecnologias e ferramentas

- Cypress
- JavaScript
- Postman
- Git e GitHub
- GitHub Actions

## Funcionalidades que serão testadas

- Cadastro de usuários
- Login e logout
- Busca de produtos
- Detalhes do produto
- Adição de produtos ao carrinho
- Alteração de quantidade
- Remoção de produtos
- Checkout

## Etapas do projeto

- [x] Elaboração do plano de testes
- [x] Criação dos 42 cenários de testes em BDD
- [x] Criação da collection Postman com 16 cenários de API
- [x] Implementação de 42 cenários automatizados com Cypress
- [x] Configuração do GitHub Actions
- [ ] Execução dos testes e registro de evidências

## Estrutura do projeto

- [Plano de testes](docs/plano-de-testes.md)
- [Cenários de testes](docs/cenarios-de-testes.md)
- [Collection Postman](postman/testes-api-ecommerce.json)
- `cypress/e2e`: testes automatizados
- `cypress/pages`: Page Objects
- `cypress/support`: comandos personalizados
- `.github/workflows`: pipeline de testes

## Como executar os testes

É necessário ter Node.js 22, npm e uma conta fictícia cadastrada no sistema.

1. Clone o repositório e instale as dependências com `npm install`.
2. Copie `cypress.env.example.json` para `cypress.env.json` e preencha os dados da conta de teste. Não publique esse arquivo.
3. Execute `npm test` ou `npm run teste:abrir` para abrir a interface do Cypress. Para usar o Chrome, execute `npm run teste:chrome`.

Para os testes de API, importe a collection no Postman e execute os cenários na ordem apresentada. Utilize apenas dados fictícios.

Para executar pelo GitHub Actions, configure os secrets `NOME_USUARIO`, `EMAIL_USUARIO` e `SENHA_USUARIO` e acione o workflow manualmente na aba Actions. Utilize uma conta exclusiva de teste: vídeos e screenshots podem conter dados exibidos na interface.

## Status do projeto

Os cenários e a automação foram elaborados para fins de portfólio. Os testes ainda não foram executados no sistema. Os seletores, as regras de negócio esperadas e a pipeline precisam ser validados em execução. Não há resultados ou defeitos confirmados.

Breno Neves - Analista de Qualidade de Software (QA)
