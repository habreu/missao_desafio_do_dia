const desafios = [
  {
    categoria: "Dinheiro",
    titulo: "A promoção tentadora",
    situacao:
      "Você encontrou um tênis em promoção por R$ 30. O seu ainda funciona, mas este modelo é muito bonito. O que você faz?",
    opcoes: [
      {
        texto: "Compro agora, antes que a promoção acabe.",
        efeitos: { dinheiro: -30, saude: 0, humor: 12 },
        feedback:
          "A compra trouxe alegria, mas consumiu boa parte do dinheiro. Promoção só é economia quando o produto é necessário.",
      },
      {
        texto: "Espero 24 horas e penso se realmente preciso.",
        efeitos: { dinheiro: 5, saude: 0, humor: 3 },
        feedback:
          "Esperar antes de comprar ajuda a separar vontade de necessidade e evita compras por impulso.",
      },
      {
        texto: "Compro e peço dinheiro emprestado se faltar.",
        efeitos: { dinheiro: -40, saude: 0, humor: -5 },
        feedback:
          "Criar uma dívida por algo não essencial pode transformar uma pequena vontade em um problema maior.",
      },
    ],
  },
  {
    categoria: "Saúde",
    titulo: "Uma noite de sono",
    situacao:
      "Amanhã há uma atividade importante, mas seus amigos convidaram você para jogar até tarde. Qual é sua decisão?",
    opcoes: [
      {
        texto: "Jogo a noite inteira.",
        efeitos: { dinheiro: 0, saude: -18, humor: 8 },
        feedback:
          "A diversão aumentou o humor agora, mas a falta de sono prejudica a atenção, a memória e a disposição.",
      },
      {
        texto: "Jogo por uma hora e defino um horário para dormir.",
        efeitos: { dinheiro: 0, saude: 8, humor: 8 },
        feedback:
          "Equilibrar diversão e descanso permite aproveitar o momento sem comprometer o dia seguinte.",
      },
      {
        texto: "Recuso sem explicar e fico chateado.",
        efeitos: { dinheiro: 0, saude: 10, humor: -10 },
        feedback:
          "Dormir foi positivo, mas comunicar sua decisão pode preservar tanto o descanso quanto as amizades.",
      },
    ],
  },
  {
    categoria: "Responsabilidade",
    titulo: "O trabalho esquecido",
    situacao:
      "Você percebeu que um trabalho deve ser entregue amanhã e ainda não começou. Como resolve a situação?",
    opcoes: [
      {
        texto: "Copio o trabalho de alguém.",
        efeitos: { dinheiro: 0, saude: -5, humor: -15 },
        feedback:
          "Copiar parece rápido, mas não gera aprendizado e ainda pode trazer consequências pela desonestidade.",
      },
      {
        texto: "Divido a tarefa em partes e começo pela mais importante.",
        efeitos: { dinheiro: 0, saude: 2, humor: 12 },
        feedback:
          "Dividir um problema grande em pequenas tarefas torna o trabalho mais claro e possível de concluir.",
      },
      {
        texto: "Ignoro e invento uma desculpa amanhã.",
        efeitos: { dinheiro: 0, saude: -6, humor: -12 },
        feedback:
          "Evitar o problema alivia a pressão por pouco tempo, mas não resolve a responsabilidade.",
      },
    ],
  },
  {
    categoria: "Convivência",
    titulo: "A mensagem mal interpretada",
    situacao:
      "Um amigo respondeu sua mensagem de forma seca. Você ficou incomodado, mas não sabe o que aconteceu.",
    opcoes: [
      {
        texto: "Respondo com raiva.",
        efeitos: { dinheiro: 0, saude: -4, humor: -16 },
        feedback:
          "Responder por impulso pode aumentar um conflito que talvez nem existisse.",
      },
      {
        texto: "Pergunto com calma se está tudo bem.",
        efeitos: { dinheiro: 0, saude: 3, humor: 14 },
        feedback:
          "Uma conversa respeitosa evita suposições e abre espaço para entender o outro.",
      },
      {
        texto: "Espalho para outras pessoas que ele está com raiva.",
        efeitos: { dinheiro: 0, saude: -2, humor: -18 },
        feedback:
          "Compartilhar uma suposição pode gerar fofoca e prejudicar uma relação sem motivo real.",
      },
    ],
  },
  {
    categoria: "Imprevisto",
    titulo: "O ônibus atrasou",
    situacao:
      "O ônibus atrasou e você chegará depois do horário combinado. O que pode fazer?",
    opcoes: [
      {
        texto: "Aviso sobre o atraso e procuro uma rota alternativa.",
        efeitos: { dinheiro: -3, saude: 4, humor: 10 },
        feedback:
          "Você não controla o atraso, mas pode comunicar o problema e buscar uma solução.",
      },
      {
        texto: "Fico parado reclamando e não aviso ninguém.",
        efeitos: { dinheiro: 0, saude: -8, humor: -12 },
        feedback:
          "Reclamar pode ser compreensível, mas agir sobre o que está ao seu alcance traz melhores resultados.",
      },
      {
        texto: "Gasto todo o dinheiro em um transporte mais caro.",
        efeitos: { dinheiro: -35, saude: 0, humor: 2 },
        feedback:
          "A solução rápida funciona, mas é importante avaliar se o custo cabe no orçamento e se há alternativas.",
      },
    ],
  },
];

const estadoInicial = {
  dinheiro: 50,
  saude: 50,
  humor: 50,
  desafioAtual: 0,
};

let estado = { ...estadoInicial };

const elementos = {
  dinheiro: document.querySelector("#dinheiro"),
  saude: document.querySelector("#saude"),
  humor: document.querySelector("#humor"),
  numeroDesafio: document.querySelector("#numero-desafio"),
  porcentagem: document.querySelector("#porcentagem"),
  barra: document.querySelector(".barra"),
  barraProgresso: document.querySelector("#barra-progresso"),
  cartao: document.querySelector("#cartao-desafio"),
  categoria: document.querySelector("#categoria"),
  titulo: document.querySelector("#titulo"),
  situacao: document.querySelector("#situacao"),
  opcoes: document.querySelector("#opcoes"),
  feedback: document.querySelector("#feedback"),
  feedbackTitulo: document.querySelector("#feedback-titulo"),
  feedbackTexto: document.querySelector("#feedback-texto"),
  proximo: document.querySelector("#proximo"),
  resultado: document.querySelector("#resultado"),
  mensagemFinal: document.querySelector("#mensagem-final"),
  placarFinal: document.querySelector("#placar-final"),
  reiniciar: document.querySelector("#reiniciar"),
};

function limitarPontuacao(valor) {
  return Math.max(0, Math.min(100, valor));
}

function atualizarPlacar() {
  elementos.dinheiro.textContent = estado.dinheiro;
  elementos.saude.textContent = estado.saude;
  elementos.humor.textContent = estado.humor;
}

function mostrarDesafio() {
  const desafio = desafios[estado.desafioAtual];
  const progresso = Math.round(
    ((estado.desafioAtual + 1) / desafios.length) * 100,
  );

  elementos.categoria.textContent = desafio.categoria;
  elementos.titulo.textContent = desafio.titulo;
  elementos.situacao.textContent = desafio.situacao;
  elementos.numeroDesafio.textContent = estado.desafioAtual + 1;
  elementos.porcentagem.textContent = `${progresso}%`;
  elementos.barraProgresso.style.width = `${progresso}%`;
  elementos.barra.setAttribute("aria-valuenow", progresso);
  elementos.opcoes.replaceChildren();

  desafio.opcoes.forEach((opcao, indice) => {
    const botao = document.createElement("button");
    botao.className = "opcao";
    botao.type = "button";
    botao.textContent = opcao.texto;
    botao.addEventListener("click", () => escolherOpcao(indice));
    elementos.opcoes.appendChild(botao);
  });

  elementos.cartao.classList.remove("escondido");
  elementos.feedback.classList.add("escondido");
}

function escolherOpcao(indice) {
  const opcao = desafios[estado.desafioAtual].opcoes[indice];

  estado.dinheiro = limitarPontuacao(
    estado.dinheiro + opcao.efeitos.dinheiro,
  );
  estado.saude = limitarPontuacao(estado.saude + opcao.efeitos.saude);
  estado.humor = limitarPontuacao(estado.humor + opcao.efeitos.humor);

  atualizarPlacar();
  elementos.feedbackTitulo.textContent = "Consequência da sua escolha";
  elementos.feedbackTexto.textContent = opcao.feedback;
  elementos.proximo.textContent =
    estado.desafioAtual === desafios.length - 1
      ? "Ver meu resultado"
      : "Próximo desafio";
  elementos.cartao.classList.add("escondido");
  elementos.feedback.classList.remove("escondido");
  elementos.proximo.focus();
}

function obterMensagemFinal() {
  const media = (estado.dinheiro + estado.saude + estado.humor) / 3;

  if (media >= 65) {
    return "Você buscou equilíbrio e pensou nas consequências. Continue praticando decisões conscientes!";
  }

  if (media >= 40) {
    return "Algumas escolhas funcionaram e outras trouxeram dificuldades. Reflita e tente novamente!";
  }

  return "Foi um dia complicado, mas errar também ensina. Jogue novamente e experimente outras decisões!";
}

function mostrarResultado() {
  elementos.feedback.classList.add("escondido");
  elementos.resultado.classList.remove("escondido");
  elementos.mensagemFinal.textContent = obterMensagemFinal();
  elementos.placarFinal.innerHTML = `
    <span>💰 ${estado.dinheiro}</span>
    <span>❤️ ${estado.saude}</span>
    <span>😊 ${estado.humor}</span>
  `;
  elementos.reiniciar.focus();
}

function avancar() {
  estado.desafioAtual += 1;

  if (estado.desafioAtual < desafios.length) {
    mostrarDesafio();
    elementos.titulo.focus({ preventScroll: true });
    return;
  }

  mostrarResultado();
}

function reiniciarJogo() {
  estado = { ...estadoInicial };
  atualizarPlacar();
  elementos.resultado.classList.add("escondido");
  mostrarDesafio();
}

elementos.proximo.addEventListener("click", avancar);
elementos.reiniciar.addEventListener("click", reiniciarJogo);

atualizarPlacar();
mostrarDesafio();
