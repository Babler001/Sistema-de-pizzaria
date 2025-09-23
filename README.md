# Sistema de Pizzaria

Este projeto é um *sistema de gerenciamento para pizzarias* desenvolvido em Node.js. Ele permite gerenciar clientes, registrar pedidos, gerar comprovantes e exibir relatórios de vendas de forma simples via terminal.

---

## Funcionalidades

### 1. Gerenciamento de Clientes
- Listar clientes cadastrados.
- Cadastrar novos clientes.
- Editar dados de clientes existentes.
- Excluir clientes.

### 2. Realização de Pedidos
- Selecionar pizzas, tamanhos e adicionais.
- Adicionar bebidas e sobremesas.
- Escolher forma de pagamento (Dinheiro, Cartão de Crédito, Cartão de Débito ou Pix).
- Visualizar resumo do pedido com total.
- Confirmar pedido e salvar automaticamente.

### 3. Geração de Comprovantes
- Criação de comprovantes de pedidos em arquivo .txt.
- Inclui data, cliente, itens, total e forma de pagamento.

### 4. Relatórios de Vendas
- Quantidade de pizzas vendidas no dia.
- Quantidade de pizzas vendidas no mês.

---

## Estrutura de Dados

Os dados são armazenados em arquivos JSON dentro da pasta data/:

- pizzas.json — lista de pizzas disponíveis
- tamanhos.json — lista de tamanhos de pizza
- adicionais.json — lista de adicionais
- bebidas.json — lista de bebidas
- sobremesas.json — lista de sobremesas
- clientes.json — lista de clientes cadastrados
- vendas.json — histórico de vendas realizadas

> O sistema carrega os dados destes arquivos ao iniciar e salva alterações automaticamente.

---

## Dependências

O projeto utiliza os seguintes pacotes npm:

- [readline-sync](https://www.npmjs.com/package/readline-sync) — para interações via terminal.
- [fs](https://nodejs.org/api/fs.html) — módulo nativo para manipulação de arquivos.
- [path](https://nodejs.org/api/path.html) — módulo nativo para gerenciar caminhos de arquivos.

Instale as dependências executando:

```bash
npm install readline-sync

## Como Executar

Siga os passos abaixo para executar o sistema de pizzaria:

1. **Clone o repositório**:

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DO_PROJETO>
