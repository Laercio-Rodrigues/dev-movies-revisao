// Arquivo de configuração do ESLint no formato atual ("flat config").
// É um ARRAY: cada item é um bloco de configuração aplicado em sequência.
// Blocos que vêm DEPOIS podem sobrescrever regras dos blocos anteriores.

import js from '@eslint/js'; // regras básicas de JavaScript (ex: no-undef, no-unreachable)
import globals from 'globals'; // lista de variáveis globais conhecidas (window, document, etc.)
import pluginReact from 'eslint-plugin-react'; // regras específicas de React (JSX, boas práticas)
import pluginReactHooks from 'eslint-plugin-react-hooks'; // regras sobre useState, useEffect, etc.
import pluginReactRefresh from 'eslint-plugin-react-refresh'; // garante que o Hot Reload do Vite funcione
import eslintConfigPrettier from 'eslint-config-prettier'; // desliga regras do ESLint que brigam com o Prettier

export default [
  // ---------- BLOCO 1: configuração de linguagem (arquivos do navegador/React) ----------
  {
    files: ['**/*.{js,mjs,cjs,jsx}'], // essa config vale só para esses tipos de arquivo
    languageOptions: {
      ecmaVersion: 'latest', // entende a sintaxe JS mais recente
      sourceType: 'module', // o projeto usa import/export (ES Modules), não require
      globals: globals.browser, // reconhece window, document, fetch, etc. como já existentes
      parserOptions: {
        ecmaFeatures: { jsx: true }, // habilita entendimento de sintaxe JSX (<div> dentro do JS)
      },
    },
  },

  // ---------- BLOCO 1.5: arquivos de configuração rodam em Node.js ----------
  // Sem isso, o ESLint acha que "module", "require", "process" etc.
  // são variáveis desconhecidas, porque o BLOCO 1 só declara globals.browser.
  {
    files: ['*.cjs'],
    languageOptions: {
      sourceType: 'commonjs', // esses arquivos usam module.exports / require
      globals: globals.node, // reconhece module, require, process, etc.
    },
  },

  // ---------- BLOCO 2: regras recomendadas de JavaScript ----------
  js.configs.recommended,

  // ---------- BLOCO 3: regras recomendadas de React ----------
  pluginReact.configs.flat.recommended,

  // ---------- BLOCO 4: regras customizadas do projeto ----------
  {
    files: ['**/*.{js,mjs,cjs,jsx}'],
    plugins: {
      'react-hooks': pluginReactHooks, // registra o plugin de hooks para poder usar suas regras
      'react-refresh': pluginReactRefresh, // registra o plugin de refresh
    },
    settings: {
      react: { version: 'detect' }, // detecta sozinho a versão do React instalada no projeto
    },
    rules: {
      // Espalha (spread) todas as regras recomendadas de hooks de uma vez:
      // inclui "rules-of-hooks": "error" e "exhaustive-deps": "warn"
      ...pluginReactHooks.configs.recommended.rules,

      // Avisa se um arquivo exportar algo além de componentes (quebraria o Hot Reload).
      // allowConstantExport: true permite exportar constantes simples sem gerar aviso.
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      // Desliga a exigência de "import React" em todo arquivo com JSX
      // (desnecessário desde o React 17+)
      'react/react-in-jsx-scope': 'off',

      // Desliga a exigência de documentar tipos de props via PropTypes
      'react/prop-types': 'off',

      // Avisa (não quebra o lint) quando algo é importado/declarado e não é usado
      'no-unused-vars': 'warn',
    },
  },

  // ---------- BLOCO 5: integração com Prettier ----------
  // Sempre por ÚLTIMO: desativa qualquer regra de formatação do ESLint
  // (espaçamento, indentação, etc.) para essa responsabilidade ficar
  // só com o Prettier, evitando conflito entre os dois.
  eslintConfigPrettier,
];