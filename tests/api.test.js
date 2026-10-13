/*
 * Testes de integração da API REST (III.7 — testes de integração)
 * Sobe o servidor numa porta livre e faz requisições HTTP de verdade.
 * Executado por:  npm test
 */
'use strict';
process.env.NODE_ENV = 'test';
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const servidor = require('../server/server.js');

let base;
before(() => new Promise((ok) => servidor.listen(0, () => { base = `http://127.0.0.1:${servidor.address().port}`; ok(); })));
after(() => new Promise((ok) => servidor.close(ok)));

test('GET /api/produtos?linha=shox devolve só Shox', async () => {
  const r = await fetch(`${base}/api/produtos?linha=shox`);
  assert.strictEqual(r.status, 200);
  const corpo = await r.json();
  assert.ok(corpo.total > 0);
  assert.ok(corpo.produtos.every((p) => p.linha === 'shox'));
});

test('GET /api/produtos/VY-9999 devolve 404', async () => {
  const r = await fetch(`${base}/api/produtos/VY-9999`);
  assert.strictEqual(r.status, 404);
});

test('GET /api/frete valida o CEP (400)', async () => {
  const r = await fetch(`${base}/api/frete?cep=123`);
  assert.strictEqual(r.status, 400);
});

test('POST /api/pedidos cria pedido (201) e baixa o estoque', async () => {
  const prod = await (await fetch(`${base}/api/produtos/VY-0001`)).json();
  const tamanho = Object.keys(prod.estoque).find((t) => prod.estoque[t] > 0);
  const antes = prod.estoque[tamanho];
  const r = await fetch(`${base}/api/pedidos`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ itens: [{ sku: 'VY-0001', tamanho, qtd: 1 }], cep: '18040-000', cupom: 'VISITAETEC' }),
  });
  assert.strictEqual(r.status, 201);
  const pedido = await r.json();
  assert.match(pedido.numero, /^VY\d{6}-\d{4}$/);
  const depois = (await (await fetch(`${base}/api/produtos/VY-0001`)).json()).estoque[tamanho];
  assert.strictEqual(depois, antes - 1);
});

test('POST /api/pedidos sem itens devolve 400', async () => {
  const r = await fetch(`${base}/api/pedidos`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"itens":[]}' });
  assert.strictEqual(r.status, 400);
});

test('servidor bloqueia path traversal (403)', async () => {
  const r = await fetch(`${base}/..%2f..%2fetc%2fpasswd`);
  assert.ok([403, 404].includes(r.status));
});

test('respostas trazem cabeçalhos de segurança', async () => {
  const r = await fetch(`${base}/`);
  assert.strictEqual(r.status, 200);
  assert.ok(r.headers.get('content-security-policy').includes("default-src 'self'"));
  assert.strictEqual(r.headers.get('x-content-type-options'), 'nosniff');
});
