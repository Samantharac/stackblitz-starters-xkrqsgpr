const Pessoa = require("./Pessoa");

class Professor extends Pessoa {
  #disciplina;

  setDisciplina(disciplina) {
    this.#disciplina = disciplina;
  }

  getDisciplina() {
    return this.#disciplina;
  }

  setEmail(email) {
    if (email.endsWith(".edu.br")) {
      return super.setEmail(email);
    }
    return false;
  }
}

module.exports = Professor;