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
git clone <https://github.com/Babler001/Sistema-de-pizzaria.git>
cd <Sistema-de-pizzaria>

Crie a pasta data/ na raiz do projeto e os arquivos JSON necessários:

data/
├─ pizzas.json
├─ tamanhos.json
├─ adicionais.json
├─ bebidas.json
├─ sobremesas.json
├─ clientes.json
└─ vendas.json
Inicialize os arquivos JSON com [] se desejar começar vazio:

2. Executando o Sistema

Rode o programa via Node.js:

node index.js

O menu principal será exibido no terminal.

3. Interagindo com o Sistema

Fazer um Novo Pedido: selecionar cliente, pizzas, adicionais, bebidas, sobremesas e forma de pagamento.

Gerenciar Clientes: listar, cadastrar, editar ou excluir clientes.

Ver Relatórios de Vendas: quantidade de pizzas vendidas no dia e no mês.

Sair do Sistema: encerra a execução.

Siga as instruções exibidas no terminal.

4. Comprovantes e Relatórios

Comprovantes são gerados como arquivos .txt na raiz do projeto, com o formato:
comprovante_<nome_cliente>_<timestamp>.txt

Relatórios de vendas são exibidos diretamente no terminal.

pizzaria/
│
├─ data/
│   ├─ pizzas.json
│   ├─ tamanhos.json
│   ├─ adicionais.json
│   ├─ bebidas.json
│   ├─ sobremesas.json
│   ├─ clientes.json
│   └─ vendas.json
│
├─ index.js
└─ README.md

