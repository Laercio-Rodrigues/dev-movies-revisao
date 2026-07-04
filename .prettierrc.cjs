// Arquivo de configuração do Prettier.
// Formato .cjs (JavaScript) em vez de .prettierrc puro,
// porque JSON não aceita comentários e este arquivo é para estudo.
// Prettier lê tanto .prettierrc (JSON) quanto .prettierrc.cjs (JS) normalmente.

module.exports = {
  // Coloca ponto e vírgula no final das linhas.
  // true  -> const nome = 'Laercio';
  // false -> const nome = 'Laercio'
  semi: true,

  // Usa aspas simples em vez de aspas duplas nas strings.
  // true  -> const filme = 'Matrix';
  // false -> const filme = "Matrix";
  singleQuote: true,

  // Controla a vírgula depois do último item em objetos/arrays.
  // "es5"  -> adiciona vírgula em objetos e arrays, mas não em parâmetros de função
  //           (compatível com JS mais antigo, ES5)
  // "none" -> nunca adiciona vírgula extra
  // "all"  -> adiciona até em parâmetros de função (só projetos JS bem moderno)
  trailingComma: "es5",

  // Quantidade de espaços usada para cada nível de indentação.
  // tabWidth: 2 -> dois espaços por nível
  // tabWidth: 4 -> quatro espaços por nível
  tabWidth: 2,

  // Tamanho máximo de caracteres que o Prettier tenta manter numa linha
  // antes de quebrar o código em várias linhas. Não é uma regra rígida,
  // é uma meta que o Prettier tenta respeitar.
  printWidth: 80,

  // Define se arrow functions com UM único parâmetro usam parênteses.
  // "always" -> const dobrar = (x) => x * 2;
  // "avoid"  -> const dobrar = x => x * 2;
  // Com múltiplos parâmetros os parênteses são sempre obrigatórios de qualquer forma.
  arrowParens: "always",
};