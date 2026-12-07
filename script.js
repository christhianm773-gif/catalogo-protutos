const produtos = [
  {
    nome: "chuteira do cr7",
    preco: 900,
    imagem: "imagens/chuteira do cr7.jpg"
  },
  {
    nome: "camisa do vasco",
    preco: 00,
    imagem: "imagens/camisa do vasco.jpg"
  },
  {
    nome: "bola de futebol",
    preco: 100,
    imagem: "imagens/bola de futebol.jpg"
  },
  {
    nome: "camisa do flamengo ",
    preco: 450,
    imagem: "imagens/camisa do flamengo.jpg"
  }
];

// Cria um card reutilizável para cada produto
function criarCard(produto) {
  const card = document.createElement("article");
  card.className = "card";

  const imagem = document.createElement("img");
  imagem.src = produto.imagem;
  imagem.alt = produto.nome;

  const nome = document.createElement("h3");
  nome.textContent = produto.nome;

  const preco = document.createElement("p");
  preco.className = "preco";
  preco.textContent = produto.preco.toLocaleString(
    "pt-BR",
    { style: "currency", currency: "BRL" }
  );

  const botao = document.createElement("button");
  botao.type = "button";
  botao.textContent = "Ver detalhes";

  botao.addEventListener("click", function() {
    alert("Produto: " + produto.nome);
  });

  card.append(imagem, nome, preco, botao);
  return card;
}

// Exibe cada card no catálogo
function mostrarProdutos() {
  const lista = document.getElementById(
    "lista-produtos"
  );

  produtos.forEach(function(produto) {
    const card = criarCard(produto);
    lista.appendChild(card);
  });
}

mostrarProdutos();
