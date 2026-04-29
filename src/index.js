const personagens = [
    {
        NOME: "Ahri",
        VELOCIDADE: 4,
        MANOBRABILIDADE: 5,
        PODER: 3,
        PONTOS: 0,
    },
    {
        NOME: "Garen",
        VELOCIDADE: 2,
        MANOBRABILIDADE: 3,
        PODER: 5,
        PONTOS: 0,
    },
    {
        NOME: "Ezreal",
        VELOCIDADE: 5,
        MANOBRABILIDADE: 4,
        PODER: 3,
        PONTOS: 0,
    },
    {
        NOME: "Lux",
        VELOCIDADE: 3,
        MANOBRABILIDADE: 4,
        PODER: 5,
        PONTOS: 0,
    }
];

function rolarDado() {
    return Math.floor(Math.random() * 6) + 1;
}

function sortearEvento() {
    const eventos = ["ATAQUE", "SKILL", "ULTIMATE", "TROCA"];
    return eventos[Math.floor(Math.random() * eventos.length)];
}

function trocarManobrabilidade(p1, p2) {
    let temp = p1.MANOBRABILIDADE;
    p1.MANOBRABILIDADE = p2.MANOBRABILIDADE;
    p2.MANOBRABILIDADE = temp;

    console.log(`🔄 ${p1.NOME} trocou MANOBRABILIDADE com ${p2.NOME}`);
}

function eventoTroca() {
    let i1 = Math.floor(Math.random() * personagens.length);
    let i2 = Math.floor(Math.random() * personagens.length);

    while (i1 === i2) {
        i2 = Math.floor(Math.random() * personagens.length);
    }

    trocarManobrabilidade(personagens[i1], personagens[i2]);
}

function jogarRodada(numero) {
    console.log(`\n--- Rodada ${numero} ---`);

    const evento = sortearEvento();
    console.log(`🎲 Evento: ${evento}`);

    if (evento === "TROCA") {
        eventoTroca();
        return;
    }

    let resultados = [];

    for (let personagem of personagens) {
        let valor;

        if (evento === "ATAQUE") {
            valor = personagem.PODER + rolarDado();
        } 
        else if (evento === "SKILL") {
            valor = personagem.MANOBRABILIDADE + rolarDado();
        } 
        else {
            valor = personagem.VELOCIDADE + rolarDado();
        }

        console.log(`${personagem.NOME}: ${valor}`);
        resultados.push({ personagem, valor });
    }

    resultados.sort((a, b) => b.valor - a.valor);

    const vencedor = resultados[0];

    console.log(`🏆 ${vencedor.personagem.NOME} venceu a rodada!`);
    vencedor.personagem.PONTOS++;
}

function jogar() {
    console.log("🎮 BATALHA ESTILO LEAGUE OF LEGENDS\n");

    for (let i = 1; i <= 5; i++) {
        jogarRodada(i);
    }

    console.log("\n🏁 RESULTADO FINAL:");

    personagens.forEach(p => {
        console.log(`${p.NOME}: ${p.PONTOS} pontos`);
    });

    personagens.sort((a, b) => b.PONTOS - a.PONTOS);

    console.log(`\n🥇 VENCEDOR: ${personagens[0].NOME}`);
}

jogar();