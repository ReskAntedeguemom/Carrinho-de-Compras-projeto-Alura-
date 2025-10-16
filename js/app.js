let listaDeProdutos = [];
let carrinho = [];
let somaTotal = 0;
let quantidadeMaxima

function telaInicial(){
    let campo = document.getElementById("lista-produtos");
    campo.innerHTML = ""
    let totalCompra = document.getElementById("valor-total")
    totalCompra.innerHTML = `<p class="carrinho__total">
        Total: <span class="texto-azul" id="valor-total">R$ ${somaTotal}</span>`
    document.getElementById("quantidade").value = 1
}

telaInicial()

function adicionar(){
    let produto = document.getElementById("produto").value;
    let nome = produto.split("-")[0];
    let valor = produto.split("R$")[1];
    let quantidade = document.getElementById("quantidade").value;
    let conta = valor * quantidade;
    carrinho.push(conta);
    listaDeProdutos.push(nome);
    let campo = document.getElementById("lista-produtos");
    campo.innerHTML = campo.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nome} <span class="texto-azul">R$${valor}</span>
        </section>`;
    let somaTotal = 0
    for (let i = 0; i < carrinho.length; i++){
        somaTotal += carrinho[i];
    }
    let totalCompra = document.getElementById("valor-total")
    totalCompra.innerHTML = `<p class="carrinho__total">
        Total: <span class="texto-azul" id="valor-total">R$ ${somaTotal}</span>`
    console.log(listaDeProdutos)
    console.log(carrinho)
    console.log(somaTotal)
    document.getElementById("quantidade").value = 1
}


function limpar(){
    listaDeProdutos = [];
    carrinho = [];
    telaInicial()
}