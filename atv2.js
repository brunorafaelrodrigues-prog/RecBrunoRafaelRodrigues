

const produtos = [
  { nome: "Teclado", estoque: 15 },
  { nome: "Mouse", estoque: 0 },
  { nome: "Monitor", estoque: 8 },
  { nome: "Fone de Ouvido", estoque: 0 }
];

const emEstoque = produtos.filter(produto => produto.estoque > 0);

console.log("Produtos disponíveis:");
emEstoque.forEach(p => console.log(`- ${p.nome} (${p.estoque} unidades)`));