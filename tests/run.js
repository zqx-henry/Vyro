#!/usr/bin/env node
/*
 * Executa os testes automatizados no terminal:  npm test
 * (os mesmos testes da página Laboratório > Testes)
 */
'use strict';
const core = require('../js/core.js');
const dados = require('../js/data.js');
const { executar } = require('../js/tests.js');

const resultados = executar(core, dados);
let grupoAtual = '';
for (const r of resultados) {
  if (r.grupo !== grupoAtual) {
    grupoAtual = r.grupo;
    console.log('\n  ' + grupoAtual);
  }
  console.log('    ' + (r.ok ? '\x1b[32m✔\x1b[0m ' : '\x1b[31m✘\x1b[0m ') + r.nome + (r.ok ? '' : '\n        \x1b[31m' + r.erro + '\x1b[0m'));
}
const falhas = resultados.filter((r) => !r.ok).length;
console.log('\n  ' + (resultados.length - falhas) + ' passaram, ' + falhas + ' falharam\n');
process.exit(falhas ? 1 : 0);
