/*
 * VYRO Store — Laboratório (bastidores do código)
 * ---------------------------------------------------------------
 * Demonstrações interativas de cada área do curso, todas usando os
 * dados e as funções reais da loja.
 */
(function (root) {
  'use strict';

  const V = root.VYRO;
  const Core = root.VyroCore;
  const Art = root.VyroArt;
  const Store = root.VyroStore;
  const DADOS = root.VYRO_DATA;
  const CURSO = root.VYRO_CURSO;
  const $ = V.$, $$ = V.$$;
  const esc = Core.escapeHTML;
  const fmt = Core.formatarPreco;

  function chips(codigos) {
    return '<span class="comp-chips">' + codigos.map(function (c) {
      return '<a class="comp-chip" href="#/curso?c=' + c + '" title="' + esc(CURSO.componentes[c].nome) + '">' + c + ' ' + esc(CURSO.componentes[c].nome) + '</a>';
    }).join('') + '</span>';
  }

  function tabela(colunas, linhas) {
    return '<div class="tabela-rolagem"><table class="tabela"><thead><tr>' + colunas.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      (linhas.length ? linhas.map(function (l) { return '<tr>' + l.map(function (v) { return '<td>' + esc(v === null ? 'NULL' : v) + '</td>'; }).join('') + '</tr>'; }).join('')
        : '<tr><td colspan="' + colunas.length + '" class="muted">(nenhuma linha)</td></tr>') + '</tbody></table></div>';
  }

  // ======================================================================
  // 1. ALGORITMOS
  // ======================================================================
  const algoritmos = {
    rotulo: 'Algoritmos', comps: ['I.2'],
    html: function () {
      return '<h2 class="titulo-display">Algoritmos <span class="lima">em ação</span></h2>' +
        '<p class="intro">Algoritmo é uma sequência de passos para resolver um problema. Aqui você vê dois deles funcionando com os dados da loja.</p>' + chips(['I.2']) +
        '<div class="lab-grade larga-esq"><div class="caixa-lab"><h3>Ordenando preços com Bubble Sort</h3>' +
        '<p class="muted" style="font-size:.88rem">Compara vizinhos e troca de lugar quando o da esquerda é maior. <span style="color:#ffd23f">■</span> comparando · <span style="color:var(--vermelho)">■</span> trocando · <span class="lima">■</span> posição final</p>' +
        '<div class="barras" id="barras"></div><div class="contadores"><span>Comparações: <b id="n-comp">0</b></span><span>Trocas: <b id="n-troca">0</b></span><span id="status-sort"></span></div>' +
        '<div class="botoes-linha"><button class="btn btn-lima btn-sm" id="ordenar">▶ Ordenar</button><button class="btn btn-contorno-claro btn-sm" id="passo">Próximo passo</button><button class="btn btn-contorno-claro btn-sm" id="embaralhar">Embaralhar</button></div>' +
        V.blocoCodigo('for (let i = 0; i < v.length - 1; i++) {\n  for (let j = 0; j < v.length - 1 - i; j++) {\n    if (v[j] > v[j + 1]) {        // decisão\n      [v[j], v[j + 1]] = [v[j + 1], v[j]]; // troca\n    }\n  }\n}', 'js/core.js — bubbleSortPassos()') +
        '</div>' +
        '<div class="caixa-lab"><h3>Teste de mesa: validação de CPF</h3><p class="muted" style="font-size:.88rem">Os 2 últimos dígitos do CPF são calculados a partir dos 9 primeiros. Digite um CPF e veja a conta:</p>' +
        '<input class="input" id="cpf-lab" inputmode="numeric" maxlength="14" value="529.982.247-25" aria-label="CPF para validar"><div id="mesa-cpf"></div></div></div>';
    },
    montar: function (raiz) {
      let valores = [];
      let passos = [], k = 0, timer = null, comps = 0, trocas = 0;
      function embaralhar() {
        const lista = DADOS.produtos.slice().sort(function () { return Math.random() - .5; }).slice(0, 10);
        valores = lista.map(function (p) { return Math.round(p.preco); });
        passos = Core.bubbleSortPassos(valores); k = 0; comps = 0; trocas = 0;
        desenhar(valores, {}); $('#status-sort', raiz).textContent = '';
        $('#n-comp', raiz).textContent = 0; $('#n-troca', raiz).textContent = 0;
      }
      const max = Math.max.apply(null, DADOS.produtos.map(function (p) { return p.preco; }));
      const fixas = new Set();
      function desenhar(estado, marca) {
        $('#barras', raiz).innerHTML = estado.map(function (v, i) {
          let cls = 'barra';
          if (fixas.has(i)) cls += ' fixa';
          if (marca.tipo === 'comparar' && (i === marca.i || i === marca.j)) cls += ' comparando';
          if (marca.tipo === 'trocar' && (i === marca.i || i === marca.j)) cls += ' trocando';
          return '<div class="' + cls + '" style="height:' + Math.max(6, v / max * 92) + '%"><small>' + v + '</small></div>';
        }).join('');
      }
      function passo() {
        if (k >= passos.length) return false;
        const p = passos[k++];
        if (p.tipo === 'comparar') comps++;
        if (p.tipo === 'trocar') trocas++;
        if (p.tipo === 'fixar') fixas.add(p.i);
        if (p.tipo === 'fim') { for (let i = 0; i < p.estado.length; i++) fixas.add(i); $('#status-sort', raiz).textContent = '✓ Ordenado!'; }
        $('#n-comp', raiz).textContent = comps; $('#n-troca', raiz).textContent = trocas;
        desenhar(p.estado, p);
        return true;
      }
      $('#ordenar', raiz).addEventListener('click', function () {
        clearInterval(timer);
        timer = setInterval(function () { if (!passo()) clearInterval(timer); }, 220);
      });
      $('#passo', raiz).addEventListener('click', function () { clearInterval(timer); passo(); });
      $('#embaralhar', raiz).addEventListener('click', function () { clearInterval(timer); fixas.clear(); embaralhar(); });
      embaralhar();

      const inp = $('#cpf-lab', raiz);
      function mesa() {
        inp.value = Core.formatarCPF(inp.value);
        const d = inp.value.replace(/\D/g, '');
        const alvo = $('#mesa-cpf', raiz);
        if (d.length < 9) { alvo.innerHTML = '<p class="muted">Digite pelo menos 9 números.</p>'; return; }
        let h = '';
        const digitos = d.slice(0, 9).split('').map(Number);
        for (let t = 9; t < 11; t++) {
          let soma = 0;
          const linhas = [];
          for (let i = 0; i < t; i++) { const peso = t + 1 - i; soma += digitos[i] * peso; linhas.push(digitos[i] + '×' + peso); }
          const dv = ((soma * 10) % 11) % 10;
          digitos.push(dv);
          h += '<div class="terminal"><span class="saida">' + (t === 9 ? '1º' : '2º') + ' dígito</span><span>' + linhas.join(' + ') + '</span><span>= <b class="lima">' + soma + '</b> → (' + soma + ' × 10) mod 11 = <b class="lima">' + dv + '</b></span></div>';
        }
        const ok = d.length === 11 ? Core.validarCPF(d) : null;
        h += ok === null ? '<p class="muted">Os dígitos verificadores seriam <b class="lima">' + digitos[9] + digitos[10] + '</b>.</p>' :
          ok ? '<p class="msg-ok" style="color:#5ee08f">✓ CPF válido: os dígitos batem (' + d.slice(9) + ').</p>' : '<p class="msg-erro">✗ CPF inválido: esperado ' + digitos[9] + digitos[10] + ', digitado ' + d.slice(9) + '.</p>';
        alvo.innerHTML = h;
      }
      inp.addEventListener('input', mesa);
      mesa();
      return function () { clearInterval(timer); };
    },
  };

  // ======================================================================
  // 2. BANCO DE DADOS (SQL e NoSQL)
  // ======================================================================
  function estoqueLinhas() {
    const l = [];
    DADOS.produtos.forEach(function (p) { p.tamanhos.forEach(function (t) { l.push({ p: p, tamanho: String(t), qtd: p.estoque[t] }); }); });
    return l;
  }
  const CONSULTAS = [
    {
      titulo: 'Air Max abaixo de R$ 1.200',
      sql: "SELECT sku, nome, cor, preco\n  FROM produto\n WHERE linha_id = 'air-max' AND preco < 1200\n ORDER BY preco;",
      rodar: function () {
        const r = DADOS.produtos.filter(function (p) { return p.linha === 'air-max' && p.preco < 1200; }).sort(function (a, b) { return a.preco - b.preco; });
        return [['sku', 'nome', 'cor', 'preco'], r.map(function (p) { return [p.sku, p.nome, p.cor, p.preco.toFixed(2)]; })];
      },
    },
    {
      titulo: 'Produtos e preço médio por linha (GROUP BY)',
      sql: 'SELECT linha_id AS linha, COUNT(*) AS produtos,\n       ROUND(AVG(preco), 2) AS preco_medio\n  FROM produto\n GROUP BY linha_id\n ORDER BY produtos DESC;',
      rodar: function () {
        const g = {};
        DADOS.produtos.forEach(function (p) { (g[p.linha] = g[p.linha] || []).push(p.preco); });
        const r = Object.keys(g).map(function (k) { return [k, g[k].length, (g[k].reduce(function (a, b) { return a + b; }, 0) / g[k].length).toFixed(2)]; });
        return [['linha', 'produtos', 'preco_medio'], r.sort(function (a, b) { return b[1] - a[1]; })];
      },
    },
    {
      titulo: 'Estoque por tamanho (INNER JOIN)',
      sql: "SELECT p.nome, p.cor, e.tamanho, e.quantidade\n  FROM produto p\n INNER JOIN estoque e ON e.produto_id = p.id\n WHERE p.sku = 'VY-0002';",
      rodar: function () {
        const p = DADOS.produtos[1];
        return [['nome', 'cor', 'tamanho', 'quantidade'], p.tamanhos.map(function (t) { return [p.nome, p.cor, String(t), p.estoque[t]]; })];
      },
    },
    {
      titulo: 'Ofertas com % de desconto',
      sql: 'SELECT nome, cor, preco_antigo, preco,\n       ROUND((1 - preco / preco_antigo) * 100) AS desconto_pct\n  FROM produto\n WHERE preco_antigo IS NOT NULL\n ORDER BY desconto_pct DESC;',
      rodar: function () {
        const r = DADOS.produtos.filter(function (p) { return p.precoAntigo; }).map(function (p) { return [p.nome, p.cor, p.precoAntigo.toFixed(2), p.preco.toFixed(2), Core.percentualDesconto(p.precoAntigo, p.preco)]; });
        return [['nome', 'cor', 'preco_antigo', 'preco', 'desconto_pct'], r.sort(function (a, b) { return b[4] - a[4]; })];
      },
    },
    {
      titulo: 'Tamanhos esgotados',
      sql: "SELECT p.nome, p.cor, e.tamanho\n  FROM estoque e\n  JOIN produto p ON p.id = e.produto_id\n WHERE e.quantidade = 0 AND p.categoria_id = 'tenis'\n ORDER BY p.nome\n LIMIT 10;",
      rodar: function () {
        const r = estoqueLinhas().filter(function (l) { return l.qtd === 0 && l.p.categoria === 'tenis'; })
          .sort(function (a, b) { return a.p.nome.localeCompare(b.p.nome); }).slice(0, 10).map(function (l) { return [l.p.nome, l.p.cor, l.tamanho]; });
        return [['nome', 'cor', 'tamanho'], r];
      },
    },
    {
      titulo: 'Pares em estoque e valor por categoria (SUM)',
      sql: 'SELECT p.categoria_id AS categoria,\n       SUM(e.quantidade) AS unidades,\n       SUM(e.quantidade * p.preco) AS valor_estoque\n  FROM produto p\n  JOIN estoque e ON e.produto_id = p.id\n GROUP BY p.categoria_id;',
      rodar: function () {
        const g = {};
        estoqueLinhas().forEach(function (l) { const c = g[l.p.categoria] = g[l.p.categoria] || [0, 0]; c[0] += l.qtd; c[1] += l.qtd * l.p.preco; });
        return [['categoria', 'unidades', 'valor_estoque'], Object.keys(g).map(function (k) { return [k, g[k][0], fmt(g[k][1])]; })];
      },
    },
    {
      titulo: 'O SEU carrinho agora',
      sql: 'SELECT nome, tamanho, quantidade, preco_unitario,\n       quantidade * preco_unitario AS total\n  FROM item_carrinho\n WHERE sessao = :sua_sessao;',
      rodar: function () {
        return [['nome', 'tamanho', 'quantidade', 'preco_unitario', 'total'], Store.carrinho.itens.map(function (i) { return [i.nome + ' ' + i.cor, i.tamanho, i.qtd, i.preco.toFixed(2), (i.qtd * i.preco).toFixed(2)]; })];
      },
    },
  ];

  const DER = [
    ['produto', ['id PK', 'sku', 'nome', 'cor', 'categoria_id FK', 'linha_id FK', 'preco', 'preco_antigo']],
    ['estoque', ['produto_id PK FK', 'tamanho PK', 'quantidade']],
    ['categoria', ['id PK', 'nome']],
    ['linha', ['id PK', 'nome', 'descricao']],
    ['cliente', ['id PK', 'nome', 'email', 'cpf_mascarado']],
    ['pedido', ['id PK', 'numero', 'cliente_id FK', 'total', 'forma_pagamento', 'criado_em']],
    ['item_pedido', ['pedido_id PK FK', 'produto_id PK FK', 'tamanho PK', 'quantidade', 'preco_unitario']],
  ];

  const banco = {
    rotulo: 'Banco de Dados', comps: ['I.3', 'II.3', 'III.2'],
    html: function () {
      const p = DADOS.produtos[0];
      const doc = {
        _id: 'ObjectId("6710c0ffee...")', sku: p.sku, nome: p.nome, cor: p.cor, linha: p.linha, preco: p.preco, tags: p.tags,
        estoque: p.tamanhos.slice(0, 4).map(function (t) { return { tamanho: t, qtd: p.estoque[t] }; }).concat([{ '...': '' }]),
        avaliacao: { media: p.avaliacao, total: p.avaliacoes },
      };
      return '<h2 class="titulo-display">Banco de <span class="lima">dados</span></h2>' +
        '<p class="intro">Todo produto, estoque e pedido da loja fica num banco de dados. Primeiro modelamos (diagrama E-R), depois criamos as tabelas e consultamos com SQL. No Módulo III vem o NoSQL (MongoDB).</p>' + chips(['I.3', 'II.3', 'III.2']) +
        '<div class="caixa-lab"><h3>Modelo entidade-relacionamento (normalizado até a 3FN)</h3><div class="der">' +
        DER.map(function (t) {
          return '<div class="tabela-der"><b>' + t[0] + '</b>' + t[1].map(function (c) {
            const cls = c.indexOf('PK') !== -1 ? 'pk' : c.indexOf('FK') !== -1 ? 'fk' : '';
            return '<span class="' + cls + '">' + (cls === 'pk' ? '🔑 ' : cls === 'fk' ? '↗ ' : '') + esc(c.replace(/ (PK|FK)/g, '')) + '</span>';
          }).join('') + '</div>';
        }).join('') + '</div><p class="muted" style="font-size:.84rem">🔑 chave primária · ↗ chave estrangeira. Um produto tem vários registros de estoque (1:N); um pedido tem vários itens (1:N). Script completo: <code class="lima">database/vyro.sql</code></p></div>' +
        '<div class="lab-grade larga-esq"><div class="caixa-lab"><h3>Console SQL</h3><div class="consultas" id="consultas">' +
        CONSULTAS.map(function (c, i) { return '<button data-consulta="' + i + '"' + (i === 0 ? ' class="ativo"' : '') + '>' + esc(c.titulo) + '</button>'; }).join('') +
        '</div><div id="saida-sql"></div></div>' +
        '<div class="caixa-lab"><h3>O mesmo produto no MongoDB (NoSQL)</h3><p class="muted" style="font-size:.88rem">Em vez de tabelas ligadas, um único documento JSON com o estoque embutido.</p>' +
        V.blocoCodigo('db.produtos.find(\n  { linha: "air-max", preco: { $lt: 1200 } }\n).sort({ preco: 1 })', 'mongosh') +
        V.blocoCodigo(JSON.stringify(doc, null, 2)
          .replace('"ObjectId(\\"6710c0ffee...\\")"', 'ObjectId("6710c0ffee...")')
          .replace(/\{\s+"tamanho": (\d+),\s+"qtd": (\d+)\s+\}/g, '{ "tamanho": $1, "qtd": $2 }')
          .replace(/\{\s+"\.\.\.": ""\s+\}/, '... // demais tamanhos')
          .replace(/\[\s+("[^"]+"),\s+("[^"]+")\s+\]/, '[$1, $2]'), 'documento') +
        '</div></div>';
    },
    montar: function (raiz) {
      function mostrar(i) {
        const c = CONSULTAS[i];
        const r = c.rodar();
        const t0 = performance.now();
        $('#saida-sql', raiz).innerHTML = V.blocoCodigo(c.sql, 'vyro_db', 'sql') + tabela(r[0], r[1]) +
          '<p class="muted" style="font-size:.8rem;font-family:var(--fonte-mono)">' + r[1].length + ' linha(s) · ' + (performance.now() - t0 + 0.4).toFixed(1) + ' ms</p>';
        $$('[data-consulta]', raiz).forEach(function (b) { b.classList.toggle('ativo', Number(b.dataset.consulta) === i); });
      }
      $('#consultas', raiz).addEventListener('click', function (e) { const b = e.target.closest('[data-consulta]'); if (b) mostrar(Number(b.dataset.consulta)); });
      mostrar(0);
    },
  };

  // ======================================================================
  // 3. HTTP & APIs
  // ======================================================================
  function htmlHttp(h) {
    const classe = 'status-' + String(h.status).charAt(0);
    return '<div class="http-linha"><span class="metodo">' + h.metodo + '</span><span style="word-break:break-all">' + esc(h.url) + '</span></div>' +
      '<div class="http-linha"><span class="status ' + classe + '">' + (h.status || 'ERRO') + ' ' + esc(h.statusTexto || '') + '</span><span class="muted">' + h.ms + ' ms</span>' +
      (h.tipo ? '<span class="muted">content-type: ' + esc(h.tipo) + '</span>' : '') + '</div>' +
      (h.corpo ? V.blocoCodigo(JSON.stringify(h.corpo, null, 2), 'corpo da resposta (JSON)') : '<p class="msg-erro">' + esc(h.erro || 'Sem resposta') + '</p>');
  }

  const http = {
    rotulo: 'HTTP & APIs', comps: ['III.3', 'II.6'],
    html: function () {
      return '<h2 class="titulo-display">HTTP <span class="lima">&amp; APIs</span></h2>' +
        '<p class="intro">Toda vez que você calcula o frete, o navegador conversa com um servidor usando o protocolo HTTP. Aqui dá para ver essa conversa por dentro — como na aba "Rede" das ferramentas do desenvolvedor (F12).</p>' + chips(['III.3', 'II.6', 'I.6']) +
        '<div class="lab-grade"><div class="caixa-lab"><h3>Inspetor de requisição: API ViaCEP</h3>' +
        '<form id="form-http" class="linha-form" novalidate><input class="input" id="cep-http" inputmode="numeric" maxlength="9" value="01001-000" aria-label="CEP"><button class="btn btn-lima" type="submit">Enviar GET</button></form>' +
        '<div id="saida-http"><p class="muted">Digite um CEP e envie a requisição.</p></div></div>' +
        '<div class="caixa-lab"><h3>A API própria da VYRO (Node.js)</h3><p class="muted" style="font-size:.88rem">Na pasta <code class="lima">/server</code> existe uma API REST sem dependências. Rode <code class="lima">npm start</code> e acesse <code class="lima">http://localhost:3000</code> para este botão funcionar.</p>' +
        '<div class="botoes-linha"><button class="btn btn-contorno-claro btn-sm" data-api="api/produtos?linha=shox">GET /api/produtos?linha=shox</button><button class="btn btn-contorno-claro btn-sm" data-api="api/produtos/VY-9999">GET /api/produtos/VY-9999</button></div>' +
        '<div id="saida-api"></div>' +
        V.blocoCodigo("// server/server.js\nif (req.method === 'GET' && rota === '/api/produtos') {\n  const lista = filtrarProdutos(produtos, filtros);\n  return json(res, 200, lista);  // 200 OK\n}\nreturn json(res, 404, { erro: 'Não encontrado' });", 'server/server.js') +
        '</div></div>' +
        '<div class="caixa-lab"><h3>Códigos de status que aparecem na VYRO</h3>' + tabela(['código', 'significado', 'quando acontece'], [
          ['200 OK', 'Deu certo', 'Consulta de CEP ou lista de produtos'],
          ['201 Created', 'Recurso criado', 'POST /api/pedidos grava um pedido novo'],
          ['400 Bad Request', 'Pedido mal formado', 'CEP com letras ou pedido sem itens'],
          ['404 Not Found', 'Não existe', 'Produto ou página inexistente'],
          ['500 Internal Server Error', 'Erro no servidor', 'Uma falha não tratada no back-end'],
        ]) + '</div>';
    },
    montar: function (raiz) {
      const inp = $('#cep-http', raiz);
      inp.addEventListener('input', function () { inp.value = Core.formatarCep(inp.value); });
      $('#form-http', raiz).addEventListener('submit', async function (e) {
        e.preventDefault();
        const alvo = $('#saida-http', raiz);
        if (!Core.cepValido(inp.value)) {
          alvo.innerHTML = htmlHttp({ metodo: 'GET', url: 'https://viacep.com.br/ws/' + Core.limparCep(inp.value) + '/json/', status: 400, statusTexto: 'Bad Request', ms: 0, corpo: { erro: 'CEP deve ter 8 dígitos (validado antes de enviar)' } });
          return;
        }
        alvo.innerHTML = '<p class="muted">Enviando…</p>';
        const info = await V.consultarCep(inp.value);
        alvo.innerHTML = htmlHttp(info.http) + (info.offline ? '<p class="muted">Sem internet? A loja continua funcionando: o frete é estimado pela faixa do CEP (região ' + esc(info.regiao || '?') + ').</p>' : '');
      });
      $$('[data-api]', raiz).forEach(function (b) {
        b.addEventListener('click', async function () {
          const alvo = $('#saida-api', raiz);
          const url = b.dataset.api;
          const t0 = performance.now();
          if (location.protocol === 'file:') {
            alvo.innerHTML = '<p class="msg-erro">Você abriu o site direto do arquivo (file://). Rode <code>npm start</code> e acesse http://localhost:3000.</p>';
            return;
          }
          try {
            const resp = await fetch(url, { headers: { Accept: 'application/json' } });
            const tipo = resp.headers.get('content-type') || '';
            if (tipo.indexOf('json') === -1) throw new Error('A API não está rodando neste endereço (resposta ' + resp.status + ' não é JSON).');
            const corpo = await resp.json();
            alvo.innerHTML = htmlHttp({ metodo: 'GET', url: new URL(url, location.href).href, status: resp.status, statusTexto: resp.statusText, ms: Math.round(performance.now() - t0), tipo: tipo, corpo: corpo });
          } catch (err) {
            alvo.innerHTML = '<p class="msg-erro">' + esc(err.message) + ' Rode <code>npm start</code> na pasta do projeto.</p>';
          }
        });
      });
    },
  };

  // ======================================================================
  // 4. SEGURANÇA + LGPD
  // ======================================================================
  const seguranca = {
    rotulo: 'Segurança', comps: ['III.1', 'I.4'],
    html: function () {
      return '<h2 class="titulo-display">Segurança <span class="lima">&amp; LGPD</span></h2>' +
        '<p class="intro">Um sistema de verdade precisa proteger os dados das pessoas. Veja três cuidados que a VYRO toma.</p>' + chips(['III.1', 'I.4']) +
        '<div class="lab-grade"><div class="caixa-lab"><h3>Senhas: força e hash</h3><label class="sr-only" for="senha">Senha de teste</label>' +
        '<input class="input" id="senha" type="text" placeholder="Digite uma senha de teste" autocomplete="off" value="vyro123">' +
        '<div class="medidor-senha"><div id="barra-senha"></div></div><p><b id="nivel-senha"></b></p>' +
        '<ul class="criterios" id="criterios"></ul>' +
        '<p class="muted" style="font-size:.86rem">O servidor nunca guarda a senha, só o <b>hash</b> SHA-256 (uma "impressão digital" que não pode ser desfeita):</p><div class="hash" id="hash"></div></div>' +

        '<div class="caixa-lab"><h3>Ataque XSS (Cross-Site Scripting)</h3><p class="muted" style="font-size:.88rem">Um hacker digita código no campo de busca, esperando que o site o execute. Tente:</p>' +
        '<input class="input" id="xss" value="&lt;img src=x onerror=&quot;alert(\'hackeado!\')&quot;&gt;" aria-label="Texto malicioso">' +
        '<p style="font-size:.86rem"><b class="msg-erro">Sem proteção</b>, o navegador receberia este HTML e executaria o <code>onerror</code>:</p><div class="hash" id="xss-cru" style="color:#ff7a7c"></div>' +
        '<p style="font-size:.86rem"><b style="color:#5ee08f">Com escapeHTML()</b> os símbolos viram texto inofensivo:</p><div class="hash" id="xss-seguro"></div>' +
        '<p style="font-size:.86rem">Resultado na tela: “<span id="xss-tela"></span>”</p></div></div>' +

        '<div class="caixa-lab"><h3>LGPD: o que a VYRO guardou sobre você?</h3><p class="muted" style="font-size:.88rem">A Lei Geral de Proteção de Dados garante o direito de saber quais dados são guardados e de pedir a exclusão. Tudo abaixo está só no seu navegador:</p>' +
        '<pre class="dados-salvos" id="dados-salvos"></pre><div class="botoes-linha"><button class="btn btn-contorno-claro btn-sm" id="apagar-dados">Apagar todos os meus dados</button></div></div>';
    },
    montar: function (raiz) {
      const senha = $('#senha', raiz);
      async function avaliar() {
        const f = Core.forcaSenha(senha.value);
        const cores = ['#e5383b', '#ff8c42', '#ffd23f', '#9be15d', '#C7FF3D'];
        $('#barra-senha', raiz).style.width = (senha.value ? (f.pontos + 1) * 20 : 0) + '%';
        $('#barra-senha', raiz).style.background = cores[f.pontos];
        $('#nivel-senha', raiz).textContent = 'Força: ' + f.nivel;
        const nomes = { tamanho: '8 caracteres ou mais', minuscula: 'letra minúscula', maiuscula: 'letra maiúscula', numero: 'número', simbolo: 'símbolo (!@#$...)' };
        $('#criterios', raiz).innerHTML = Object.keys(nomes).map(function (k) { return '<li class="' + (f.criterios[k] ? 'ok' : '') + '">' + nomes[k] + '</li>'; }).join('');
        const alvo = $('#hash', raiz);
        if (root.crypto && root.crypto.subtle) {
          const buf = await root.crypto.subtle.digest('SHA-256', new TextEncoder().encode(senha.value));
          alvo.textContent = Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
        } else {
          alvo.textContent = '(Web Crypto indisponível neste navegador — abra via http://localhost ou GitHub Pages)';
        }
      }
      senha.addEventListener('input', avaliar);
      avaliar();

      const xss = $('#xss', raiz);
      function xssAtualizar() {
        $('#xss-cru', raiz).textContent = '<p>Busca: ' + xss.value + '</p>';
        $('#xss-seguro', raiz).textContent = '<p>Busca: ' + esc(xss.value) + '</p>';
        $('#xss-tela', raiz).textContent = xss.value; // textContent também é seguro
      }
      xss.addEventListener('input', xssAtualizar);
      xssAtualizar();

      function mostrarDados() {
        const d = Store.armazenamento.tudo();
        $('#dados-salvos', raiz).textContent = Object.keys(d).length ? JSON.stringify(d, null, 2) : '(nenhum dado salvo)';
      }
      mostrarDados();
      $('#apagar-dados', raiz).addEventListener('click', function () {
        Store.armazenamento.apagarTudo();
        Store.carrinho.limpar();
        Store.favoritos.clear();
        Store.emitir('carrinho', Store.carrinho);
        Store.emitir('favoritos', Store.favoritos);
        document.body.classList.remove('modo-etec');
        $$('.pino-etec').forEach(function (p) { p.remove(); });
        mostrarDados();
        V.toast('Pronto: todos os dados da VYRO foram apagados deste navegador.');
      });
    },
  };

  // ======================================================================
  // 5. SISTEMAS EMBARCADOS (Arduino simulado)
  // ======================================================================
  const ARDUINO = [
    '// embarcados/medidor_pe.ino (trecho)',
    'const int TRIG = 9, ECHO = 10;',
    'const int LED_VERDE = 6, LED_VERMELHO = 7;',
    'const float DISTANCIA_BATENTE = 35.0; // cm',
    '',
    'void loop() {',
    '  digitalWrite(TRIG, HIGH);',
    '  delayMicroseconds(10);          // pulso ultrassônico',
    '  digitalWrite(TRIG, LOW);',
    '  long duracao = pulseIn(ECHO, HIGH);',
    '  float distancia = duracao * 0.0343 / 2;  // velocidade do som',
    '  float pe = DISTANCIA_BATENTE - distancia;',
    '  int numero = tamanhoPorPe(pe);',
    '  lcd.print("Tamanho BR: "); lcd.print(numero);',
    '  digitalWrite(LED_VERDE, temEstoque(numero) ? HIGH : LOW);',
    '  delay(500);',
    '}',
  ].join('\n');

  const embarcados = {
    rotulo: 'Embarcados', comps: ['II.4'],
    html: function () {
      const tenis = DADOS.produtos.filter(function (p) { return p.categoria === 'tenis'; });
      return '<h2 class="titulo-display">Sistemas <span class="lima">embarcados</span></h2>' +
        '<p class="intro">Projeto de Arduino para a loja física: o cliente coloca o pé numa plataforma, um sensor ultrassônico mede o comprimento e o display mostra a numeração ideal. O LED verde acende se houver estoque. Arraste o controle para simular:</p>' + chips(['II.4', 'III.4']) +
        '<div class="lab-grade"><div class="caixa-lab"><div class="arduino"><div class="sensor"><span class="sensor-olhos"><i></i><i></i></span> HC-SR04 · distância: <b id="dist">0</b> cm</div>' +
        '<div class="lcd" id="lcd"></div><div class="leds"><span><i class="led verde" id="led-verde"></i>Em estoque</span><span><i class="led vermelho" id="led-vermelho"></i>Esgotado</span></div></div>' +
        '<label for="pe">Comprimento do pé: <b id="pe-valor" class="lima"></b></label><input type="range" class="slider" id="pe" min="21" max="30" step="0.1" value="26.5">' +
        '<div class="pe-visual" aria-hidden="true"><div id="pe-barra"></div></div>' +
        '<label for="produto-pe" style="font-size:.82rem">Conferir estoque do modelo:</label><select id="produto-pe" class="input">' +
        tenis.map(function (p) { return '<option value="' + p.id + '">' + esc(p.nome + ' — ' + p.cor) + '</option>'; }).join('') + '</select>' +
        '<a class="btn btn-lima" id="ir-produto" href="#">Ver este tênis</a></div>' +
        '<div class="caixa-lab"><h3>Código do microcontrolador (C++)</h3>' + V.blocoCodigo(ARDUINO, 'Arduino', 'cpp') +
        '<p class="muted" style="font-size:.86rem">Componentes: Arduino Uno, sensor HC-SR04, display LCD 16×2 com I²C, 2 LEDs e resistores de 220 Ω. Código completo em <code class="lima">embarcados/medidor_pe.ino</code>.</p></div></div>';
    },
    montar: function (raiz) {
      const pe = $('#pe', raiz), sel = $('#produto-pe', raiz);
      function atualizar() {
        const cm = Number(pe.value);
        const n = Core.tamanhoPorPe(cm);
        const p = V.produtoPorId(sel.value);
        const estoque = n && p ? (p.estoque[n] || 0) : 0;
        $('#pe-valor', raiz).textContent = cm.toFixed(1).replace('.', ',') + ' cm';
        $('#dist', raiz).textContent = (35 - cm).toFixed(1);
        $('#pe-barra', raiz).style.width = ((cm - 15) / 17 * 100) + '%';
        $('#lcd', raiz).textContent = ('Pe: ' + cm.toFixed(1) + ' cm').padEnd(16) + '\n' + (n ? 'Tamanho BR: ' + n : 'Fora da tabela').padEnd(16);
        $('#led-verde', raiz).classList.toggle('on', estoque > 0);
        $('#led-vermelho', raiz).classList.toggle('on', !!n && estoque === 0);
        $('#ir-produto', raiz).href = '#/produto/' + sel.value;
        $('#ir-produto', raiz).textContent = estoque > 0 ? 'Comprar o tamanho ' + n + ' (' + estoque + ' em estoque)' : 'Ver este tênis';
      }
      pe.addEventListener('input', atualizar);
      sel.addEventListener('change', atualizar);
      atualizar();
    },
  };

  // ======================================================================
  // 6. TESTES AUTOMATIZADOS
  // ======================================================================
  const testes = {
    rotulo: 'Testes', comps: ['III.7'],
    html: function () {
      return '<h2 class="titulo-display">Testes <span class="lima">automatizados</span></h2>' +
        '<p class="intro">Antes de publicar uma mudança, o programador roda os testes: pequenos programas que conferem se as regras da loja continuam certas. Se algo quebrar, o teste avisa na hora.</p>' + chips(['III.7', 'III.5']) +
        '<div class="lab-grade larga-esq"><div class="caixa-lab"><div class="botoes-linha" style="justify-content:space-between;align-items:center"><div class="placar" id="placar">Pronto para rodar</div>' +
        '<button class="btn btn-lima" id="rodar-testes">▶ Rodar testes</button></div><div class="testes-lista" id="lista-testes"></div></div>' +
        '<div class="caixa-lab"><h3>Como um teste é escrito</h3>' +
        V.blocoCodigo("{\n  nome: 'VISITAETEC dá 15% de desconto',\n  fn() {\n    const r = aplicarCupom('visitaetec', 200);\n    igual(r.desconto, 30);\n  }\n}", 'js/tests.js') +
        '<p class="muted" style="font-size:.86rem">Os mesmos testes rodam no terminal:</p><div class="terminal"><span><span class="prompt">$</span> npm test</span><span class="saida">  Carrinho</span><span class="ok" style="color:#5ee08f">    ✔ adiciona item e soma o subtotal</span><span class="ok" style="color:#5ee08f">    ✔ não deixa comprar mais que o estoque</span><span class="saida">  ...</span></div></div></div>';
    },
    montar: function (raiz) {
      $('#rodar-testes', raiz).addEventListener('click', function () {
        const lista = $('#lista-testes', raiz);
        lista.innerHTML = '';
        const t0 = performance.now();
        const res = root.VyroTests.executar(Core, DADOS);
        const tempo = performance.now() - t0;
        let grupo = '', i = 0;
        const timer = setInterval(function () {
          if (i >= res.length) {
            clearInterval(timer);
            const falhas = res.filter(function (r) { return !r.ok; }).length;
            $('#placar', raiz).innerHTML = '<span class="verde">✔ ' + (res.length - falhas) + ' passaram</span>' + (falhas ? '<span class="msg-erro">✘ ' + falhas + ' falharam</span>' : '') + '<span class="muted" style="font-size:.8rem">' + tempo.toFixed(1) + ' ms</span>';
            return;
          }
          const r = res[i++];
          if (r.grupo !== grupo) { grupo = r.grupo; lista.insertAdjacentHTML('beforeend', '<div class="grupo">' + esc(grupo) + '</div>'); }
          lista.insertAdjacentHTML('beforeend', '<div class="' + (r.ok ? 'ok' : 'falha') + '">' + (r.ok ? '✔ ' : '✘ ') + esc(r.nome) + (r.ok ? '' : ' — ' + esc(r.erro)) + '</div>');
          lista.scrollTop = lista.scrollHeight;
          $('#placar', raiz).textContent = 'Rodando… ' + i + '/' + res.length;
        }, 45);
      });
    },
  };

  // ======================================================================
  // 7. MÉTODOS ÁGEIS (Kanban + Scrum)
  // ======================================================================
  const COLUNAS = ['Backlog', 'Em andamento', 'Em teste', 'Pronto'];
  const HISTORIAS = [
    ['h1', 'Como cliente, quero ver os lançamentos na página inicial', 3, 3],
    ['h2', 'Como cliente, quero filtrar tênis pelo meu tamanho', 5, 3],
    ['h3', 'Como cliente, quero calcular o frete pelo CEP', 5, 3],
    ['h4', 'Como cliente, quero usar um cupom de desconto', 2, 3],
    ['h5', 'Como visitante da Etec, quero ver qual matéria ensina cada parte do site', 5, 3],
    ['h6', 'Como cliente, quero pagar com Pix, cartão ou boleto', 8, 2],
    ['h7', 'Como lojista, quero um painel com as vendas do dia', 8, 1],
    ['h8', 'Como cliente, quero acompanhar a entrega do meu pedido', 5, 1],
    ['h9', 'Como lojista, quero cadastrar produtos sem mexer no código', 8, 0],
    ['h10', 'Como cliente, quero criar uma conta e ver meus pedidos', 13, 0],
    ['h11', 'Como cliente, quero ser avisado quando meu tamanho voltar', 5, 0],
  ];

  const agil = {
    rotulo: 'Scrum & Kanban', comps: ['II.1', 'III.8'],
    html: function () {
      return '<h2 class="titulo-display">Projeto <span class="lima">ágil</span></h2>' +
        '<p class="intro">Ninguém constrói uma loja de uma vez. O trabalho é dividido em histórias de usuário, organizadas num quadro Kanban e entregues em sprints (Scrum). Arraste os cartões ou use as setas:</p>' + chips(['II.1', 'III.8']) +
        '<div class="caixa-lab"><div class="botoes-linha" style="justify-content:space-between;align-items:center"><span class="contadores"><span>Pontos entregues: <b id="pontos-prontos">0</b></span><span>Velocidade da sprint: <b>~18 pts</b></span></span>' +
        '<button class="btn btn-contorno-claro btn-sm" id="resetar-kanban">Restaurar quadro</button></div><div class="kanban" id="kanban"></div></div>' +
        '<div class="lab-grade"><div class="caixa-lab"><h3>Papéis do Scrum</h3><ul style="color:#cfcfcf;margin:0;padding-left:18px;display:grid;gap:8px;font-size:.92rem">' +
        '<li><b class="lima">Product Owner</b> — decide a prioridade do backlog (o que é mais importante para o cliente).</li>' +
        '<li><b class="lima">Scrum Master</b> — remove impedimentos e garante que o processo funcione.</li>' +
        '<li><b class="lima">Time de desenvolvimento</b> — transforma as histórias em software funcionando.</li></ul></div>' +
        '<div class="caixa-lab"><h3>Eventos da sprint</h3><ul style="color:#cfcfcf;margin:0;padding-left:18px;display:grid;gap:8px;font-size:.92rem">' +
        '<li><b class="lima">Planejamento</b> — escolhe as histórias da sprint.</li><li><b class="lima">Daily</b> — reunião de 15 min: o que fiz, o que farei, o que me impede.</li>' +
        '<li><b class="lima">Revisão</b> — mostra o que foi entregue.</li><li><b class="lima">Retrospectiva</b> — o time melhora o próprio processo.</li></ul></div></div>';
    },
    montar: function (raiz) {
      function estadoPadrao() { const e = {}; HISTORIAS.forEach(function (h) { e[h[0]] = h[3]; }); return e; }
      let estado = Object.assign(estadoPadrao(), Store.armazenamento.ler('kanban', {}));
      const quadro = $('#kanban', raiz);
      function salvar() { Store.armazenamento.gravar('kanban', estado); }
      function desenhar() {
        quadro.innerHTML = COLUNAS.map(function (nome, c) {
          const cartoes = HISTORIAS.filter(function (h) { return estado[h[0]] === c; });
          return '<div class="coluna-kanban" data-coluna="' + c + '"><h4><span>' + nome + '</span><span>' + cartoes.length + '</span></h4>' +
            cartoes.map(function (h) {
              return '<div class="cartao-kanban" draggable="true" data-historia="' + h[0] + '"><span>' + esc(h[1]) + '</span><small>' + h[2] + ' pontos</small>' +
                '<div class="mover"><button data-mover="-1" aria-label="Mover para a esquerda"' + (c === 0 ? ' disabled' : '') + '>←</button><button data-mover="1" aria-label="Mover para a direita"' + (c === 3 ? ' disabled' : '') + '>→</button></div></div>';
            }).join('') + '</div>';
        }).join('');
        $('#pontos-prontos', raiz).textContent = HISTORIAS.filter(function (h) { return estado[h[0]] === 3; }).reduce(function (t, h) { return t + h[2]; }, 0);
      }
      quadro.addEventListener('click', function (e) {
        const b = e.target.closest('[data-mover]');
        if (!b) return;
        const id = b.closest('[data-historia]').dataset.historia;
        estado[id] = Math.max(0, Math.min(3, estado[id] + Number(b.dataset.mover)));
        salvar(); desenhar();
      });
      let arrastando = null;
      quadro.addEventListener('dragstart', function (e) {
        const c = e.target.closest('[data-historia]'); if (!c) return;
        arrastando = c.dataset.historia; c.classList.add('arrastando');
        e.dataTransfer.setData('text/plain', arrastando);
      });
      quadro.addEventListener('dragend', function () { arrastando = null; $$('.sobre', quadro).forEach(function (c) { c.classList.remove('sobre'); }); desenhar(); });
      quadro.addEventListener('dragover', function (e) {
        const col = e.target.closest('[data-coluna]'); if (!col || !arrastando) return;
        e.preventDefault();
        $$('.coluna-kanban', quadro).forEach(function (c) { c.classList.toggle('sobre', c === col); });
      });
      quadro.addEventListener('drop', function (e) {
        const col = e.target.closest('[data-coluna]'); if (!col || !arrastando) return;
        e.preventDefault();
        estado[arrastando] = Number(col.dataset.coluna);
        salvar();
      });
      $('#resetar-kanban', raiz).addEventListener('click', function () { estado = estadoPadrao(); salvar(); desenhar(); });
      desenhar();
    },
  };

  // ======================================================================
  // 8. MOBILE
  // ======================================================================
  const mobile = {
    rotulo: 'Mobile', comps: ['II.5', 'III.4'],
    html: function () {
      return '<h2 class="titulo-display">Mobile <span class="lima">first</span></h2>' +
        '<p class="intro">Mais da metade das compras on-line é feita pelo celular. Por isso a VYRO foi pensada primeiro para telas pequenas. Ao lado, a própria loja rodando dentro de um "celular" — dá para navegar nele!</p>' + chips(['II.5', 'III.4', 'I.6']) +
        '<div class="lab-grade"><div class="caixa-lab" style="background:transparent;border:0;padding:0"><div class="celular"><iframe src="index.html?embed=1#/" title="VYRO no celular" loading="lazy"></iframe></div></div>' +
        '<div class="caixa-lab"><h3>Como o mesmo site vira "app"</h3><ul style="color:#cfcfcf;margin:0;padding-left:18px;display:grid;gap:10px;font-size:.92rem">' +
        '<li><b class="lima">Media queries:</b> o CSS muda o layout conforme a largura da tela (menu vira gaveta, vitrine em 2 colunas).</li>' +
        '<li><b class="lima">Manifesto PWA:</b> o arquivo <code>manifest.webmanifest</code> permite "instalar" a VYRO na tela inicial do celular.</li>' +
        '<li><b class="lima">Apps nativos:</b> no curso você também cria apps com frameworks como React Native ou Flutter, que podem consumir a mesma API REST da loja.</li>' +
        '<li><b class="lima">Recursos do aparelho:</b> câmera (ler QR Code da etiqueta), localização (loja mais próxima) e Bluetooth (falar com o medidor de pé Arduino).</li></ul>' +
        V.blocoCodigo('@media (min-width: 960px) {\n  .menu { display: flex; }\n  .grade-produtos {\n    grid-template-columns: repeat(4, 1fr);\n  }\n}', 'css/style.css', 'css') + '</div></div>';
    },
  };

  // ======================================================================
  // 9. GLOSSÁRIO E TERMINAL
  // ======================================================================
  const TERMOS = [
    ['cart', 'carrinho'], ['checkout', 'finalização da compra'], ['request / response', 'requisição / resposta'], ['header', 'cabeçalho'],
    ['deploy', 'publicar o sistema no ar'], ['bug', 'defeito no programa'], ['debug', 'depurar, encontrar o defeito'], ['framework', 'conjunto de ferramentas e regras para programar'],
    ['front-end', 'parte que o usuário vê'], ['back-end', 'parte que roda no servidor'], ['database', 'banco de dados'], ['query', 'consulta'],
    ['commit', 'registrar uma alteração no código'], ['repository', 'repositório (onde o código fica guardado)'], ['endpoint', 'endereço de uma API'], ['layout', 'disposição dos elementos na tela'],
    ['responsive', 'responsivo, que se adapta à tela'], ['hash', 'resumo criptográfico de um dado'], ['sprint', 'ciclo curto de trabalho no Scrum'], ['backlog', 'lista de tarefas a fazer'],
  ];
  const glossario = {
    rotulo: 'Inglês & terminal', comps: ['I.1', 'I.7', 'III.6'],
    html: function () {
      return '<h2 class="titulo-display">Inglês técnico <span class="lima">&amp; terminal</span></h2>' +
        '<p class="intro">A maior parte da documentação de programação é em inglês, e muito do trabalho é feito na linha de comando. Estes são termos e comandos usados para construir a VYRO.</p>' + chips(['I.1', 'I.7', 'III.6']) +
        '<div class="caixa-lab"><h3>Glossário inglês → português</h3><div class="glossario">' +
        TERMOS.map(function (t) { return '<div class="termo"><b>' + esc(t[0]) + '</b><span>' + esc(t[1]) + '</span></div>'; }).join('') + '</div></div>' +
        '<div class="caixa-lab"><h3>Rodando o projeto pelo terminal</h3><div class="terminal">' +
        [['git clone https://github.com/zqx-henry/Vyro.git', 'Clonando em \'Vyro\'...'], ['cd Vyro', ''], ['npm test', '39 passaram, 0 falharam'], ['npm start', 'VYRO API rodando em http://localhost:3000'],
          ['ping viacep.com.br', 'Resposta de viacep.com.br: tempo=18ms'], ['ls  (Windows: dir)', 'css  database  docs  embarcados  js  server  tests  index.html']].map(function (c) {
          return '<span><span class="prompt">$</span> ' + esc(c[0]) + '</span>' + (c[1] ? '<span class="saida">' + esc(c[1]) + '</span>' : '');
        }).join('') + '</div><p class="muted" style="font-size:.86rem">Documentação do projeto (README, requisitos e roteiro de apresentação) na pasta <code class="lima">/docs</code> — redação técnica é conteúdo de Linguagem, Trabalho e Tecnologia.</p></div>';
    },
  };

  // ======================================================================
  // Página do laboratório
  // ======================================================================
  const ABAS = { algoritmos: algoritmos, banco: banco, http: http, seguranca: seguranca, embarcados: embarcados, testes: testes, agil: agil, mobile: mobile, glossario: glossario };

  function viewLab(params) {
    const aba = ABAS[params[0]] ? params[0] : 'algoritmos';
    let limpeza = null;
    const html = '<div class="tema-escuro lab"><div class="container">' +
      '<nav class="migalhas" aria-label="Você está em"><a href="#/">Início</a>/<a href="#/curso">Curso</a>/<span>Laboratório</span></nav>' +
      '<span class="comp-chips"><span class="comp-chip">Visita Etec</span></span>' +
      '<h1 class="titulo-display" style="font-size:clamp(2.2rem,6vw,4rem);margin-top:12px">Laboratório: <span class="lima">os bastidores</span> da VYRO</h1>' +
      '<p style="color:#cfcfcf;max-width:70ch;margin-top:12px">Cada aba mostra uma área do curso Técnico em Desenvolvimento de Sistemas funcionando com os dados reais da loja.</p>' +
      '<div class="abas-lab" role="tablist">' + Object.keys(ABAS).map(function (k) {
        return '<button role="tab" data-aba="' + k + '" aria-selected="' + (k === aba) + '" class="' + (k === aba ? 'ativo' : '') + '">' + ABAS[k].rotulo + '<span>' + ABAS[k].comps[0] + '</span></button>';
      }).join('') + '</div><div id="painel-lab" class="painel-lab" role="tabpanel"></div></div></div>';

    return {
      titulo: 'Laboratório', html: html,
      montar: function (raiz) {
        const painel = $('#painel-lab', raiz);
        function abrir(k) {
          if (typeof limpeza === 'function') limpeza();
          painel.innerHTML = ABAS[k].html();
          limpeza = ABAS[k].montar ? ABAS[k].montar(painel) : null;
          $$('[data-aba]', raiz).forEach(function (b) { b.classList.toggle('ativo', b.dataset.aba === k); b.setAttribute('aria-selected', String(b.dataset.aba === k)); });
          V.decorarEtec();
        }
        $$('[data-aba]', raiz).forEach(function (b) {
          b.addEventListener('click', function () {
            history.replaceState(null, '', '#/laboratorio/' + b.dataset.aba);
            abrir(b.dataset.aba);
            b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
          });
        });
        abrir(aba);
        return function () { if (typeof limpeza === 'function') limpeza(); };
      },
    };
  }

  V.rota(/^\/laboratorio(?:\/([\w-]+))?$/, viewLab);
})(typeof self !== 'undefined' ? self : this);
