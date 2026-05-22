// adiciona bolinhas
const btnLigada = document.getElementById("addLig");
const imgLamp= document.getElementById('lampada');

btnLigada.addEventListener("click", () => {
    imgLamp.classList.add('on');

    let corpo = document.querySelector("body");
    //add classe dark no elemento
    corpo.classList.add("white") ;
});

// adiciona bolinhas
const btnDesligada = document.getElementById("addDeslig");
// acao de clique
btnDesligada.addEventListener("click", () => {
    imgLamp.classList.remove('on');

    let corpo = document.querySelector("body");
    //add classe dark no elemento
    corpo.classList.add("dark") ;
});



