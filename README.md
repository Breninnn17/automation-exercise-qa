
# Automation Exercise - Quality Assurance

Projeto de garantia de qualidade de um e-commerce, abrangendo planejamento de testes, validação de regras de negócio, testes funcionais, testes de API e automação dos fluxos críticos da aplicação.

## Objetivo do projeto

Avaliar a qualidade e a confiabilidade dos principais fluxos de um e-commerce, identificando possíveis falhas que possam comprometer a experiência do usuário e o processo de compra.

O projeto busca demonstrar competências em:

- Planejamento e estratégia de testes;
- Análise de riscos;
- Identificação de cenários críticos;
- Validação de regras de negócio;
- Testes positivos e negativos;
- Automação de testes Web e API;
- Integração contínua.

## Sistema testado

**Automation Exercise**

https://automationexercise.com/

Aplicação de e-commerce disponibilizada para práticas de testes de software, contemplando funcionalidades de autenticação, gerenciamento de usuários, catálogo de produtos, carrinho de compras e finalização de pedidos.

## Escopo dos testes

| Funcionalidade | Objetivo da validação |
|---|---|
| Cadastro | Validar a criação de contas e os campos obrigatórios |
| Login | Validar autenticação com credenciais válidas e inválidas |
| Logout | Validar o encerramento da sessão do usuário |
| Busca de produtos | Validar a consistência dos resultados apresentados |
| Detalhes do produto | Validar as informações e preços apresentados |
| Carrinho de compras | Validar adição, remoção e persistência dos produtos |
| Quantidade de produtos | Validar quantidades válidas e inválidas |
| Checkout | Validar a consistência das informações do pedido |
| Pagamento | Validar o fluxo de pagamento simulado |

## Estratégia de testes

A estratégia foi definida considerando os principais fluxos da aplicação, as regras de negócio e os possíveis impactos de falhas na experiência do usuário.

Foram utilizadas as seguintes abordagens:

- Testes funcionais;
- Testes End-to-End (E2E);
- Testes de API;
- Testes positivos e negativos;
- Particionamento de equivalência;
- Análise de valores limites;
- Validação de campos obrigatórios;
- Validação de regras de negócio;
- Validação de consistência de dados.

Os cenários foram documentados utilizando BDD (Behavior Driven Development), seguindo a estrutura Dado, Quando e Então.

A priorização proposta considera principalmente os fluxos que podem impedir uma compra, comprometer valores financeiros ou afetar a segurança da sessão do usuário.

## Riscos identificados

Durante o planejamento, foram considerados os seguintes riscos potenciais:

| Risco | Impacto no negócio | Nível de risco estimado |
|---|---|---|
| Cálculo incorreto do valor dos produtos | Prejuízo financeiro e cobranças incorretas | Alto |
| Falha na finalização da compra | Perda de vendas e abandono do carrinho | Alto |
| Aceitação de quantidades inválidas | Inconsistência nos pedidos | Alto |
| Falha no encerramento da sessão | Acesso indevido à conta do usuário | Alto |
| Divergência de preços entre páginas | Perda de confiança do consumidor | Alto |
| Perda de produtos adicionados ao carrinho | Abandono da compra | Médio |
| Cadastro com informações inválidas | Inconsistência na base de usuários | Médio |
| Resultados incorretos na busca | Dificuldade na localização de produtos | Médio |

Os riscos representam possíveis falhas levantadas durante o planejamento, não defeitos confirmados.

## Cobertura dos cenários

Foram elaborados 42 cenários funcionais em BDD, com rastreabilidade entre a documentação e os testes automatizados.

| Funcionalidade | Cenários |
|---|---:|
| Login | 6 |
| Cadastro | 6 |
| Busca de produtos | 5 |
| Detalhes do produto | 2 |
| Carrinho de compras | 8 |
| Quantidade de produtos | 5 |
| Checkout e pagamento | 7 |
| Logout | 3 |
| **Total** | **42** |

Além dos cenários funcionais, foram elaborados 16 cenários de testes de API utilizando Postman.

## Testes de API

Os testes de API foram estruturados para validar o comportamento dos serviços disponibilizados pela aplicação.

As principais validações incluem:

- Códigos de resposta HTTP;
- Códigos de resposta retornados no corpo da requisição;
- Estrutura das respostas;
- Mensagens de erro;
- Consistência dos dados retornados;
- Requisições com parâmetros válidos e inválidos;
- Criação, atualização e exclusão de usuários.

A collection está disponível em:

[Collection Postman](postman/testes-api-ecommerce.json)

## Automação de testes

A automação Web foi desenvolvida utilizando Cypress e JavaScript, com foco na organização, reutilização e manutenção do código.

A estrutura contempla:

- Page Object Model (POM);
- Comandos personalizados;
- Separação entre ações e validações;
- Geração dinâmica de dados de teste;
- Gerenciamento de credenciais por variáveis de ambiente;
- Rastreabilidade entre cenários BDD e testes automatizados;
- Captura de screenshots em caso de falha;
- Gravação de vídeos durante a execução;
- Pipeline de integração contínua com GitHub Actions.

## Tecnologias e ferramentas

| Ferramenta | Finalidade |
|---|---|
| Cypress | Automação de testes Web |
| JavaScript | Desenvolvimento dos testes automatizados |
| Postman | Testes de API |
| BDD | Documentação dos cenários |
| Node.js | Ambiente de execução |
| Git | Controle de versionamento |
| GitHub | Versionamento e documentação |
| GitHub Actions | Integração contínua |

## Bugs encontrados

Até o momento, não existem defeitos confirmados, pois os testes ainda não foram executados na aplicação.

Caso sejam identificadas falhas durante a execução, os defeitos deverão ser registrados considerando:

- Título e descrição do problema;
- Passos para reprodução;
- Resultado esperado;
- Resultado obtido;
- Severidade e prioridade;
- Impacto no usuário;
- Impacto no negócio;
- Evidências da falha.

## Estrutura do projeto

- [Plano de testes](docs/plano-de-testes.md)
- [Cenários de testes BDD](docs/cenarios-de-testes.md)
- [Collection Postman](postman/testes-api-ecommerce.json)
- `cypress/e2e`: testes automatizados;
- `cypress/pages`: Page Objects;
- `cypress/support`: comandos personalizados;
- `.github/workflows`: pipeline de testes.

## Como executar o projeto

### Pré-requisitos

- Node.js 22;
- npm;
- Git;
- Postman;
- Conta fictícia cadastrada na aplicação.

### Clonar o repositório

```bash
git clone https://github.com/Breninnn17/automation-exercise-qa.git
```

### Acessar o projeto

```bash
cd automation-exercise-qa
```

### Instalar as dependências

```bash
npm install
```

### Configurar as variáveis de ambiente

Copie o arquivo `cypress.env.example.json` e renomeie a cópia para `cypress.env.json`.

Preencha as informações de uma conta exclusiva de teste.

```json
{
  "NOME_USUARIO": "Seu nome de teste",
  "EMAIL_USUARIO": "usuario@exemplo.com",
  "SENHA_USUARIO": "SuaSenhaDeTeste"
}
```

O arquivo com as credenciais não deve ser publicado no repositório.

### Executar os testes automatizados

Executar todos os testes:

```bash
npm test
```

Abrir a interface do Cypress:

```bash
npm run teste:abrir
```

Executar utilizando o navegador Chrome:

```bash
npm run teste:chrome
```

### Executar os testes de API

Importe a collection disponível na pasta `postman` e execute os cenários na ordem apresentada.

Utilize exclusivamente dados fictícios.

### Executar pelo GitHub Actions

Configure os seguintes secrets no repositório:

- `NOME_USUARIO`
- `EMAIL_USUARIO`
- `SENHA_USUARIO`

Acesse a aba Actions e acione manualmente o workflow de testes automatizados.

A pipeline está configurada para armazenar screenshots e vídeos das execuções. Utilize uma conta exclusiva de teste, pois as evidências podem conter informações exibidas na interface.

## Resultados e indicadores

| Indicador | Resultado |
|---|---:|
| Cenários funcionais documentados | 42 |
| Cenários automatizados com Cypress | 42 |
| Cenários de API elaborados | 16 |
| Total de cenários implementados | 58 |
| Cobertura de automação dos cenários BDD | 100% |
| Testes executados | 0 |
| Defeitos confirmados | 0 |

A cobertura de automação representa a proporção dos cenários BDD que possuem implementação automatizada, não a cobertura total da aplicação.

Ainda não existem indicadores de aprovação ou reprovação dos testes.

## Status do projeto

- [x] Planejamento e estratégia de testes
- [x] Identificação de riscos potenciais
- [x] Documentação dos cenários em BDD
- [x] Implementação dos testes de API
- [x] Implementação da automação Web
- [x] Configuração do GitHub Actions

Os seletores, endpoints, regras de negócio esperadas e a pipeline ainda precisam ser validados em execução.

## Conclusão

O projeto demonstra uma abordagem de qualidade de software que vai além da automação de testes, considerando planejamento, análise de riscos, cobertura funcional, validação de regras de negócio e manutenção dos testes.

O foco está na prevenção de falhas que possam comprometer a experiência do consumidor e os resultados do negócio.

## Autor

**Breno Neves**

Analista de Qualidade de Software (QA)

GitHub: https://github.com/Breninnn17
