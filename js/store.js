/*
 * VYRO Store — Estado da aplicação + persistência no navegador
 * ---------------------------------------------------------------
 * Componente: I.6 Programação Web I (Cookies e LocalStorage)
 *
 * O LocalStorage funciona como um pequeno banco chave-valor dentro do
 * navegador. Tudo é envolvido em try/catch porque ele pode estar
 * bloqueado (aba anônima, configurações de privacidade etc.).
 */
(function (root) {
  'use strict';
  const Core = root.VyroCore;
  const PREFIXO = 'vyro:';

  const armazenamento = {
    ler: function (chave, padrao) {
      try {
        const v = localStorage.getItem(PREFIXO + chave);
        return v === null ? padrao : JSON.parse(v);
      } catch (e) { return padrao; }
    },
    gravar: function (chave, valor) {
      try { localStorage.setItem(PREFIXO + chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: segue só em memória */ }
    },
    remover: function (chave) {
      try { localStorage.removeItem(PREFIXO + chave); } catch (e) { /* ignora */ }
    },
    /** Tudo o que a VYRO guardou (usado na tela de LGPD do Laboratório). */
    tudo: function () {
      const dados = {};
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.indexOf(PREFIXO) === 0) dados[k] = JSON.parse(localStorage.getItem(k));
        }
      } catch (e) { /* ignora */ }
      return dados;
    },
    apagarTudo: function () {
      try {
        Object.keys(armazenamento.tudo()).forEach(function (k) { localStorage.removeItem(k); });
      } catch (e) { /* ignora */ }
    },
  };

  // ---------- Eventos simples (padrão observador) ----------
  const ouvintes = {};
  function on(evento, fn) { (ouvintes[evento] = ouvintes[evento] || []).push(fn); }
  function emitir(evento, dado) { (ouvintes[evento] || []).forEach(function (fn) { fn(dado); }); }

  // ---------- Carrinho ----------
  const carrinho = new Core.Carrinho(armazenamento.ler('carrinho', []));
  function salvarCarrinho() {
    armazenamento.gravar('carrinho', carrinho.toJSON());
    emitir('carrinho', carrinho);
  }

  // ---------- Favoritos ----------
  const favoritos = new Set(armazenamento.ler('favoritos', []));
  function alternarFavorito(id) {
    if (favoritos.has(id)) favoritos.delete(id); else favoritos.add(id);
    armazenamento.gravar('favoritos', Array.from(favoritos));
    emitir('favoritos', favoritos);
    return favoritos.has(id);
  }

  root.VyroStore = {
    armazenamento: armazenamento,
    on: on,
    emitir: emitir,
    carrinho: carrinho,
    salvarCarrinho: salvarCarrinho,
    favoritos: favoritos,
    alternarFavorito: alternarFavorito,
    get cupom() { return armazenamento.ler('cupom', ''); },
    set cupom(v) { if (v) armazenamento.gravar('cupom', v); else armazenamento.remover('cupom'); emitir('carrinho', carrinho); },
    get cep() { return armazenamento.ler('cep', ''); },
    set cep(v) { armazenamento.gravar('cep', v); },
    get modoEtec() { return armazenamento.ler('modo-etec', false); },
    set modoEtec(v) { armazenamento.gravar('modo-etec', !!v); },
    get consentimento() { return armazenamento.ler('consentimento', null); },
    set consentimento(v) { armazenamento.gravar('consentimento', v); },
    get ultimoPedido() { return armazenamento.ler('ultimo-pedido', null); },
    set ultimoPedido(v) { armazenamento.gravar('ultimo-pedido', v); },
  };
})(typeof self !== 'undefined' ? self : this);
