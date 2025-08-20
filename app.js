let amigos = [];

// Adiciona amigo à lista
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Digite um nome válido.");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Esse nome já foi adicionado.");
        return;
    }

    amigos.push(nome);
    input.value = "";
    atualizarLista();
}

// Atualiza lista na tela
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;

        // Botão remover
        const btnRemover = document.createElement("button");
        btnRemover.type = "button";
        btnRemover.textContent = "X";
        btnRemover.setAttribute("aria-label", `Remover ${amigo}`);
        btnRemover.style.marginLeft = "10px";

        btnRemover.onclick = () => {
            amigos.splice(index, 1);
            atualizarLista();
        };

        li.appendChild(btnRemover);
        lista.appendChild(li);
    });
}

// Sorteia UM amigo secreto da lista
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos 1 nome para sortear.");
        return;
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    // Sorteio aleatório
    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSorteado = amigos[indice];

    const li = document.createElement("li");
    li.textContent = `🎁 O amigo secreto sorteado foi: ${amigoSorteado}`;
    resultado.appendChild(li);
}