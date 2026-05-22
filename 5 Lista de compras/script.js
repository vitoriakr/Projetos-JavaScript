const btnAdd = document.getElementById("add");

btnAdd.addEventListener("click", () => {
    let texto = document.getElementById("txtDigitado").value;

    // se o campo estiver vazio, não adiciona nada
    if (texto.trim() === "") return;

    // cria o item da lista
    let item = document.createElement("div");
    item.classList.add("item");

    let p = document.createElement("p");
    p.textContent = texto;

    let btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.classList.add("exclui");


    btnExcluir.addEventListener("click", () => {
        item.remove();
    });

    item.appendChild(p);
    item.appendChild(btnExcluir);
    document.getElementById("lista").appendChild(item);

    document.getElementById("txtDigitado").value = "";
});