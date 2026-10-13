/*
 * VYRO Store — Regras de negócio (funções "puras")
 * ---------------------------------------------------------------
 * Componentes: I.2 Programação e Algoritmos · II.2 Desenvolvimento de Sistemas
 *              III.1 Segurança de Sistemas · III.7 Desenvolvimento de Sistemas II (testes)
 *
 * Tudo aqui é lógica sem tela: recebe dados, devolve resultados.
 * Por isso dá para testar automaticamente (veja js/tests.js e tests/run.js).
 * O mesmo arquivo roda no navegador e no Node.js.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.VyroCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ================= Dinheiro =================
  const FRETE_GRATIS_ACIMA = 999;
  const DESCONTO_PIX = 0.05;
  const PARCELAS_MAX = 10;
  const PARCELA_MINIMA = 30;

  const fmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  /** 1299.99 -> "R$ 1.299,99" */
  function formatarPreco(valor) {
    return fmt.format(valor).replace(/ /g, ' ');
  }

  /** Arredonda para centavos evitando erros de ponto flutuante (0.1 + 0.2 !== 0.3). */
  function arredondar(valor) {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
  }

  function precoPix(valor) {
    return arredondar(valor * (1 - DESCONTO_PIX));
  }

  /** Quantas parcelas sem juros cabem respeitando a parcela mínima. */
  function parcelamento(valor) {
    let qtd = PARCELAS_MAX;
    while (qtd > 1 && valor / qtd < PARCELA_MINIMA) qtd--;
    return { qtd: qtd, valor: arredondar(valor / qtd) };
  }

  function percentualDesconto(precoAntigo, precoAtual) {
    if (!precoAntigo || precoAntigo <= precoAtual) return 0;
    return Math.round((1 - precoAtual / precoAntigo) * 100);
  }

  // ================= Texto =================
  /** Remove acentos e deixa minúsculo: "Tênis" -> "tenis" */
  function normalizar(texto) {
    return String(texto || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
  }

  /**
   * Segurança (III.1 — OWASP / XSS): transforma caracteres especiais em entidades HTML.
   * Qualquer texto digitado pelo usuário passa por aqui antes de aparecer na página.
   */
  function escapeHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ================= CEP e frete =================
  function limparCep(cep) {
    return String(cep || '').replace(/\D/g, '');
  }

  function cepValido(cep) {
    return /^\d{8}$/.test(limparCep(cep));
  }

  function formatarCep(cep) {
    const d = limparCep(cep).slice(0, 8);
    return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
  }

  const REGIAO_POR_UF = {
    SP: 'SP',
    RJ: 'Sudeste', MG: 'Sudeste', ES: 'Sudeste',
    PR: 'Sul', SC: 'Sul', RS: 'Sul',
    DF: 'Centro-Oeste', GO: 'Centro-Oeste', MT: 'Centro-Oeste', MS: 'Centro-Oeste',
    BA: 'Nordeste', SE: 'Nordeste', AL: 'Nordeste', PE: 'Nordeste', PB: 'Nordeste',
    RN: 'Nordeste', CE: 'Nordeste', PI: 'Nordeste', MA: 'Nordeste',
    PA: 'Norte', AP: 'Norte', AM: 'Norte', RR: 'Norte', AC: 'Norte', RO: 'Norte', TO: 'Norte',
  };

  function regiaoPorUF(uf) {
    return REGIAO_POR_UF[String(uf || '').toUpperCase()] || null;
  }

  /**
   * Plano B quando a API de CEP está fora do ar (ou sem internet):
   * os Correios distribuem os CEPs por faixas, então os 2 primeiros dígitos
   * já indicam a região. Estrutura de decisão múltipla na prática!
   */
  function regiaoPorCep(cep) {
    const d = limparCep(cep);
    if (d.length !== 8) return null;
    const p = Number(d.slice(0, 2));
    if (p <= 19) return 'SP';
    if (p <= 39) return 'Sudeste';           // RJ, ES, MG
    if (p <= 65) return 'Nordeste';          // BA, SE, PE, AL, PB, RN, CE, PI, MA
    if (p <= 69) return 'Norte';             // PA, AP, AM, RR, AC
    if (p === 77) return 'Norte';            // TO
    if (p <= 79) return 'Centro-Oeste';      // DF, GO, MT, MS
    return 'Sul';                            // PR, SC, RS
  }

  // [preço, prazo mínimo, prazo máximo] em dias úteis
  const TABELA_FRETE = {
    'SP': { economico: [19.9, 2, 4], expresso: [34.9, 1, 2] },
    'Sudeste': { economico: [29.9, 4, 6], expresso: [49.9, 2, 3] },
    'Sul': { economico: [34.9, 5, 7], expresso: [59.9, 2, 4] },
    'Centro-Oeste': { economico: [39.9, 6, 9], expresso: [69.9, 3, 5] },
    'Nordeste': { economico: [44.9, 7, 11], expresso: [79.9, 3, 6] },
    'Norte': { economico: [54.9, 9, 14], expresso: [89.9, 4, 7] },
  };

  /** Retorna as opções de entrega para uma região e um subtotal. */
  function calcularFrete(regiao, subtotal) {
    const t = TABELA_FRETE[regiao];
    if (!t) return [];
    const gratis = subtotal >= FRETE_GRATIS_ACIMA;
    return [
      { id: 'economico', nome: 'Econômico', preco: gratis ? 0 : t.economico[0], prazo: t.economico[1] + ' a ' + t.economico[2] + ' dias úteis', gratis: gratis },
      { id: 'expresso', nome: 'Expresso', preco: t.expresso[0], prazo: t.expresso[1] + ' a ' + t.expresso[2] + ' dias úteis', gratis: false },
    ];
  }

  // ================= Validações (algoritmos clássicos) =================
  /** CPF: calcula os 2 dígitos verificadores e compara. */
  function validarCPF(cpf) {
    const d = String(cpf || '').replace(/\D/g, '');
    if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
    for (let t = 9; t < 11; t++) {
      let soma = 0;
      for (let i = 0; i < t; i++) soma += Number(d[i]) * (t + 1 - i);
      const digito = ((soma * 10) % 11) % 10;
      if (digito !== Number(d[t])) return false;
    }
    return true;
  }

  function formatarCPF(cpf) {
    const d = String(cpf || '').replace(/\D/g, '').slice(0, 11);
    return d.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
  }

  /** Cartão de crédito: algoritmo de Luhn (usado por todas as bandeiras). */
  function validarCartao(numero) {
    const d = String(numero || '').replace(/\D/g, '');
    if (d.length < 13 || d.length > 19) return false;
    let soma = 0;
    let dobrar = false;
    for (let i = d.length - 1; i >= 0; i--) {
      let n = Number(d[i]);
      if (dobrar) { n *= 2; if (n > 9) n -= 9; }
      soma += n;
      dobrar = !dobrar;
    }
    return soma % 10 === 0;
  }

  function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  /** Força da senha de 0 a 4, com a lista de critérios atendidos. */
  function forcaSenha(senha) {
    const s = String(senha || '');
    const criterios = {
      tamanho: s.length >= 8,
      minuscula: /[a-z]/.test(s),
      maiuscula: /[A-Z]/.test(s),
      numero: /\d/.test(s),
      simbolo: /[^A-Za-z0-9]/.test(s),
    };
    let pontos = Object.values(criterios).filter(Boolean).length - 1;
    if (s.length >= 12) pontos += 1;
    if (/^(.)\1+$/.test(s) || /^(123|abc|senha|password|qwerty)/i.test(s)) pontos = Math.min(pontos, 1);
    pontos = Math.max(0, Math.min(4, pontos));
    const niveis = ['Muito fraca', 'Fraca', 'Razoável', 'Forte', 'Muito forte'];
    return { pontos: s ? pontos : 0, nivel: s ? niveis[pontos] : '—', criterios: criterios };
  }

  // ================= Cupons =================
  const CUPONS = {
    VISITAETEC: { tipo: 'percentual', valor: 15, descricao: '15% OFF da Visita Etec' },
    PRIMEIRACOMPRA: { tipo: 'percentual', valor: 10, descricao: '10% OFF na primeira compra' },
    VYRO50: { tipo: 'fixo', valor: 50, minimo: 500, descricao: 'R$ 50 OFF acima de R$ 500' },
  };

  function aplicarCupom(codigo, subtotal) {
    const c = CUPONS[String(codigo || '').trim().toUpperCase()];
    if (!c) return { valido: false, desconto: 0, mensagem: 'Cupom inválido ou expirado.' };
    if (c.minimo && subtotal < c.minimo) {
      return { valido: false, desconto: 0, mensagem: 'Este cupom vale para compras acima de ' + formatarPreco(c.minimo) + '.' };
    }
    const desconto = c.tipo === 'percentual' ? arredondar(subtotal * c.valor / 100) : Math.min(c.valor, subtotal);
    return { valido: true, desconto: desconto, mensagem: c.descricao };
  }

  // ================= Tamanhos (ligado ao projeto de Sistemas Embarcados) =================
  // Comprimento do pé (cm) -> numeração BR aproximada
  const TABELA_PE = [
    [34, 22.0], [35, 22.5], [36, 23.5], [37, 24.0], [38, 25.0], [39, 25.5],
    [40, 26.5], [41, 27.0], [42, 28.0], [43, 28.5], [44, 29.5],
  ];

  function tamanhoPorPe(cm) {
    const v = Number(cm);
    if (!isFinite(v) || v < 20 || v > 32) return null;
    for (let i = 0; i < TABELA_PE.length; i++) {
      if (v <= TABELA_PE[i][1]) return TABELA_PE[i][0];
    }
    return null; // maior que 44
  }

  // ================= Catálogo: busca, filtro e ordenação =================
  function filtrarProdutos(lista, f) {
    const filtro = f || {};
    const termo = normalizar(filtro.busca);
    return lista.filter(function (p) {
      if (filtro.categoria && p.categoria !== filtro.categoria) return false;
      if (filtro.linha && p.linha !== filtro.linha) return false;
      if (filtro.tag && p.tags.indexOf(filtro.tag) === -1) return false;
      if (filtro.precoMax && p.preco > filtro.precoMax) return false;
      if (filtro.tamanho && !(p.estoque[filtro.tamanho] > 0)) return false;
      if (termo) {
        const alvo = normalizar(p.nome + ' ' + p.cor + ' ' + p.linha + ' ' + p.categoria + ' ' + p.modelo);
        const palavras = termo.split(/\s+/);
        for (let i = 0; i < palavras.length; i++) if (alvo.indexOf(palavras[i]) === -1) return false;
      }
      return true;
    });
  }

  function ordenarProdutos(lista, criterio) {
    const copia = lista.slice();
    switch (criterio) {
      case 'menor-preco': return copia.sort(function (a, b) { return a.preco - b.preco; });
      case 'maior-preco': return copia.sort(function (a, b) { return b.preco - a.preco; });
      case 'avaliacao': return copia.sort(function (a, b) { return b.avaliacao - a.avaliacao; });
      case 'nome': return copia.sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-BR'); });
      case 'mais-vendidos': return copia.sort(function (a, b) { return b.avaliacoes - a.avaliacoes; });
      default: return copia;
    }
  }

  /**
   * Bubble Sort "passo a passo" — usado no Laboratório para visualizar o algoritmo.
   * Devolve a lista de passos (comparações e trocas) em vez de só o resultado.
   */
  function bubbleSortPassos(valores) {
    const v = valores.slice();
    const passos = [];
    for (let i = 0; i < v.length - 1; i++) {
      let trocou = false;
      for (let j = 0; j < v.length - 1 - i; j++) {
        passos.push({ tipo: 'comparar', i: j, j: j + 1, estado: v.slice() });
        if (v[j] > v[j + 1]) {
          const tmp = v[j]; v[j] = v[j + 1]; v[j + 1] = tmp;
          trocou = true;
          passos.push({ tipo: 'trocar', i: j, j: j + 1, estado: v.slice() });
        }
      }
      passos.push({ tipo: 'fixar', i: v.length - 1 - i, estado: v.slice() });
      if (!trocou) break;
    }
    passos.push({ tipo: 'fim', estado: v.slice() });
    return passos;
  }

  // ================= Carrinho (Programação Orientada a Objetos) =================
  class Carrinho {
    #itens = []; // atributo privado: encapsulamento!

    constructor(itensIniciais) {
      if (Array.isArray(itensIniciais)) {
        this.#itens = itensIniciais.filter(function (i) { return i && i.id && i.qtd > 0; });
      }
    }

    static chave(id, tamanho) { return id + '::' + tamanho; }

    get itens() { return this.#itens.map(function (i) { return Object.assign({}, i); }); }

    get quantidadeTotal() {
      return this.#itens.reduce(function (t, i) { return t + i.qtd; }, 0);
    }

    get subtotal() {
      return arredondar(this.#itens.reduce(function (t, i) { return t + i.preco * i.qtd; }, 0));
    }

    adicionar(produto, tamanho, qtd) {
      const quantidade = Math.max(1, Number(qtd) || 1);
      const disponivel = produto.estoque ? (produto.estoque[tamanho] || 0) : Infinity;
      const chave = Carrinho.chave(produto.id, tamanho);
      const existente = this.#itens.find(function (i) { return i.chave === chave; });
      const atual = existente ? existente.qtd : 0;
      if (atual + quantidade > disponivel) {
        throw new Error(disponivel === 0 ? 'Tamanho esgotado.' : 'Só temos ' + disponivel + ' unidade(s) deste tamanho.');
      }
      if (existente) existente.qtd += quantidade;
      else {
        this.#itens.push({
          chave: chave, id: produto.id, nome: produto.nome, cor: produto.cor,
          preco: produto.preco, tamanho: tamanho, qtd: quantidade, max: disponivel,
        });
      }
      return this;
    }

    alterarQuantidade(chave, qtd) {
      const item = this.#itens.find(function (i) { return i.chave === chave; });
      if (!item) return this;
      const n = Math.floor(Number(qtd));
      if (!(n > 0)) return this.remover(chave);
      item.qtd = Math.min(n, item.max || n);
      return this;
    }

    remover(chave) {
      this.#itens = this.#itens.filter(function (i) { return i.chave !== chave; });
      return this;
    }

    limpar() { this.#itens = []; return this; }

    /** Total final: subtotal - cupom + frete */
    resumo(opcoes) {
      const o = opcoes || {};
      const subtotal = this.subtotal;
      const cupom = o.cupom ? aplicarCupom(o.cupom, subtotal) : null;
      const desconto = cupom && cupom.valido ? cupom.desconto : 0;
      const frete = typeof o.frete === 'number' ? o.frete : 0;
      const total = arredondar(Math.max(0, subtotal - desconto) + frete);
      return { subtotal: subtotal, desconto: desconto, frete: frete, total: total, pix: precoPix(total), parcelas: parcelamento(total), cupom: cupom };
    }

    toJSON() { return this.#itens; }
  }

  /** Exporta o carrinho como CSV (abre no Excel / Planilhas Google). */
  function carrinhoParaCSV(itens) {
    const linhas = [['Produto', 'Cor', 'Tamanho', 'Quantidade', 'Preço unitário', 'Total']];
    itens.forEach(function (i) {
      linhas.push([i.nome, i.cor, i.tamanho, i.qtd, i.preco.toFixed(2).replace('.', ','), (i.preco * i.qtd).toFixed(2).replace('.', ',')]);
    });
    return linhas.map(function (l) {
      return l.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(';');
    }).join('\r\n');
  }

  // ================= Fotos dos produtos =================
  const EXTENSOES_FOTO = ['jpg', 'png', 'webp', 'jpeg', 'avif'];

  /**
   * Ordem em que o site tenta carregar a foto de um produto:
   *  1) link colado na página #/fotos (fica só neste navegador);
   *  2) link salvo no arquivo js/fotos.js (vai junto com o projeto);
   *  3) arquivo na pasta img/produtos/ com o id do produto (funciona sem internet).
   * Se nenhuma carregar, a tela mostra a ilustração SVG (plano B).
   */
  function fontesFoto(id, links) {
    const l = links || {};
    const fontes = [];
    [l.navegador, l.projeto].forEach(function (u) { if (u && fontes.indexOf(u) === -1) fontes.push(u); });
    EXTENSOES_FOTO.forEach(function (ext) { fontes.push('img/produtos/' + id + '.' + ext); });
    return fontes;
  }

  function gerarNumeroPedido(data) {
    const d = data || new Date();
    const base = d.getFullYear().toString().slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    return 'VY' + base + '-' + String(Math.floor(Math.random() * 9000) + 1000);
  }

  return {
    FRETE_GRATIS_ACIMA: FRETE_GRATIS_ACIMA, DESCONTO_PIX: DESCONTO_PIX, TABELA_FRETE: TABELA_FRETE, TABELA_PE: TABELA_PE, CUPONS: CUPONS,
    formatarPreco: formatarPreco, arredondar: arredondar, precoPix: precoPix, parcelamento: parcelamento,
    percentualDesconto: percentualDesconto, normalizar: normalizar, escapeHTML: escapeHTML,
    limparCep: limparCep, cepValido: cepValido, formatarCep: formatarCep, regiaoPorUF: regiaoPorUF,
    regiaoPorCep: regiaoPorCep, calcularFrete: calcularFrete,
    validarCPF: validarCPF, formatarCPF: formatarCPF, validarCartao: validarCartao, validarEmail: validarEmail,
    forcaSenha: forcaSenha, aplicarCupom: aplicarCupom, tamanhoPorPe: tamanhoPorPe,
    filtrarProdutos: filtrarProdutos, ordenarProdutos: ordenarProdutos, bubbleSortPassos: bubbleSortPassos,
    Carrinho: Carrinho, carrinhoParaCSV: carrinhoParaCSV, gerarNumeroPedido: gerarNumeroPedido, fontesFoto: fontesFoto,
  };
});
