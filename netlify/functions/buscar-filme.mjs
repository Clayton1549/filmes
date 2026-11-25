export default async (req) => {
    const { searchParams } = new URL(req.url);
    const nomeFilme = searchParams.get("nome");

    if (!nomeFilme || !nomeFilme.trim()) {
        return Response.json(
            { erro: "Informe o nome do filme." },
            { status: 400 }
        );
    }

    try {
        const API_KEY = process.env.TMDB_API_KEY;

        if (!API_KEY) {
            throw new Error("Chave da API não configurada.");
        }

        const resposta = await fetch(
            `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(nomeFilme)}&language=pt-BR`
        );

        if (!resposta.ok) {
            throw new Error("Erro ao consultar o TMDB.");
        }

        const dados = await resposta.json();

        return Response.json(dados);

    } catch (erro) {
        console.error(erro);

        return Response.json(
            { erro: "Não foi possível consultar os filmes." },
            { status: 500 }
        );
    }
};
