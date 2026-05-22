const btnSoma = document.getElementById("addMais");
let total = 0;
let valor = "";
// acao de clique
btnSoma.addEventListener("click", () => {
    total++;
    valor = total;
    document.getElementById("nConta").innerText = valor;
});

const btnDiminui = document.getElementById("addMenos");
// acao de clique
btnDiminui.addEventListener("click", () => {
    
    if (valor>0){
        total--;
        valor = total;
    }
    document.getElementById("nConta").innerText = valor;
});


