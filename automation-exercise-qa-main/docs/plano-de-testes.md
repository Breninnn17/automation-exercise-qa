# Plano de Testes - Automation Exercise

## 1. Objetivo

Validar as principais funcionalidades do e-commerce,
identificar possíveis falhas e verificar se os fluxos
funcionam conforme o esperado.

## 2. Ambiente de testes

- Aplicação: Automation Exercise
- URL: https://automationexercise.com/
- Navegador: Google Chrome
- Sistema operacional: Windows

## 3. Escopo

- Cadastro de usuários
- Login e logout
- Busca de produtos
- Detalhes dos produtos
- Adição de produtos ao carrinho
- Alteração de quantidade
- Remoção de produtos
- Checkout e pagamento simulado
- Validação das APIs

## 4. Fora do escopo

- Testes de carga e desempenho
- Testes avançados de segurança
- Aplicativos mobile nativos
- Pagamentos com dados reais

## 5. Tipos de testes

- Testes funcionais
- Testes exploratórios
- Testes positivos e negativos
- Testes de regressão
- Testes de API
- Testes automatizados E2E

## 6. Riscos potenciais

- Falhas no cadastro e na autenticação.
- Cadastro de usuários duplicados.
- Valores incorretos no carrinho.
- Aceitação de quantidades inválidas.
- Perda de produtos durante a navegação.
- Falhas na finalização do pedido.
- Respostas inconsistentes das APIs.

## 7. Critérios de entrada

- Ambiente disponível para testes.
- Funcionalidades mapeadas.
- Massa de testes preparada.
- Cenários de testes documentados.

## 8. Critérios de saída

- Todos os cenários críticos executados.
- Resultados e evidências documentados.
- Defeitos encontrados registrados.
- Nenhum defeito crítico em aberto para aprovação.
- Testes automatizados dos fluxos prioritários executados.

## 9. Ferramentas

- Cypress: automação de testes web.
- Postman: testes de API.
- GitHub Issues: registro de defeitos.
- GitHub Actions: execução contínua dos testes.

## 10. Estratégia de testes

Os testes serão iniciados de forma manual e exploratória,
com foco no entendimento das funcionalidades e regras
de negócio.

Após essa etapa, os fluxos mais importantes serão
automatizados, considerando o impacto de possíveis falhas
na experiência do usuário.

A automação será integrada ao GitHub Actions para
auxiliar na execução dos testes de regressão.
