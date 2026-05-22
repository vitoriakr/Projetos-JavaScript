const valorAntes  = document.getElementById("valorAntes");
const valorDepois = document.getElementById("valorDepois");

let expressao = "";
let acabouDeCalcular = false;

const display = {
    borrarTodo() {
        expressao = "";
        valorAntes.innerText  = "";
        valorDepois.innerText = "0";
        acabouDeCalcular = false;
    },

    borrar() {
        if (acabouDeCalcular) {
            display.borrarTodo();
            return;
        }
        expressao = expressao.slice(0, -1);
        valorDepois.innerText = expressao || "0";
    }
};

// adiciona dígito ou operador à expressão 
function adicionar(valor) {
    const operadores = ["+", "-", "*", "/"];
    const ultimo = expressao.slice(-1);

    // se acabou de calcular e clicou num número, começa nova expressão
    if (acabouDeCalcular && !operadores.includes(valor)) {
        expressao = "";
        acabouDeCalcular = false;
    }

    // se acabou de calcular e clicou em operador, continua com o resultado
    if (acabouDeCalcular && operadores.includes(valor)) {
        acabouDeCalcular = false;
    }

    // evita dois operadores seguidos
    if (operadores.includes(valor) && operadores.includes(ultimo)) {
        expressao = expressao.slice(0, -1);
    }

    // evita dois pontos no mesmo número
    if (valor === ".") {
        const partes = expressao.split(/[\+\-\*\/]/);
        const ultimaParte = partes[partes.length - 1];
        if (ultimaParte.includes(".")) return;
        if (ultimaParte === "") expressao += "0"; // ex: "2+" → "2+0."
    }

    expressao += valor;
    valorDepois.innerText = expressao;
}

function calcular() {
    if (!expressao) return;

    try {
        valorAntes.innerText  = expressao + " =";
        const resultado = eval(expressao);

        if (!isFinite(resultado)) {
            valorDepois.innerText = "Erro";
            expressao = "";
            return;
        }

        expressao = String(parseFloat(resultado.toFixed(10)));
        valorDepois.innerText = expressao;
        acabouDeCalcular = true;

    } catch (e) {
        valorDepois.innerText = "Erro";
        expressao = "";
    }
}


document.querySelectorAll(".numero").forEach(btn => {
    btn.addEventListener("click", () => adicionar(btn.innerText));
});

document.querySelectorAll(".operador").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.value === "=") {
            calcular();
        } else {
            adicionar(btn.value);
        }
    });
});


document.addEventListener("keydown", (e) => {
    if (e.key >= "0" && e.key <= "9") adicionar(e.key);
    else if (["+", "-", "*", "/"].includes(e.key)) adicionar(e.key);
    else if (e.key === ".") adicionar(".");
    else if (e.key === "Enter" || e.key === "=") calcular();
    else if (e.key === "Backspace") display.borrar();
    else if (e.key === "Escape") display.borrarTodo();
});