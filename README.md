

# Sistema de Gerenciamento de Pizzaria (CLI)

Este é um sistema de gerenciamento de pizzaria simples, baseado em interface de linha de comando (CLI), desenvolvido em Node.js e TypeScript. Ele permite o cadastro de clientes, realização de pedidos completos, e a geração de relatórios básicos de vendas.


    ``` 
    Matheus Babler Silva - 2506053
    Eduardo Padilha Escuer - 2500241 
    Gabriel Canuto Prestes - 2505604
    Gustavo Facioni - 2506276
    Pedro Henrique Mileiro Tonhon - 2507542
 
    ```

## Funcionalidades

O sistema é dividido em três módulos principais acessíveis através de um menu:

### 1\. Realizar Novo Pedido

  - Permite selecionar um cliente já cadastrado.
  - Montagem de um pedido customizado, permitindo adicionar:
      - Pizzas (com seleção de sabor).
      - Tamanho da pizza (com custo adicional).
      - Adicionais (como borda, queijo extra, etc.).
      - Bebidas.
      - Sobremesas.
  - Cálculo automático do valor total do pedido.
  - Seleção da forma de pagamento (Dinheiro, Cartão de Crédito, Débito, Pix).
  - Confirmação e salvamento do pedido no histórico de vendas (`vendas.json`).
  - Geração de um comprovante em arquivo de texto (`.txt`) após a confirmação da venda.

### 2\. Gerenciar Clientes (CRUD)

  - **Listar Clientes**: Exibe todos os clientes cadastrados com ID, nome, endereço e telefone.
  - **Cadastrar Novo Cliente**: Solicita nome, endereço e telefone e salva um novo cliente com um ID único.
  - **Editar Cliente**: Permite selecionar um cliente pelo ID e atualizar seu nome, endereço e/telefone.
  - **Excluir Cliente**: Permite selecionar um cliente pelo ID e removê-lo do cadastro.

### 3\. Ver Relatórios de Vendas

  - Exibe um relatório simples contendo:
      - Total de pizzas vendidas no dia.
      - Total de pizzas vendidas no mês.

### Outras Funcionalidades

  - **Persistência de Dados**: Todas as informações (cardápio, clientes, vendas) são carregadas e salvas em arquivos JSON localizados na pasta `data/`.
  - **Interface Interativa**: Utiliza `readline-sync` para criar menus e solicitar entradas do usuário de forma síncrona no console.

## Dependências

Para executar este projeto, você precisará das seguintes dependências:

  - **Node.js**: (Recomendado v16 ou superior)
  - **TypeScript**: Para transpilar o código `.ts` para `.js`.
  - **ts-node** (Recomendado): Para executar o código TypeScript diretamente.
  - **`readline-sync`**: Para a interface de linha de comando interativa.

## Instalação

1.  **Clone o repositório** (ou salve o arquivo em um diretório):

    ```bash
    # Exemplo se fosse um repositório
    git clone https://github.com/Babler001/Sistema-de-pizzaria.git>
    cd <Sistema-de-pizzaria>
    ```

2.  **Instale as dependências** do Node.js:

    ```bash
    npm install typescript ts-node readline-sync @types/node @types/readline-sync --save-dev
    ```

3.  **Crie o arquivo `tsconfig.json`** (se ainda não existir) para configurar o TypeScript. Um exemplo mínimo seria:

    ```json
    {
      "compilerOptions": {
        "target": "es6",
        "module": "commonjs",
        "outDir": "./dist",
        "strict": true,
        "esModuleInterop": true
      }
    }
    ```

## Estrutura de Arquivos

O programa espera uma estrutura de pastas específica para carregar os dados. Você **deve** criar uma pasta `data` no mesmo nível do seu arquivo TypeScript (ex: `index.ts`) e popular os arquivos JSON.

```
seu-projeto/
├── data/
│   ├── pizzas.json
│   ├── tamanhos.json
│   ├── adicionais.json
│   ├── bebidas.json
│   ├── sobremesas.json
│   ├── clientes.json
│   └── vendas.json
├── index.ts        (ou o nome do seu arquivo .ts)
├── package.json
└── tsconfig.json
```

### Arquivos de Dados (`.json`)

Você precisa criar e popular os arquivos na pasta `data/` para que o programa funcione. A estrutura dos objetos dentro dos arrays JSON deve seguir as interfaces definidas no código TypeScript (`Item`, `Cliente`, `Venda`).

  - **`pizzas.json`, `tamanhos.json`, `adicionais.json`, `bebidas.json`, `sobremesas.json`**: Estes arquivos contêm os itens do cardápio. Cada item deve ser um objeto com as chaves `nome` (string) e `preco` (number), conforme a interface `Item`.

  - **`clientes.json`**: Armazena a lista de clientes. Pode ser iniciado com um array vazio (`[]`). A estrutura de cada cliente deve seguir a interface `Cliente`.

  - **`vendas.json`**: Armazena o histórico de vendas. Pode ser iniciado com um array vazio (`[]`). A estrutura de cada venda deve seguir a interface `Venda`.

## Como Executar

(Assumindo que seu arquivo principal se chame `index.ts`)

### Opção 1: Usando `ts-node` (Recomendado para desenvolvimento)

Execute o comando abaixo no seu terminal. O `ts-node` compila e executa o arquivo em memória.

```bash
npx ts-node index.ts
```

### Opção 2: Compilando para JavaScript

1.  **Compile** o arquivo TypeScript para JavaScript:

    ```bash
    npx tsc index.ts
    ```

    Isso criará um arquivo `index.js` (e um `index.js.map`, dependendo da sua configuração).

2.  **Execute** o arquivo JavaScript gerado com o Node.js:

    ```bash
    node index.js
    ```

Após a execução, o menu principal aparecerá no console, e você poderá começar a usar o sistema. Os comprovantes (`.txt`) e as atualizações dos arquivos `.json` serão salvos no diretório raiz do projeto (ou na pasta `data/` para os JSONs).
