// adiciona bolinhas
const btnSoma = document.getElementById("addMais");
l
// acao de clique
btnSoma.addEventListener("click", () => {
    total++;
    valor = total;
    document.getElementById("nConta").innerText = valor;
});

// adiciona bolinhas
const btnDiminui = document.getElementById("addMenos");
// acao de clique
btnDiminui.addEventListener("click", () => {
    total--;
    if (valor>0){
        valor = total;
    }
    document.getElementById("nConta").innerText = valor;
});


