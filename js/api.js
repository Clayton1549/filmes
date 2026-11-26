
async function buscarFilme() {
    const campoFilme = document.querySelector("#filme");
    const resultado = document.querySelector("#resultado");

    if (!campoFilme || !resultado) {
        console.error("Elementos HTML não encontrados!");
        return;
    }

    const nomeFilme = campoFilme.value.trim();

    if (!nomeFilme) {
        resultado.textContent = "Digite o nome de um filme!";
        return;
    }

    resultado.textContent = "Carregando...";

    try {
        const resposta = await fetch(
            `/.netlify/functions/buscar-filme?nome=${encodeURIComponent(nomeFilme)}`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao consultar a API");
        }

        const dados = await resposta.json();

        if (!dados.results || dados.results.length === 0) {
            resultado.textContent = "Filme não encontrado!";
            return;
        }

        const filme = dados.results[0];

        const poster = filme.poster_path
            ? `https://image.tmdb.org/t/p/w500${filme.poster_path}`
            : "";

        const titulo = document.createElement("h2");
        titulo.textContent = filme.title || "Título indisponível";

        const nota = document.createElement("p");
        nota.className = "nota";
        nota.textContent =
            `⭐ Nota: ${Number(filme.vote_average || 0).toFixed(1)}/10`;

        const sinopse = document.createElement("p");
        sinopse.textContent = filme.overview || "Sinopse indisponível.";

        const lancamento = document.createElement("p");
        lancamento.textContent =
            `Lançamento: ${filme.release_date || "Não informado"}`;

        resultado.replaceChildren();

        resultado.appendChild(titulo);

        if (poster) {
            const imagem = document.createElement("img");
            imagem.src = poster;
            imagem.alt = "Pôster do filme";
            resultado.appendChild(imagem);
        }

        resultado.appendChild(nota);
        resultado.appendChild(sinopse);
        resultado.appendChild(lancamento);

    } catch (erro) {
        resultado.textContent =
            "Não foi possível consultar o filme.";

        console.error(erro);
    }
}
