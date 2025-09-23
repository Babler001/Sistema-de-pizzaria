"use strict";
const readlineSync = require("readline-sync");
const fs = require("fs");
const path = require("path");

// ================= CARREGAMENTO DE DADOS =================

function carregarDados(nomeArquivo) {
    const caminho = path.join(__dirname, 'data', nomeArquivo);

    try {
        if (fs.existsSync(caminho)) {
            const dados = fs.readFileSync(caminho, 'utf-8');
            return JSON.parse(dados);
        }
    } catch (error) {
        console.error(`Erro ao carregar o arquivo ${nomeArquivo}:`, error);
    }
    return [];
}

const pizzas = carregarDados('pizzas.json');
const tamanhos = carregarDados('tamanhos.json');
const adicionais = carregarDados('adicionais.json');
const bebidas = carregarDados('bebidas.json');
const sobremesas = carregarDados('sobremesas.json');
let clientes = carregarDados('clientes.json');
let vendas = carregarDados('vendas.json');

// ================= FUNÇÕES DE PERSISTÊNCIA =================

function salvarDados(nomeArquivo, dados) {
    const caminho = path.join(__dirname, 'data', nomeArquivo);
    try {
        fs.writeFileSync(caminho, JSON.stringify(dados, null, 2));
    } catch (error) {
        console.error(`Erro ao salvar o arquivo ${nomeArquivo}:`, error);
    }
}

// ================= GERENCIAMENTO DE CLIENTES =================

function listarClientes() {
    console.log("\n--- Lista de Clientes Cadastrados ---");
    if (clientes.length === 0) {
        console.log("Nenhum cliente cadastrado.");
        return;
    }
    clientes.forEach(cliente => {
        console.log(`ID: ${cliente.id} | Nome: ${cliente.nome} | Endereço: ${cliente.endereco} | Telefone: ${cliente.telefone}`);
    });
}

function cadastrarCliente() {
    console.log("\n--- Cadastro de Novo Cliente ---");
    const nome = readlineSync.question("Digite o nome do cliente: ");
    const endereco = readlineSync.question("Digite o endereco do cliente: ");
    const telefone = readlineSync.question("Digite o telefone do cliente: ");

    const novoId = clientes.length > 0 ? Math.max(...clientes.map(c => c.id)) + 1 : 1;
    const novoCliente = { id: novoId, nome, endereco, telefone };
    clientes.push(novoCliente);
    salvarDados('clientes.json', clientes);

    console.log(`\n✅ Cliente "${nome}" cadastrado com sucesso! ID: ${novoId}`);
}

function editarCliente() {
    listarClientes();
    const id = readlineSync.questionInt("Digite o ID do cliente que deseja editar: ");
    const cliente = clientes.find(c => c.id === id);

    if (!cliente) {
        console.log("❌ Cliente não encontrado.");
        return;
    }

    console.log("\n--- Editando Cliente ---");
    const novoNome = readlineSync.question(`Novo nome (${cliente.nome}): `, { defaultInput: cliente.nome });
    const novoEndereco = readlineSync.question(`Novo endereço (${cliente.endereco}): `, { defaultInput: cliente.endereco });
    const novoTelefone = readlineSync.question(`Novo telefone (${cliente.telefone}): `, { defaultInput: cliente.telefone });

    cliente.nome = novoNome || cliente.nome;
    cliente.endereco = novoEndereco || cliente.endereco;
    cliente.telefone = novoTelefone || cliente.telefone;

    salvarDados('clientes.json', clientes);
    console.log("✅ Cliente atualizado com sucesso!");
}

function excluirCliente() {
    listarClientes();
    const id = readlineSync.questionInt("Digite o ID do cliente que deseja excluir: ");
    const index = clientes.findIndex(c => c.id === id);

    if (index === -1) {
        console.log("❌ Cliente não encontrado.");
        return;
    }

    const confirmar = readlineSync.question(`Tem certeza que deseja excluir o cliente "${clientes[index].nome}"? (s/n): `);
    if (confirmar.toLowerCase() === 's') {
        clientes.splice(index, 1);
        salvarDados('clientes.json', clientes);
        console.log("✅ Cliente excluído com sucesso!");
    } else {
        console.log("Operação cancelada.");
    }
}

function menuGerenciarClientes() {
    while (true) {
        console.log("\n--- Gerenciar Clientes ---");
        console.log("1. Listar Clientes");
        console.log("2. Cadastrar Novo Cliente");
        console.log("3. Editar Cliente");
        console.log("4. Excluir Cliente");
        console.log("0. Voltar ao Menu Principal");
        
        const opcao = readlineSync.question("Escolha uma opcao: ");
        switch (opcao) {
            case '1':
                listarClientes();
                break;
            case '2':
                cadastrarCliente();
                break;
            case '3':
                editarCliente();
                break;
            case '4':
                excluirCliente();
                break;
            case '0':
                return;
            default:
                console.log("❌ Opção inválida. Tente novamente.");
        }
    }
}

// ================= SELEÇÃO DE ITENS =================

function selecionarItem(lista, titulo) {
    console.log(`\n--- ${titulo} ---`);
    lista.forEach((item, index) => {
        console.log(`${index + 1}. ${item.nome} - R$${item.preco.toFixed(2)}`);
    });
    console.log("0. Concluir / Voltar");

    const escolha = readlineSync.questionInt("Escolha o numero do item: ") - 1;
    if (escolha >= 0 && escolha < lista.length) {
        return Object.assign({}, lista[escolha]);
    }
    return null;
}

function selecionarBebidas() {
    const selecionadas = [];
    while (true) {
        const bebida = selecionarItem(bebidas, "Bebidas Disponíveis");
        if (!bebida) break;

        selecionadas.push(bebida);

        const continuar = readlineSync.question("Deseja adicionar outra bebida? (s/n): ").toLowerCase();
        if (continuar !== "s") break;
    }
    return selecionadas;
}

function selecionarSobremesas() {
    const selecionadas = [];
    while (true) {
        const sobremesa = selecionarItem(sobremesas, "Sobremesas Disponíveis");
        if (!sobremesa) break;

        selecionadas.push(sobremesa);

        const continuar = readlineSync.question("Deseja adicionar outra sobremesa? (s/n): ").toLowerCase();
        if (continuar !== "s") break;
    }
    return selecionadas;
}

function selecionarPagamento() {
    console.log("\n--- Formas de Pagamento ---");
    console.log("1 - Dinheiro");
    console.log("2 - Cartão de Crédito");
    console.log("3 - Cartão de Débito");
    console.log("4 - Pix");

    const opcao = readlineSync.question("Escolha a forma de pagamento: ");
    switch (opcao) {
        case '1': return "Dinheiro";
        case '2': return "Cartão de Crédito";
        case '3': return "Cartão de Débito";
        case '4': return "Pix";
        default:
            console.log("❌ Opção inválida. Usando Dinheiro como padrão.");
            return "Dinheiro";
    }
}

// ================= REALIZAR PEDIDO =================

function realizarPedido() {
    console.log("\n--- Iniciando Novo Pedido ---");
    listarClientes();
    const idCliente = readlineSync.questionInt("Digite o ID do cliente para este pedido: ");
    const clienteSelecionado = clientes.find(c => c.id === idCliente);

    if (!clienteSelecionado) {
        console.log("❌ Cliente não encontrado. O pedido foi cancelado.");
        return;
    }

    console.log(`Cliente selecionado: ${clienteSelecionado.nome}`);
    
    const pedido = [];
    let total = 0;

    while (true) {
        const pizzaSelecionada = selecionarItem(pizzas, "Pizzas Disponíveis");
        if (!pizzaSelecionada) break;

        const pizzaParaPedido = pizzaSelecionada;
        const tamanho = selecionarItem(tamanhos, "Tamanhos");
        if (tamanho) pizzaParaPedido.tamanho = tamanho;

        pizzaParaPedido.adicionais = [];
        while (true) {
            const resp = readlineSync.question("Deseja adicionar um item extra (borda, queijo, etc)? (s/n): ").toLowerCase();
            if (resp !== "s") break;

            const adicional = selecionarItem(adicionais, "Adicionais");
            if (adicional) pizzaParaPedido.adicionais.push(adicional);
            else break;
        }

        pedido.push(pizzaParaPedido);

        const continuarPizza = readlineSync.question("Deseja pedir outra pizza? (s/n): ").toLowerCase();
        if (continuarPizza !== "s") break;
    }

    const bebidasSelecionadas = selecionarBebidas();
    pedido.push(...bebidasSelecionadas);

    const sobremesasSelecionadas = selecionarSobremesas();
    pedido.push(...sobremesasSelecionadas);

    const formaPagamento = selecionarPagamento();

    console.log("\n--- Resumo do Pedido ---");
    pedido.forEach(item => {
        let subtotal = item.preco;
        let descricao = `- ${item.nome}`;
        if (item.tamanho) {
            subtotal += item.tamanho.preco;
            descricao += ` (${item.tamanho.nome})`;
        }
        if (item.adicionais && item.adicionais.length > 0) {
            const custoAdicionais = item.adicionais.reduce((soma, ad) => soma + ad.preco, 0);
            subtotal += custoAdicionais;
            descricao += ` + Adicionais: ${item.adicionais.map(a => a.nome).join(', ')}`;
        }
        console.log(`${descricao} - R$${subtotal.toFixed(2)}`);
        total += subtotal;
    });

    console.log(`\nTOTAL DO PEDIDO: R$${total.toFixed(2)}`);
    console.log(`Forma de pagamento escolhida: ${formaPagamento}`);

    const confirmar = readlineSync.question("Confirmar pedido? (s/n): ").toLowerCase();
    if (confirmar === "s") {
        const venda = {
            data: new Date().toISOString(),
            clienteId: clienteSelecionado.id,
            clienteNome: clienteSelecionado.nome,
            clienteEndereco: clienteSelecionado.endereco,
            clienteTelefone: clienteSelecionado.telefone,
            pedido: pedido,
            total: total,
            pagamento: formaPagamento
        };
        vendas.push(venda);
        salvarDados('vendas.json', vendas);

        console.log("\n✅ Pedido confirmado e salvo com sucesso!");
        gerarComprovante(venda);
    } else {
        console.log("\nPedido cancelado.");
    }
}

// ================= COMPROVANTE =================

function gerarComprovante(venda) {
    const nomeArquivo = `comprovante_${venda.clienteNome.replace(/\s+/g, '_')}_${new Date().getTime()}.txt`;
    let conteudo = `--- COMPROVANTE DE COMPRA ---\n\n`;
    conteudo += `Data: ${new Date(venda.data).toLocaleString('pt-BR')}\n`;
    conteudo += `Cliente: ${venda.clienteNome}\n`;
    conteudo += `Endereço: ${venda.clienteEndereco}\n`;
    conteudo += `Telefone: ${venda.clienteTelefone}\n`;
    conteudo += `\n--- Itens ---\n`;

    venda.pedido.forEach(item => {
        let linha = `- ${item.nome}`;
        if (item.tamanho) linha += ` (${item.tamanho.nome})`;
        if (item.adicionais && item.adicionais.length > 0) {
            linha += ` + Adicionais: ${item.adicionais.map(a => a.nome).join(', ')}`;
        }
        linha += ` - R$${item.preco.toFixed(2)}`;
        if (item.tamanho) linha += ` + R$${item.tamanho.preco.toFixed(2)}`;
        if (item.adicionais && item.adicionais.length > 0) {
            linha += ` + R$${item.adicionais.reduce((soma, ad) => soma + ad.preco, 0).toFixed(2)}`;
        }
        conteudo += linha + "\n";
    });

    conteudo += `\nTOTAL PAGO: R$${venda.total.toFixed(2)}\n`;
    conteudo += `Forma de pagamento: ${venda.pagamento}\n`;
    conteudo += `\nObrigado pela preferência!`;

    try {
        fs.writeFileSync(nomeArquivo, conteudo);
        console.log(`✅ Comprovante salvo como "${nomeArquivo}"`);
    } catch (error) {
        console.error("Erro ao salvar o comprovante:", error);
    }
}

// ================= RELATÓRIOS =================

function exibirRelatorios() {
    console.log("\n--- Relatórios de Vendas ---");

    const hoje = new Date();
    const inicioDoDia = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate()).toISOString();
    const inicioDoMes = new Date(hoje.getFullYear(), hoje.getMonth(), 1).toISOString();

    const vendasDeHoje = vendas.filter(v => v.data >= inicioDoDia);
    const vendasDoMes = vendas.filter(v => v.data >= inicioDoMes);

    let totalPizzasDia = 0;
    vendasDeHoje.forEach(venda => {
        totalPizzasDia += venda.pedido.filter(item => pizzas.some(p => p.nome === item.nome)).length;
    });

    let totalPizzasMes = 0;
    vendasDoMes.forEach(venda => {
        totalPizzasMes += venda.pedido.filter(item => pizzas.some(p => p.nome === item.nome)).length;
    });

    console.log(`🍕 Pizzas vendidas hoje: ${totalPizzasDia}`);
    console.log(`📅 Pizzas vendidas no mês: ${totalPizzasMes}`);
}

// ================= MENU PRINCIPAL =================

function menuPrincipal() {
    while (true) {
        console.log("\n\n======= BEM-VINDO À PIZZARIA =======");
        console.log("1. Fazer um Novo Pedido");
        console.log("2. Gerenciar Clientes");
        console.log("3. Ver Relatórios de Vendas");
        console.log("0. Sair do Sistema");

        const opcao = readlineSync.question("Escolha uma opcao: ");

        switch (opcao) {
            case '1':
                realizarPedido();
                break;
            case '2':
                menuGerenciarClientes();
                break;
            case '3':
                exibirRelatorios();
                break;
            case '0':
                console.log("Saindo do sistema. Até logo!");
                return;
            default:
                console.log("❌ Opção inválida. Tente novamente.");
        }
    }
}

// ================= INÍCIO DO PROGRAMA =================
menuPrincipal();
