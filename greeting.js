const greet = (name) => {
  if (!name) {
    throw new Error("Nome é obrigatório");
  }
  return `Olá ${name}, seja bem-vindo!`;
};

module.exports = greet;
