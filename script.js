// Seleciona cada cartão da página.
const cartoes = document.querySelectorAll(".cartao");

// forEach percorre todos os cartões, um por vez.
cartoes.forEach((cartao) => {
  let curtidas = 0;
  let descurtidas = 0;
  let escolhaAtual = null;

  const botaoLike = cartao.querySelector(".botao-like");
  const botaoDislike = cartao.querySelector(".botao-dislike");
  const contadorLike = botaoLike.querySelector(".contador");
  const contadorDislike = botaoDislike.querySelector(".contador");
  const mensagem = cartao.querySelector(".mensagem");

  // Atualiza os números e o estado acessível dos botões.
  function atualizarTela() {
    contadorLike.textContent = curtidas;
    contadorDislike.textContent = descurtidas;
    botaoLike.setAttribute("aria-pressed", escolhaAtual === "like");
    botaoDislike.setAttribute("aria-pressed", escolhaAtual === "dislike");
  }

  // Clicar novamente na mesma opção remove a escolha.
  botaoLike.addEventListener("click", () => {
    if (escolhaAtual === "like") {
      curtidas--;
      escolhaAtual = null;
      mensagem.textContent = "Sua curtida foi removida.";
    } else {
      if (escolhaAtual === "dislike") {
        descurtidas--;
      }
      curtidas++;
      escolhaAtual = "like";
      mensagem.textContent = "Você curtiu este projeto!";
    }

    atualizarTela();
  });

  botaoDislike.addEventListener("click", () => {
    if (escolhaAtual === "dislike") {
      descurtidas--;
      escolhaAtual = null;
      mensagem.textContent = "Sua avaliação foi removida.";
    } else {
      if (escolhaAtual === "like") {
        curtidas--;
      }
      descurtidas++;
      escolhaAtual = "dislike";
      mensagem.textContent = "Você descurtiu este projeto.";
    }

    atualizarTela();
  });

  atualizarTela();
});
