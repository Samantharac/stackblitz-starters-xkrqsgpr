function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+(\.com|\.edu\.br)$/;
  return regex.test(email);
}

function validarMatricula(matricula) {
  return /^\d{8}$/.test(matricula);
}

function validarCPF(cpf) {
  cpf = cpf.replace(/\D/g, "");

  if (cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    return false;
  }

  let soma = 0;

  for (let i = 0; i < 9; i++) {
    soma += Number(cpf[i]) * (10 - i);
  }

  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== Number(cpf[9])) return false;

  soma = 0;

  for (let i = 0; i < 10; i++) {
    soma += Number(cpf[i]) * (11 - i);
  }

  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;

  return resto === Number(cpf[10]);
}

module.exports = {
  validarEmail,
  validarMatricula,
  validarCPF
};