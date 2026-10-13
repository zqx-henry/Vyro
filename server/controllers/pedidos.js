'use strict';
const catalogo = require('../models/catalogo');

module.exports = {
  // POST /api/pedidos   corpo: { "itens": [{ "sku": "VY-0001", "tamanho": "40", "qtd": 1 }], "cep": "18040000", "cupom": "VISITAETEC" }
  criar(req, res, { body, json }) {
    if (!body || !Array.isArray(body.itens) || body.itens.length === 0) {
      return json(400, { erro: 'O pedido precisa ter pelo menos um item.' });
    }
    const r = catalogo.criarPedido(body.itens, body.cupom, body.cep);
    if (r.erro) return json(r.status, { erro: r.erro });
    res.setHeader('Location', '/api/pedidos/' + r.pedido.numero);
    return json(201, r.pedido); // 201 Created
  },

  // GET /api/pedidos/VY261013-1234
  detalhar(req, res, { params, json }) {
    const p = catalogo.buscarPedido(params.numero);
    if (!p) return json(404, { erro: 'Pedido não encontrado.' });
    return json(200, p);
  },
};
