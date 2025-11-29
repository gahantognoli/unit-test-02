const greet = require('./greeting');

describe('Saudação', () => {

  test('Saudar o nome Gabriel', () => {
    const resultado = greet('Gabriel');
    expect(resultado).toBe('Olá Gabriel, seja bem-vindo!');
  });

  test('Saudar o nome vazio deve gerar uma exceção', () => {
    const exec = () => greet('');
    expect(exec).toThrow(); 
  });

  test('Saudar o nome undefined deve gerar uma exceção', () => {
    const exec = () => greet(undefined);
    expect(exec).toThrow(); 
  });

})