
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    const campo = document.getElementById("tarefa");
    const texto = campo.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa primeiro!");
        return;
    }

    tarefas.push({
        nome: texto,
        concluida: false
    });

    campo.value = "";

    salvar();
    mostrarTarefas();
}

function mostrarTarefas() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach((tarefa, indice) => {
        const item = document.createElement("li");

        const texto = document.createElement("span");
        texto.textContent = tarefa.nome;

        if (tarefa.concluida) {
            texto.classList.add("concluida");
        }

        texto.onclick = () => {
            tarefas[indice].concluida =
                !tarefas[indice].concluida;

            salvar();
            mostrarTarefas();
        };

        const botao = document.createElement("button");
        botao.textContent = "Excluir";
        botao.classList.add("excluir");

        botao.onclick = () => {
            tarefas.splice(indice, 1);
            salvar();
            mostrarTarefas();
        };

        item.appendChild(texto);
        item.appendChild(botao);

        lista.appendChild(item);
    });

    document.getElementById("contador").textContent =
        tarefas.length + " tarefas cadastradas";
}

document.getElementById("tarefa").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        adicionarTarefa();
    }
});

mostrarTarefas();
