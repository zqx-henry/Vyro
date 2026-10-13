/*
 * VYRO Store — Testes automatizados
 * ---------------------------------------------------------------
 * Componente: III.7 Desenvolvimento de Sistemas II (testes unitários)
 *
 * Os MESMOS testes rodam em dois lugares:
 *   - No navegador: página Laboratório > Testes (botão "Rodar testes");
 *   - No terminal:  npm test   (executa tests/run.js com Node.js).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VyroTests = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function igual(obtido, esperado) {
    if (JSON.stringify(obtido) !== JSON.stringify(esperado)) {
      throw new Error('esperado ' + JSON.stringify(esperado) + ', obtido ' + JSON.stringify(obtido));
    }
  }
  function verdadeiro(v, msg) { if (v !== true) throw new Error(msg || 'esperado true, obtido ' + JSON.stringify(v)); }
  function falso(v, msg) { if (v !== false) throw new Error(msg || 'esperado false, obtido ' + JSON.stringify(v)); }
  function lanca(fn, trecho) {
    try { fn(); } catch (e) {
      if (trecho && String(e.message).indexOf(trecho) === -1) throw new Error('erro diferente: ' + e.message);
      return;
    }
    throw new Error('deveria ter lançado um erro');
  }

  function criarTestes(core, dados) {
    const produto = dados.produtos[0];
    const tamanhoDisponivel = produto.tamanhos.find(function (t) { return produto.estoque[t] > 0; });

    return [
      // ----- Preços -----
      { grupo: 'Preços', nome: 'formata valores em reais', fn: function () { igual(core.formatarPreco(1299.99), 'R$ 1.299,99'); } },
      { grupo: 'Preços', nome: 'arredonda 0.1 + 0.2 para 0.3', fn: function () { igual(core.arredondar(0.1 + 0.2), 0.3); } },
      { grupo: 'Preços', nome: 'aplica 5% de desconto no Pix', fn: function () { igual(core.precoPix(1000), 950); } },
      { grupo: 'Preços', nome: 'parcela em até 10x sem juros', fn: function () { igual(core.parcelamento(1299.99), { qtd: 10, valor: 130 }); } },
      { grupo: 'Preços', nome: 'respeita parcela mínima de R$ 30', fn: function () { igual(core.parcelamento(79.9).qtd, 2); } },
      { grupo: 'Preços', nome: 'calcula % de desconto da oferta', fn: function () { igual(core.percentualDesconto(1299.99, 1039.99), 20); } },

      // ----- Frete -----
      { grupo: 'Frete', nome: 'aceita CEP com ou sem hífen', fn: function () { verdadeiro(core.cepValido('18040-000')); verdadeiro(core.cepValido('18040000')); } },
      { grupo: 'Frete', nome: 'recusa CEP incompleto', fn: function () { falso(core.cepValido('1804')); } },
      { grupo: 'Frete', nome: 'CEP 18xxx (Sorocaba) é região SP', fn: function () { igual(core.regiaoPorCep('18040-000'), 'SP'); } },
      { grupo: 'Frete', nome: 'CEP 20xxx (Rio de Janeiro) é Sudeste', fn: function () { igual(core.regiaoPorCep('20040-002'), 'Sudeste'); } },
      { grupo: 'Frete', nome: 'CEP 69xxx (Manaus) é Norte', fn: function () { igual(core.regiaoPorCep('69005-010'), 'Norte'); } },
      { grupo: 'Frete', nome: 'CEP 90xxx (Porto Alegre) é Sul', fn: function () { igual(core.regiaoPorCep('90010-000'), 'Sul'); } },
      { grupo: 'Frete', nome: 'frete grátis acima de R$ 999', fn: function () { igual(core.calcularFrete('Norte', 1200)[0].preco, 0); } },
      { grupo: 'Frete', nome: 'cobra frete abaixo do mínimo', fn: function () { igual(core.calcularFrete('SP', 100)[0].preco, 19.9); } },

      // ----- Validações -----
      { grupo: 'Validações', nome: 'CPF válido passa', fn: function () { verdadeiro(core.validarCPF('529.982.247-25')); } },
      { grupo: 'Validações', nome: 'CPF com dígito errado falha', fn: function () { falso(core.validarCPF('529.982.247-26')); } },
      { grupo: 'Validações', nome: 'CPF com números repetidos falha', fn: function () { falso(core.validarCPF('111.111.111-11')); } },
      { grupo: 'Validações', nome: 'cartão de teste passa no Luhn', fn: function () { verdadeiro(core.validarCartao('4111 1111 1111 1111')); } },
      { grupo: 'Validações', nome: 'cartão inválido falha no Luhn', fn: function () { falso(core.validarCartao('4111 1111 1111 1112')); } },
      { grupo: 'Validações', nome: 'valida formato de e-mail', fn: function () { verdadeiro(core.validarEmail('aluno@etec.sp.gov.br')); falso(core.validarEmail('aluno@etec')); } },

      // ----- Segurança -----
      { grupo: 'Segurança', nome: 'escapeHTML neutraliza <script>', fn: function () { igual(core.escapeHTML('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;'); } },
      { grupo: 'Segurança', nome: 'senha "123456" é muito fraca', fn: function () { verdadeiro(core.forcaSenha('123456').pontos <= 1); } },
      { grupo: 'Segurança', nome: 'senha longa e variada é forte', fn: function () { verdadeiro(core.forcaSenha('Vyr0#Sneakers2026').pontos >= 3); } },

      // ----- Cupons -----
      { grupo: 'Cupons', nome: 'VISITAETEC dá 15% de desconto', fn: function () { igual(core.aplicarCupom('visitaetec', 200).desconto, 30); } },
      { grupo: 'Cupons', nome: 'cupom inexistente é recusado', fn: function () { falso(core.aplicarCupom('GRATIS100', 200).valido); } },
      { grupo: 'Cupons', nome: 'VYRO50 exige compra mínima', fn: function () { falso(core.aplicarCupom('VYRO50', 300).valido); } },

      // ----- Carrinho (POO) -----
      {
        grupo: 'Carrinho', nome: 'adiciona item e soma o subtotal', fn: function () {
          const c = new core.Carrinho();
          c.adicionar(produto, tamanhoDisponivel, 1);
          igual(c.quantidadeTotal, 1);
          igual(c.subtotal, produto.preco);
        }
      },
      {
        grupo: 'Carrinho', nome: 'mesmo produto e tamanho acumula quantidade', fn: function () {
          const c = new core.Carrinho();
          const fake = { id: 'x', nome: 'X', cor: '', preco: 10, estoque: { 40: 5 } };
          c.adicionar(fake, 40, 1).adicionar(fake, 40, 2);
          igual(c.itens.length, 1);
          igual(c.quantidadeTotal, 3);
        }
      },
      {
        grupo: 'Carrinho', nome: 'não deixa comprar mais que o estoque', fn: function () {
          const c = new core.Carrinho();
          const fake = { id: 'x', nome: 'X', cor: '', preco: 10, estoque: { 40: 2, 41: 0 } };
          lanca(function () { c.adicionar(fake, 40, 3); }, 'Só temos');
          lanca(function () { c.adicionar(fake, 41, 1); }, 'esgotado');
        }
      },
      {
        grupo: 'Carrinho', nome: 'quantidade zero remove o item', fn: function () {
          const c = new core.Carrinho();
          const fake = { id: 'x', nome: 'X', cor: '', preco: 10, estoque: { 40: 5 } };
          c.adicionar(fake, 40, 2).alterarQuantidade('x::40', 0);
          igual(c.quantidadeTotal, 0);
        }
      },
      {
        grupo: 'Carrinho', nome: 'resumo aplica cupom e frete', fn: function () {
          const c = new core.Carrinho();
          const fake = { id: 'x', nome: 'X', cor: '', preco: 100, estoque: { 40: 5 } };
          c.adicionar(fake, 40, 2);
          const r = c.resumo({ cupom: 'VISITAETEC', frete: 19.9 });
          igual(r.total, 189.9); // 200 - 30 + 19,90
        }
      },
      {
        grupo: 'Carrinho', nome: 'itens privados não podem ser alterados por fora', fn: function () {
          const c = new core.Carrinho();
          const fake = { id: 'x', nome: 'X', cor: '', preco: 100, estoque: { 40: 5 } };
          c.adicionar(fake, 40, 1);
          c.itens[0].preco = 0.01; // tentativa de "hackear" o preço
          igual(c.subtotal, 100);
        }
      },

      // ----- Catálogo / Algoritmos -----
      { grupo: 'Catálogo', nome: 'busca ignora acentos e maiúsculas', fn: function () {
          const tenis = dados.produtos.filter(function (p) { return p.categoria === 'tenis'; }).length;
          igual(core.filtrarProdutos(dados.produtos, { busca: 'TÊNIS' }).length, tenis);
          verdadeiro(core.filtrarProdutos(dados.produtos, { busca: 'air max' }).length > 0);
        }
      },
      { grupo: 'Catálogo', nome: 'filtra por categoria', fn: function () { verdadeiro(core.filtrarProdutos(dados.produtos, { categoria: 'roupas' }).every(function (p) { return p.categoria === 'roupas'; })); } },
      {
        grupo: 'Catálogo', nome: 'ordena do menor para o maior preço', fn: function () {
          const ord = core.ordenarProdutos(dados.produtos, 'menor-preco');
          for (let i = 1; i < ord.length; i++) verdadeiro(ord[i - 1].preco <= ord[i].preco);
        }
      },
      { grupo: 'Catálogo', nome: 'Bubble Sort termina ordenado', fn: function () { const p = core.bubbleSortPassos([5, 3, 8, 1]); igual(p[p.length - 1].estado, [1, 3, 5, 8]); } },
      { grupo: 'Catálogo', nome: 'todo produto tem SKU único', fn: function () { const s = dados.produtos.map(function (p) { return p.sku; }); igual(new Set(s).size, s.length); } },

      // ----- Fotos -----
      { grupo: 'Fotos', nome: 'procura a foto local na pasta img/produtos', fn: function () { igual(core.fontesFoto('dunk-low-panda')[0], 'img/produtos/dunk-low-panda.jpg'); } },
      {
        grupo: 'Fotos', nome: 'link colado tem prioridade sobre o arquivo local', fn: function () {
          const f = core.fontesFoto('x', { navegador: 'https://a.com/1.jpg', projeto: 'https://b.com/2.jpg' });
          igual(f.slice(0, 3), ['https://a.com/1.jpg', 'https://b.com/2.jpg', 'img/produtos/x.jpg']);
        }
      },

      // ----- Embarcados -----
      { grupo: 'Embarcados', nome: 'pé de 26,5 cm calça 40', fn: function () { igual(core.tamanhoPorPe(26.5), 40); } },
      { grupo: 'Embarcados', nome: 'medida fora da faixa retorna null', fn: function () { igual(core.tamanhoPorPe(10), null); } },
    ];
  }

  function executar(core, dados) {
    const testes = criarTestes(core, dados);
    return testes.map(function (t) {
      const inicio = (typeof performance !== 'undefined' ? performance : Date).now();
      try {
        t.fn();
        return { grupo: t.grupo, nome: t.nome, ok: true, ms: (typeof performance !== 'undefined' ? performance : Date).now() - inicio };
      } catch (e) {
        return { grupo: t.grupo, nome: t.nome, ok: false, erro: e.message, ms: 0 };
      }
    });
  }

  return { criarTestes: criarTestes, executar: executar };
});
