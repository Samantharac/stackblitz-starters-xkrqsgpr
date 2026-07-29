const Pessoa = require('./pessoas/Pessoa');
const Aluno = require('./pessoas/Aluno');
const Professor = require('./pessoas/Professor');

function mostrarDados(obj) {
  console.log('-------------------');
  console.log('Nome:', obj.getNome());
  console.log('Email:', obj.getEmail());

  if (obj.getMatricula) {
    console.log('Matrícula:', obj.getMatricula());
  }

  if (obj.getDisciplina) {
    console.log('Disciplina:', obj.getDisciplina());
  }
}

// Pessoas
const p1 = new Pessoa();
p1.setNome('João');
p1.setEmail('joao@gmail.com');

const p2 = new Pessoa();
p2.setNome('Maria');
p2.setEmail('maria@x');

// Alunos
const a1 = new Aluno();
a1.setNome('Carlos');
a1.setEmail('carlos@gmail.com');
a1.setMatricula('12345678');

const a2 = new Aluno();
a2.setNome('Ana');
a2.setEmail('ana@x');
a2.setMatricula('123');

// Professores
const prof1 = new Professor();
prof1.setNome('Marcos');
prof1.setEmail('marcos@uni.edu.br');
prof1.setDisciplina('Matemática');

const prof2 = new Professor();
prof2.setNome('Paula');
prof2.setEmail('paula@gmail.com'); // inválido
prof2.setDisciplina('História');

// Relatório
console.log('===== RELATÓRIO FINAL =====');

console.log('\nPESSOAS');
mostrarDados(p1);
mostrarDados(p2);

console.log('\nALUNOS');
mostrarDados(a1);
mostrarDados(a2);

console.log('\nPROFESSORES');
mostrarDados(prof1);
mostrarDados(prof2);
