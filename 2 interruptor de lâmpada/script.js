// adiciona bolinhas
const btnLigada = document.getElementById("addLig");
const imgLamp= document.getElementById('lampada');

btnLigada.addEventListener("click", () => {
    imgLamp.src="lamp_lig.png"
    let corpo = document.querySelector("body");
    //add classe dark no elemento
    corpo.classList.remove("dark") ;
    corpo.classList.add("white") ;
});

// adiciona bolinhas
const btnDesligada = document.getElementById("addDeslig");
// acao de clique
btnDesligada.addEventListener("click", () => {
    imgLamp.src="lamp_Deslig.png"
    let corpo = document.querySelector("body");
    //add classe dark no elemento
    corpo.classList.remove("white") ;
    corpo.classList.add("dark") ;
});



