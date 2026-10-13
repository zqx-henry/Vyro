/*
 * CONTROLLER — recebe a requisição, chama o model e devolve a resposta HTTP.
 */
'use strict';
const catalogo = require('../models/catalogo');
const core = require('../../js/core.js');

module.exports = {
  // GET /api/produtos?categoria=tenis&linha=shox&busca=tn&ordem=menor-preco
  listar(req, res, { query, json }) {
    const filtros = {
      categoria: query.get('categoria') || '', linha: query.get('linha') || '',
      tag: query.get('tag') || '', busca: query.get('busca') || '',
    };
    const lista = catalogo.listar(filtros, query.get('ordem'));
    return json(200, { total: lista.length, produtos: lista });
  },

  // GET /api/produtos/VY-0001
  detalhar(req, res, { params, json }) {
    const p = catalogo.buscarPorSku(params.sku);
    if (!p) return json(404, { erro: 'Produto não encontrado.' });
    return json(200, p);
  },

  // GET /api/frete?cep=18040000&subtotal=500
  frete(req, res, { query, json }) {
    const cep = query.get('cep');
    if (!core.cepValido(cep)) return json(400, { erro: 'Informe um CEP com 8 dígitos.' });
    const regiao = core.regiaoPorCep(cep);
    return json(200, { cep: core.formatarCep(cep), regiao, opcoes: core.calcularFrete(regiao, Number(query.get('subtotal')) || 0) });
  },
};
