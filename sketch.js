// ----- Configuração inicial da página -----
const body = document.body;
body.style.fontFamily = "Arial, sans-serif";
body.style.backgroundColor = "#f0f8ff";
body.style.margin = "20px";

// ----- PÁGINA DE INTRODUÇÃO -----
const introDiv = document.createElement("div");
body.appendChild(introDiv);

const introTitle = document.createElement("h1");
introTitle.textContent = "Bem-vindo ao Sistema Agrinho Paraná 2026!";
introTitle.style.color = "#228B22";
introDiv.appendChild(introTitle);

const introText = document.createElement("p");
introText.textContent = "Este sistema permite gerenciar produtos agrícolas. Você poderá cadastrar produtos, acompanhar a validade, editar informações e filtrar ou ordenar por categoria e preço. Produtos próximos da validade ou vencidos são destacados automaticamente.";
introDiv.appendChild(introText);

const btnComecar = document.createElement("button");
btnComecar.textContent = "Começar";
btnComecar.style.padding = "10px 20px";
btnComecar.style.marginTop = "10px";
btnComecar.style.cursor = "pointer";
introDiv.appendChild(btnComecar);

// ----- SISTEMA PRINCIPAL (inicialmente oculto) -----
const sistemaDiv = document.createElement("div");
sistemaDiv.style.display = "none"; // oculto no início
body.appendChild(sistemaDiv);

// Mostrar sistema ao clicar em "Começar"
btnComecar.addEventListener("click", () => {
    introDiv.style.display = "none";
    sistemaDiv.style.display = "block";
});

// ----- TÍTULO DO SISTEMA -----
const title = document.createElement("h1");
title.textContent = "Sistema Agrinho Paraná 2026";
title.style.color = "#228B22";
sistemaDiv.appendChild(title);

// ----- FORMULÁRIO DE CADASTRO -----
const form = document.createElement("div");
sistemaDiv.appendChild(form);

function criarInput(labelText, type = "text", id) {
    const label = document.createElement("label");
    label.textContent = labelText;
    label.setAttribute("for", id);
    form.appendChild(label);
    const input = document.createElement("input");
    input.type = type;
    input.id = id;
    input.style.margin = "5px 0";
    input.style.padding = "5px";
    form.appendChild(input);
    form.appendChild(document.createElement("br"));
    return input;
}

const nomeInput = criarInput("Nome do Produto: ", "text", "nomeProduto");
const categoriaInput = criarInput("Categoria: ", "text", "categoriaProduto");
const precoInput = criarInput("Preço (R$): ", "number", "precoProduto");
const fabInput = criarInput("Data de Fabricação: ", "date", "fabProduto");
const validadeInput = criarInput("Data de Validade: ", "date", "validadeProduto");

// Mensagem de feedback
const mensagemDiv = document.createElement("div");
mensagemDiv.style.marginTop = "10px";
mensagemDiv.style.color = "#006400";
sistemaDiv.appendChild(mensagemDiv);

// Botão cadastrar
const btnCadastrar = document.createElement("button");
btnCadastrar.type = "button";
btnCadastrar.textContent = "Cadastrar Produto";
btnCadastrar.style.marginTop = "5px";
btnCadastrar.style.padding = "5px";
btnCadastrar.style.cursor = "pointer";
form.appendChild(btnCadastrar);

// ----- FILTROS E ORDENAÇÃO -----
const filtroDiv = document.createElement("div");
filtroDiv.style.marginTop = "15px";
sistemaDiv.appendChild(filtroDiv);

const filtroLabel = document.createElement("label");
filtroLabel.textContent = "Filtrar por Categoria: ";
filtroDiv.appendChild(filtroLabel);

const filtroInput = document.createElement("input");
filtroInput.type = "text";
filtroInput.style.marginRight = "10px";
filtroDiv.appendChild(filtroInput);

const ordenarLabel = document.createElement("label");
ordenarLabel.textContent = "Ordenar por preço: ";
filtroDiv.appendChild(ordenarLabel);

const ordenarSelect = document.createElement("select");
const optionAsc = document.createElement("option");
optionAsc.value = "asc";
optionAsc.textContent = "Crescente";
const optionDesc = document.createElement("option");
optionDesc.value = "desc";
optionDesc.textContent = "Decrescente";
ordenarSelect.appendChild(optionAsc);
ordenarSelect.appendChild(optionDesc);
filtroDiv.appendChild(ordenarSelect);

// ----- LISTA DE PRODUTOS -----
const listaTitle = document.createElement("h2");
listaTitle.textContent = "Produtos Cadastrados:";
sistemaDiv.appendChild(listaTitle);

const listaProdutos = document.createElement("ul");
listaProdutos.style.listStyleType = "none";
listaProdutos.style.paddingLeft = "0";
sistemaDiv.appendChild(listaProdutos);

// ----- ARMAZENAMENTO -----
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const salvarProdutos = () => {
    localStorage.setItem("produtos", JSON.stringify(produtos));
};

function mostrarMensagem(msg, cor = "#006400") {
    mensagemDiv.textContent = msg;
    mensagemDiv.style.color = cor;
    setTimeout(() => mensagemDiv.textContent = "", 3000);
}

// ----- FUNÇÃO PARA ATUALIZAR LISTA -----
const atualizarLista = () => {
    listaProdutos.innerHTML = "";
    const filtro = filtroInput.value.trim().toLowerCase();
    let listaFiltrada = produtos.filter(p => p.categoria.toLowerCase().includes(filtro));

    const ordem = ordenarSelect.value;
    listaFiltrada.sort((a, b) => ordem === "asc" ? a.preco - b.preco : b.preco - a.preco);

    listaFiltrada.forEach((produto, index) => {
        const li = document.createElement("li");
        li.style.backgroundColor = "#e0ffe0";
        li.style.margin = "5px 0";
        li.style.padding = "8px";
        li.style.borderRadius = "5px";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.flexWrap = "wrap";

        const precoFormatado = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(produto.preco);
        const fabFormat = new Date(produto.fabricacao).toLocaleDateString('pt-BR');
        const validadeFormat = new Date(produto.validade).toLocaleDateString('pt-BR');

        const hoje = new Date();
        const validadeData = new Date(produto.validade);
        if (validadeData < hoje) li.style.backgroundColor = "#ffcccc"; // vencido
        else if ((validadeData - hoje) / (1000*60*60*24) <= 7) li.style.backgroundColor = "#fff0b3"; // próximo da validade

        li.innerHTML = `
            <span>
                ${index + 1}. ${produto.nome} - ${produto.categoria} - ${precoFormatado} <br>
                Fabricação: ${fabFormat} | Validade: ${validadeFormat}
            </span>
        `;

        // Botões editar e remover
        const btnEditar = document.createElement("button");
        btnEditar.textContent = "✏️";
        btnEditar.style.marginLeft = "10px";
        btnEditar.addEventListener("click", () => {
            nomeInput.value = produto.nome;
            categoriaInput.value = produto.categoria;
            precoInput.value = produto.preco;
            fabInput.value = produto.fabricacao;
            validadeInput.value = produto.validade;

            btnCadastrar.textContent = "Salvar Alterações";
            btnCadastrar.onclick = () => {
                const nome = nomeInput.value.trim();
                const categoria = categoriaInput.value.trim();
                const preco = parseFloat(precoInput.value);
                const fabricacao = fabInput.value;
                const validade = validadeInput.value;

                if (!nome || !categoria || isNaN(preco) || !fabricacao || !validade) {
                    mostrarMensagem("Preencha todos os campos corretamente!", "#FF0000");
                    return;
                }

                produto.nome = nome;
                produto.categoria = categoria;
                produto.preco = preco;
                produto.fabricacao = fabricacao;
                produto.validade = validade;

                salvarProdutos();
                atualizarLista();
                mostrarMensagem("Produto atualizado!", "#006400");

                nomeInput.value = "";
                categoriaInput.value = "";
                precoInput.value = "";
                fabInput.value = "";
                validadeInput.value = "";

                btnCadastrar.textContent = "Cadastrar Produto";
                btnCadastrar.onclick = cadastrarProduto;
            };
        });

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "❌";
        btnRemover.style.marginLeft = "10px";
        btnRemover.addEventListener("click", () => {
            produtos = produtos.filter(p => p.id !== produto.id);
            salvarProdutos();
            atualizarLista();
            mostrarMensagem("Produto removido!", "#8B0000");
        });

        li.appendChild(btnEditar);
        li.appendChild(btnRemover);
        listaProdutos.appendChild(li);
    });
};

// ----- FUNÇÃO DE CADASTRO -----
function cadastrarProduto() {
    const nome = nomeInput.value.trim();
    const categoria = categoriaInput.value.trim();
    const preco = parseFloat(precoInput.value);
    const fabricacao = fabInput.value;
    const validade = validadeInput.value;

    if (!nome || !categoria || isNaN(preco) || !fabricacao || !validade) {
        mostrarMensagem("Por favor, preencha todos os campos corretamente!", "#FF0000");
        return;
    }

    const id = Date.now();
    produtos.push({ id, nome, categoria, preco, fabricacao, validade });
    salvarProdutos();
    atualizarLista();
    mostrarMensagem("Produto cadastrado com sucesso!", "#006400");

    nomeInput.value = "";
    categoriaInput.value = "";
    precoInput.value = "";
    fabInput.value = "";
    validadeInput.value = "";
}

// ----- EVENTOS -----
btnCadastrar.addEventListener("click", cadastrarProduto);
filtroInput.addEventListener("input", atualizarLista);
ordenarSelect.addEventListener("change", atualizarLista);

// ----- INICIALIZAÇÃO -----
atualizarLista();