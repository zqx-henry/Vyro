/*
 * MODEL — acesso aos dados da loja.
 * Componentes: II.2 (padrões MVC e DAO) · II.6 Programação Web II
 *
 * Aqui os dados ficam em memória (carregados de js/data.js) para o projeto
 * rodar sem instalar nada. Num sistema real, estas funções fariam consultas
 * ao banco de dados (veja database/vyro.sql) — o resto da API não mudaria.
 */
'use strict';
const dados = require('../../js/data.js');
const core = require('../../js/core.js');

// Cópia do estoque para a API poder dar baixa sem alterar o arquivo original.
const produtos = dados.produtos.map((p) => ({ ...p, estoque: { ...p.estoque } }));
const pedidos = new Map();

function resumo(p) {
  return {
    sku: p.sku, id: p.id, nome: p.nome, cor: p.cor, categoria: p.categoria, linha: p.linha,
    preco: p.preco, precoAntigo: p.precoAntigo, tags: p.tags,
  };
}

module.exports = {
  listar(filtros, ordem) {
    return core.ordenarProdutos(core.filtrarProdutos(produtos, filtros), ordem).map(resumo);
  },
  buscarPorSku(sku) {
    return produtos.find((p) => p.sku === String(sku).toUpperCase()) || null;
  },
  /** Grava o pedido "dentro de uma transação": ou tudo dá certo, ou nada muda. */
  criarPedido(itens, cupom, cep) {
    const carrinho = new core.Carrinho();
    for (const item of itens) {
      const p = this.buscarPorSku(item.sku);
      if (!p) return { erro: `Produto ${item.sku} não existe.`, status: 404 };
      try {
        carrinho.adicionar(p, String(item.tamanho), Number(item.qtd)); // valida estoque
      } catch (e) {
        return { erro: `${p.nome} (${item.tamanho}): ${e.message}`, status: 409 };
      }
    }
    const regiao = core.regiaoPorCep(cep);
    if (!regiao) return { erro: 'CEP inválido.', status: 400 };
    const frete = core.calcularFrete(regiao, carrinho.subtotal)[0].preco;
    const r = carrinho.resumo({ cupom, frete });

    // "COMMIT": só agora o estoque é baixado
    carrinho.itens.forEach((i) => { produtos.find((p) => p.id === i.id).estoque[i.tamanho] -= i.qtd; });
    const pedido = {
      numero: core.gerarNumeroPedido(), criadoEm: new Date().toISOString(), regiao,
      itens: carrinho.itens.map(({ nome, cor, tamanho, qtd, preco }) => ({ nome, cor, tamanho, qtd, preco })),
      subtotal: r.subtotal, desconto: r.desconto, frete: r.frete, total: r.total,
    };
    pedidos.set(pedido.numero, pedido);
    return { pedido };
  },
  buscarPedido(numero) {
    return pedidos.get(numero) || null;
  },
};
