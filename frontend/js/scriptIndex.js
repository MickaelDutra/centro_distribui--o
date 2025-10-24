
const aniversariantes = [
    { nome: "Joâo dos Santos", data: "03/09" },
    { nome: "Eduardo Saraiva", data: "12/09" },
    { nome: "Roberto", data: "27/09" }
];

const lista = document.getElementById("listaAniversariantes");
aniversariantes.forEach(pessoa => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = `${pessoa.data} - ${pessoa.nome}`;
    lista.appendChild(li);
});
