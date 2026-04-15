const alunos = [
  { nome: "Aline", nota1: 6.0, nota2: 5.3, nota3: 9.1 },
  { nome: "Lucas", nota1: 2.0, nota2: 7.3, nota3: 8.0 },
  { nome: "Paulo", nota1: 4.0, nota2: 6.0, nota3: 5.4 },
  { nome: "Maria", nota1: 10.0, nota2: 9.0, nota3: 8.5 }
];

alunos.forEach(aluno => {
  const media = (aluno.nota1 + aluno.nota2 + aluno.nota3) / 3;
  const status = media >= 7 ? "Aprovado(a)" : "Reprovado(a)";

  console.log(`${aluno.nome}: Média ${media.toFixed(1)} - ${status}`);
});
