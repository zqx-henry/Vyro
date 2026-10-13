/*
 * VYRO Store — Aplicação de página única (SPA)
 * ---------------------------------------------------------------
 * Componentes: I.6 Programação Web I (DOM, eventos, fetch, JSON)
 *              III.5 Programação Web III (SPA, rotas, componentes, estado)
 *
 * Como funciona: o endereço depois do "#" (ex.: #/produto/dunk-low-panda)
 * é lido pelo roteador, que escolhe a "view" certa e desenha só o miolo
 * da página dentro de <main id="app">. O navegador nunca recarrega.
 */
(function (root) {
  'use strict';

  const Core = root.VyroCore;
  const Art = root.VyroArt;
  const Store = root.VyroStore;
  const DADOS = root.VYRO_DATA;
  const CURSO = root.VYRO_CURSO;

  const $ = function (sel, el) { return (el || document).querySelector(sel); };
  const $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };
  const esc = Core.escapeHTML;
  const fmt = Core.formatarPreco;

  // ======================================================================
  // Ícones (SVG em linha)
  // ======================================================================
  const ICONES = {
    busca: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    coracao: '<path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3.1 4.5 6.6 4.5c2 0 3.4 1.1 5.4 3.1 2-2 3.4-3.1 5.4-3.1 3.5 0 5.4 3.7 3.8 6.9C19 15.6 12 20 12 20z"/>',
    sacola: '<path d="M5 8h14l-1.2 12H6.2L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    direita: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    esquerda: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    caminhao: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    cartao: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    troca: '<path d="M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M20 4v4h-4M4 20v-4h4"/>',
    escudo: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="m9 12 2 2 4-4"/>',
    estrela: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    pix: '<path d="M12 3l9 9-9 9-9-9z"/><path d="M8.5 12h7"/>',
    boleto: '<path d="M4 6v12M7 6v12M10 6v12M14 6v12M17 6v12M20 6v12"/>',
    diploma: '<path d="M12 4 2 9l10 5 10-5-10-5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
    codigo: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    regua: '<path d="M3 15 15 3l6 6L9 21z"/><path d="m7 11 2 2M10 8l2 2M13 5l2 2"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  };
  function icone(nome, cls) {
    const preenchido = nome === 'estrela';
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="' + (preenchido ? 'currentColor' : 'none') +
      '" stroke="currentColor" stroke-width="' + (preenchido ? 0 : 2) + '" stroke-linecap="round" stroke-linejoin="round">' + ICONES[nome] + '</svg>';
  }

  // ======================================================================
  // Realce de sintaxe simples para os blocos de código do Modo Etec / Lab
  // ======================================================================
  const PALAVRAS = 'const|let|var|function|return|if|else|for|while|class|new|await|async|try|catch|this|static|get|set|true|false|null|import|export|' +
    'SELECT|FROM|WHERE|JOIN|INNER|LEFT|ON|GROUP|BY|ORDER|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|DATABASE|PRIMARY|KEY|FOREIGN|REFERENCES|' +
    'BEGIN|COMMIT|ROLLBACK|AS|AND|OR|NOT|NULL|IS|COUNT|AVG|SUM|DESC|ASC|LIMIT|HAVING|DISTINCT|void|setup|loop|int|float|POST|GET|HTTP';
  function realcar(codigo, linguagem) {
    const comentario = linguagem === 'sql' ? '--[^\\n]*' : '\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/';
    const re = new RegExp('(' + comentario + ')|(\'(?:[^\'\\\\\\n]|\\\\.)*\'|"(?:[^"\\\\\\n]|\\\\.)*"|`(?:[^`\\\\]|\\\\.)*`)|\\b(' + PALAVRAS + ')\\b|\\b(\\d+(?:\\.\\d+)?)\\b', 'g');
    let saida = '', ultimo = 0, m;
    while ((m = re.exec(codigo)) !== null) {
      saida += esc(codigo.slice(ultimo, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n';
      saida += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      ultimo = re.lastIndex;
    }
    return saida + esc(codigo.slice(ultimo));
  }
  function blocoCodigo(codigo, titulo, linguagem) {
    return (titulo ? '<div class="codigo-titulo"><span>' + esc(titulo) + '</span><span>' + (linguagem || 'js') + '</span></div>' : '') +
      '<pre class="codigo"><code>' + realcar(codigo, linguagem) + '</code></pre>';
  }

  // ======================================================================
  // Utilidades de catálogo
  // ======================================================================
  const porId = {};
  DADOS.produtos.forEach(function (p) { porId[p.id] = p; });
  function produtoPorId(id) { return porId[id] || null; }
  function nomeLinha(id) { const l = DADOS.linhas.find(function (x) { return x.id === id; }); return l ? l.nome : id; }
  function nomeCategoria(id) { const c = DADOS.categorias.find(function (x) { return x.id === id; }); return c ? c.nome : id; }

  // ======================================================================
  // Fotos dos produtos (com plano B em SVG)
  // ======================================================================
  const fotoResolvida = {}; // id -> endereço que carregou, ou 'svg'

  function linksFoto(id) {
    const coladas = Store.armazenamento.ler('fotos', {});
    return { navegador: coladas[id] || null, projeto: (root.VYRO_FOTOS || {})[id] || null };
  }

  /** Foto do produto; se nenhuma fonte carregar, vira a ilustração SVG. */
  function midia(p, opcoes) {
    const o = opcoes || {};
    if (fotoResolvida[p.id] === 'svg') return Art.produto(p, { espelhar: o.espelhar });
    const fontes = fotoResolvida[p.id] ? [fotoResolvida[p.id]] : Core.fontesFoto(p.id, linksFoto(p.id));
    return '<img class="foto-produto' + (p.fotoCheia ? ' foto-cheia' : '') + (o.espelhar ? ' espelhada' : '') + '" src="' + esc(fontes[0]) + '" data-id="' + p.id +
      '" data-resto="' + esc(fontes.slice(1).join('|')) + '"' + (o.espelhar ? ' data-espelhar="1"' : '') +
      ' alt="' + esc(p.nome + ' ' + p.cor) + '" loading="' + (o.carregarJa ? 'eager' : 'lazy') + '" decoding="async">';
  }

  function avisarFoto(id, fonte) {
    document.dispatchEvent(new CustomEvent('vyro:foto', { detail: { id: id, fonte: fonte } }));
  }
  // Ouvintes globais na fase de captura, porque load/error de <img> não "borbulham".
  document.addEventListener('load', function (e) {
    const img = e.target;
    if (!img.classList || !img.classList.contains('foto-produto')) return;
    fotoResolvida[img.dataset.id] = img.getAttribute('src');
    avisarFoto(img.dataset.id, img.getAttribute('src'));
  }, true);
  document.addEventListener('error', function (e) {
    const img = e.target;
    if (!img.classList || !img.classList.contains('foto-produto')) return;
    const resto = img.dataset.resto ? img.dataset.resto.split('|') : [];
    if (resto.length) { img.dataset.resto = resto.slice(1).join('|'); img.src = resto[0]; return; }
    const p = produtoPorId(img.dataset.id);
    fotoResolvida[img.dataset.id] = 'svg';
    if (p) img.outerHTML = Art.produto(p, { espelhar: img.dataset.espelhar === '1' });
    avisarFoto(img.dataset.id, 'svg');
  }, true);

  function selos(p) {
    let s = '';
    const d = Core.percentualDesconto(p.precoAntigo, p.preco);
    if (d) s += '<span class="selo selo-vermelho">-' + d + '%</span>';
    if (p.tags.indexOf('lancamento') !== -1) s += '<span class="selo selo-lima">Lançamento</span>';
    if (p.tags.indexOf('mais-vendido') !== -1) s += '<span class="selo">Mais vendido</span>';
    return s;
  }

  function estrelas(p) {
    return '<span class="estrelas">' + icone('estrela') + '<b>' + p.avaliacao.toFixed(1).replace('.', ',') + '</b> (' + p.avaliacoes + ')</span>';
  }

  function cardProduto(p) {
    const fav = Store.favoritos.has(p.id);
    const parc = Core.parcelamento(p.preco);
    return '<article class="card-produto">' +
      '<a href="#/produto/' + p.id + '" class="card-imagem" aria-label="' + esc(p.nome + ' ' + p.cor) + '"><span class="selos">' + selos(p) + '</span>' + midia(p) + '</a>' +
      '<button class="btn-fav' + (fav ? ' ativo' : '') + '" data-action="fav" data-id="' + p.id + '" aria-pressed="' + fav + '" aria-label="Favoritar ' + esc(p.nome) + '">' + icone('coracao') + '</button>' +
      '<a href="#/produto/' + p.id + '" class="card-info">' +
      '<span class="card-linha">' + nomeLinha(p.linha) + '</span>' +
      '<span class="card-nome">' + esc(p.nome) + '</span>' +
      '<span class="card-cor">' + esc(p.cor) + '</span>' +
      '<span class="precos">' + (p.precoAntigo ? '<span class="preco-antigo">' + fmt(p.precoAntigo) + '</span>' : '') + '<span class="preco">' + fmt(p.preco) + '</span></span>' +
      '<span class="parcelas">' + parc.qtd + 'x de ' + fmt(parc.valor) + ' sem juros</span>' +
      '</a></article>';
  }

  function grade(lista, extra) {
    return '<div class="grade-produtos"' + (extra || '') + '>' + lista.map(cardProduto).join('') + '</div>';
  }

  // ======================================================================
  // API de CEP (ViaCEP) com plano B offline
  // ======================================================================
  async function consultarCep(cep) {
    const limpo = Core.limparCep(cep);
    const url = 'https://viacep.com.br/ws/' + limpo + '/json/';
    const inicio = performance.now();
    const controle = new AbortController();
    const timer = setTimeout(function () { controle.abort(); }, 5000);
    try {
      const resp = await fetch(url, { signal: controle.signal, headers: { Accept: 'application/json' } });
      const corpo = await resp.json();
      const http = {
        metodo: 'GET', url: url, status: resp.status, statusTexto: resp.statusText || (resp.ok ? 'OK' : ''),
        ms: Math.round(performance.now() - inicio), tipo: resp.headers.get('content-type'), corpo: corpo,
      };
      if (!resp.ok || corpo.erro) return { ok: false, motivo: 'CEP não encontrado.', http: http };
      return {
        ok: true, fonte: 'ViaCEP', http: http, cidade: corpo.localidade, uf: corpo.uf, bairro: corpo.bairro,
        logradouro: corpo.logradouro, regiao: Core.regiaoPorUF(corpo.uf),
      };
    } catch (e) {
      const regiao = Core.regiaoPorCep(limpo);
      return {
        ok: !!regiao, offline: true, fonte: 'estimativa local', regiao: regiao, cidade: null, uf: null,
        motivo: e.name === 'AbortError' ? 'A API demorou demais.' : 'Sem conexão com a API.',
        http: { metodo: 'GET', url: url, status: 0, statusTexto: 'Falha de rede', ms: Math.round(performance.now() - inicio), corpo: null, erro: e.message },
      };
    } finally {
      clearTimeout(timer);
    }
  }

  function htmlOpcoesFrete(info, subtotal, selecionavel, escolhida) {
    if (!info.ok) return '<p class="msg-erro">' + esc(info.motivo || 'Não foi possível calcular.') + '</p>';
    const opcoes = Core.calcularFrete(info.regiao, subtotal);
    const destino = info.cidade ? esc(info.cidade) + '/' + esc(info.uf) : 'Região ' + esc(info.regiao);
    let h = '<p class="destino">Sorocaba/SP → <b>' + destino + '</b>' + (info.offline ? ' <small>(sem internet: estimativa pela faixa do CEP)</small>' : '') + '</p>';
    h += '<div class="opcoes-frete" role="' + (selecionavel ? 'radiogroup' : 'list') + '">';
    opcoes.forEach(function (o, i) {
      const preco = o.preco === 0 ? '<b class="gratis">Grátis</b>' : '<b>' + fmt(o.preco) + '</b>';
      if (selecionavel) {
        const marcado = escolhida ? escolhida === o.id : i === 0;
        h += '<label class="opcao-frete"><span><input type="radio" name="frete" value="' + o.id + '"' + (marcado ? ' checked' : '') + '> ' + o.nome + ' · ' + o.prazo + '</span>' + preco + '</label>';
      } else {
        h += '<div class="opcao-frete" role="listitem"><span>' + o.nome + ' · ' + o.prazo + '</span>' + preco + '</div>';
      }
    });
    return h + '</div>';
  }

  function mascaraCep(input) {
    input.addEventListener('input', function () { input.value = Core.formatarCep(input.value); });
  }

  // Estado do frete escolhido no carrinho/checkout
  const frete = { info: null, escolhida: 'economico' };
  function precoFreteAtual(subtotal) {
    if (!frete.info || !frete.info.ok) return null;
    const o = Core.calcularFrete(frete.info.regiao, subtotal).find(function (x) { return x.id === frete.escolhida; });
    return o ? o.preco : null;
  }

  // ======================================================================
  // Toasts, modal e gaveta
  // ======================================================================
  function toast(mensagem, opcoes) {
    const o = opcoes || {};
    const caixa = $('#toasts');
    const t = document.createElement('div');
    t.className = 'toast' + (o.tipo === 'erro' ? ' erro' : '');
    t.setAttribute('role', 'status');
    t.innerHTML = '<span>' + mensagem + '</span>' + (o.link ? '<a href="' + o.link + '">' + o.linkTexto + '</a>' : '');
    caixa.appendChild(t);
    setTimeout(function () { t.classList.add('saindo'); setTimeout(function () { t.remove(); }, 320); }, o.duracao || 3200);
  }

  function modal(titulo, conteudo) {
    const m = document.createElement('div');
    m.className = 'modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML = '<div class="fundo" data-fechar></div><div class="janela"><button class="fechar" data-fechar aria-label="Fechar">✕</button><h2>' + titulo + '</h2>' + conteudo + '</div>';
    document.body.appendChild(m);
    const anterior = document.activeElement;
    function fechar() { m.remove(); document.removeEventListener('keydown', tecla); if (anterior) anterior.focus(); }
    function tecla(e) { if (e.key === 'Escape') fechar(); }
    m.addEventListener('click', function (e) { if (e.target.closest('[data-fechar]')) fechar(); });
    document.addEventListener('keydown', tecla);
    $('.fechar', m).focus();
    return { el: m, fechar: fechar };
  }

  // ======================================================================
  // MODO ETEC — etiquetas que mostram onde cada matéria aparece no site
  // ======================================================================
  function decorarEtec() {
    if (!document.body.classList.contains('modo-etec')) return;
    $$('[data-etec]').forEach(function (el) {
      if (el.querySelector(':scope > .pino-etec')) return;
      const t = CURSO.topicos[el.getAttribute('data-etec')];
      if (!t) return;
      // a etiqueta é posicionada em relação ao elemento; não mexe em fixed/sticky
      if (getComputedStyle(el).position === 'static') el.classList.add('etec-rel');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pino-etec';
      b.setAttribute('data-topico', el.getAttribute('data-etec'));
      b.setAttribute('aria-label', 'Modo Etec: ' + t.titulo);
      b.textContent = t.comps.join(' · ');
      el.insertBefore(b, el.firstChild);
    });
  }

  function definirModoEtec(ligado, avisar) {
    document.body.classList.toggle('modo-etec', ligado);
    Store.modoEtec = ligado;
    $('#btn-modo-etec').setAttribute('aria-pressed', String(ligado));
    if (ligado) decorarEtec();
    else {
      $$('.pino-etec').forEach(function (p) { p.remove(); });
      $$('.etec-rel').forEach(function (el) { el.classList.remove('etec-rel'); });
    }
    if (avisar) {
      toast(ligado ? 'Modo Etec ligado: clique nas etiquetas verdes <b>&lt;/&gt;</b>' : 'Modo Etec desligado');
    }
  }

  function abrirTopico(id) {
    const t = CURSO.topicos[id];
    if (!t) return;
    const g = $('#gaveta-etec');
    const comps = t.comps.map(function (c) {
      const comp = CURSO.componentes[c];
      return '<a href="#/curso?c=' + c + '"><span class="codigo-comp">' + c + '</span><span>' + esc(comp.nome) +
        '<small>Módulo ' + comp.modulo + ' · ' + comp.horas + ' horas</small></span></a>';
    }).join('');
    $('.conteudo', g).innerHTML =
      '<span class="comp-chips"><span class="comp-chip">Modo Etec</span></span>' +
      '<h2 id="gaveta-titulo">' + esc(t.titulo) + '</h2>' +
      '<p>' + esc(t.texto) + '</p>' +
      '<div class="gaveta-comp"><b class="lima" style="font-size:.78rem;text-transform:uppercase;letter-spacing:.08em">Onde se aprende no curso</b>' + comps + '</div>' +
      '<div>' + blocoCodigo(t.codigo, 'trecho do código', /SELECT|INSERT|BEGIN/.test(t.codigo) ? 'sql' : 'js') + '</div>' +
      '<a class="btn btn-lima" href="#/laboratorio">Ver mais no Laboratório ' + icone('direita') + '</a>';
    g.classList.add('aberta');
    $('.fechar', g).focus();
  }
  function fecharGaveta() { $('#gaveta-etec').classList.remove('aberta'); }

  // ======================================================================
  // ROTEADOR
  // ======================================================================
  const rotas = [];
  let limpezaAtual = null;
  let ultimoHash = null;
  function rota(padrao, view) { rotas.push({ padrao: padrao, view: view }); }

  function navegar() {
    const hash = location.hash.replace(/^#/, '') || '/';
    const partes = hash.split('?');
    const caminho = partes[0] || '/';
    const query = new URLSearchParams(partes[1] || '');
    let resultado = null;
    for (let i = 0; i < rotas.length; i++) {
      const m = caminho.match(rotas[i].padrao);
      if (m) { resultado = rotas[i].view(m.slice(1), query); break; }
    }
    if (!resultado) resultado = view404();
    if (resultado.redirecionar) { location.replace(resultado.redirecionar); return; }

    if (typeof limpezaAtual === 'function') limpezaAtual();
    limpezaAtual = null;

    const app = $('#app');
    app.innerHTML = resultado.html;
    document.title = (resultado.titulo ? resultado.titulo + ' | ' : '') + 'VYRO Store — Seu próximo Nike está aqui.';
    if (resultado.montar) limpezaAtual = resultado.montar(app, query) || null;
    // Mesma rota redesenhada (ex.: mudar quantidade no carrinho) mantém a rolagem.
    if (!resultado.manterRolagem && hash !== ultimoHash) window.scrollTo(0, 0);
    ultimoHash = hash;

    // Menu ativo
    $$('.menu a, .menu-mobile .painel a').forEach(function (a) {
      const href = a.getAttribute('href');
      a.classList.toggle('ativo', href === '#' + hash || (href !== '#/' && hash.indexOf(href.slice(1)) === 0 && href.indexOf('?') === -1));
    });
    $('#menu-mobile').classList.remove('aberto');
    fecharGaveta();
    decorarEtec();
    app.focus({ preventScroll: true });
  }

  // ======================================================================
  // VIEW: Home
  // ======================================================================
  function viewHome() {
    const p = produtoPorId;
    const slides = [
      { etiqueta: 'Novidades toda semana', titulo: 'Seu próximo <span class="marca-texto">Nike</span> está aqui.', texto: 'Air Max TN, Air Max 95, Shox, Air Force 1 e Dunk com entrega para todo o Brasil e 10x sem juros.', produto: p('air-max-plus-deadpool'), botoes: '<a class="btn btn-lima" href="#/produtos?tag=lancamento">Ver lançamentos</a><a class="btn btn-contorno-claro" href="#/produtos?tag=oferta">Ofertas</a>' },
      { etiqueta: 'Lançamento', titulo: 'Shox TL: as colunas <span class="lima">voltaram.</span>', texto: 'O amortecimento com efeito mola que marcou os anos 2000, agora na VYRO.', produto: p('shox-tl-black'), botoes: '<a class="btn btn-lima" href="#/produtos?linha=shox">Comprar Shox</a>' },
      { etiqueta: 'Collab', titulo: 'Corteiz x Air Max 95 <span class="lima">"Honey Black".</span>', texto: 'Preto com detalhes em amarelo-mel: um dos 95 mais disputados dos últimos anos. Também temos o TN "Deadpool" e o TN Patta "Barcelona".', produto: p('air-max-95-corteiz-honey-black'), botoes: '<a class="btn btn-lima" href="#/produto/air-max-95-corteiz-honey-black">Comprar agora</a><a class="btn btn-contorno-claro" href="#/produtos?linha=air-max">Ver Air Max</a>', classe: 'slide-mel' },
      { etiqueta: 'Visita Etec', titulo: 'Este site foi feito no <span class="lima">curso técnico.</span>', texto: 'A VYRO é um projeto de exemplo do curso Técnico em Desenvolvimento de Sistemas da Etec Fernando Prestes. Ligue o Modo Etec e veja o que se aprende em cada parte.', produto: p('air-force-1-07-white'), botoes: '<a class="btn btn-lima" href="#/curso">Conhecer o curso</a><button class="btn btn-contorno-claro" data-action="modo-etec">Ligar Modo Etec</button>' },
    ];
    const htmlSlides = slides.map(function (s, i) {
      const tag = i === 0 ? 'h1' : 'h2';
      return '<div class="slide ' + (s.classe || '') + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' de ' + slides.length + '"' + (i ? ' aria-hidden="true"' : '') + '>' +
        '<span class="slide-fundo-texto" aria-hidden="true">VYRO</span>' +
        '<div class="container slide-grade"><div><span class="etiqueta">' + s.etiqueta + '</span>' +
        '<' + tag + ' class="titulo-display">' + s.titulo + '</' + tag + '><p>' + s.texto + '</p><div class="slide-botoes">' + s.botoes + '</div></div>' +
        '<div class="slide-arte"><div class="palco">' + midia(s.produto, { carregarJa: true }) + '</div></div></div></div>';
    }).join('');

    const categorias = [
      { nome: 'Air Max', sub: 'TN, 95, 90 e 97', link: '#/produtos?linha=air-max', prod: p('air-max-95-og-neon') },
      { nome: 'Shox', sub: 'TL e R4', link: '#/produtos?linha=shox', prod: p('shox-tl-white-silver') },
      { nome: 'Air Force 1', sub: 'O clássico', link: '#/produtos?linha=air-force-1', prod: p('air-force-1-07-white') },
      { nome: 'Dunk', sub: 'Low e Retro', link: '#/produtos?linha=dunk', prod: p('dunk-low-panda') },
      { nome: 'Roupas', sub: 'Tech, NOCTA, Club', link: '#/produtos?categoria=roupas', prod: p('jaqueta-nike-tech-fleece-windrunner'), roupa: true },
      { nome: 'Acessórios', sub: 'Bonés, bolsas, meias', link: '#/produtos?categoria=acessorios', prod: p('bone-nike-club'), roupa: true },
    ].map(function (c) {
      return '<a class="categoria' + (c.roupa ? ' categoria-roupa' : '') + '" href="' + c.link + '"><span><h3>' + c.nome + '</h3><small>' + c.sub + '</small></span><span class="categoria-foto">' + midia(c.prod) + '</span></a>';
    }).join('');

    const lancamentos = Core.filtrarProdutos(DADOS.produtos, { tag: 'lancamento' });
    const maisVendidos = Core.ordenarProdutos(Core.filtrarProdutos(DADOS.produtos, { tag: 'mais-vendido' }), 'mais-vendidos').slice(0, 8);
    const ofertas = Core.filtrarProdutos(DADOS.produtos, { tag: 'oferta' }).slice(0, 4);

    const html =
      '<section class="hero" data-etec="banner" aria-roledescription="carrossel" aria-label="Destaques">' +
      '<div class="slides">' + htmlSlides + '</div>' +
      '<div class="hero-controles"><div class="container"><div class="hero-dots">' +
      slides.map(function (_, i) { return '<button aria-label="Ir para o banner ' + (i + 1) + '" data-slide="' + i + '"' + (i === 0 ? ' class="ativo"' : '') + '></button>'; }).join('') +
      '</div><div class="hero-setas"><button data-slide-ant aria-label="Banner anterior">' + icone('esquerda') + '</button><button data-slide-prox aria-label="Próximo banner">' + icone('direita') + '</button></div></div></div>' +
      '</section>' +

      '<section class="secao"><div class="container"><div class="cabecalho-secao"><div><h2 class="titulo-display">Compre por categoria</h2><p>Encontre o seu estilo</p></div>' +
      '<a class="ver-tudo" href="#/produtos">Ver tudo ' + icone('direita') + '</a></div>' +
      '<div class="grade-categorias" data-etec="svg-produto">' + categorias + '</div></div></section>' +

      '<section class="secao secao-escura"><div class="container"><div class="cabecalho-secao"><div><h2 class="titulo-display">Lançamentos</h2><p>Acabaram de chegar na VYRO</p></div>' +
      '<a class="ver-tudo" href="#/produtos?tag=lancamento">Ver todos ' + icone('direita') + '</a></div>' +
      '<div class="scroller" data-etec="banco-produto">' + lancamentos.map(cardProduto).join('') + '</div></div></section>' +

      '<section class="secao"><div class="container"><div class="cabecalho-secao"><div><h2 class="titulo-display">Campeões de venda</h2><p>Os mais pedidos pela comunidade</p></div>' +
      '<a class="ver-tudo" href="#/produtos?tag=mais-vendido">Ver todos ' + icone('direita') + '</a></div>' +
      grade(maisVendidos, ' data-etec="grid"') + '</div></section>' +

      '<section class="secao" style="padding-top:0"><div class="container banners-duplos">' +
      '<a class="banner-promo" href="#/produtos?linha=air-force-1"><span class="banner-texto"><h3>Air Force 1</h3><p>O tênis mais vendido da história: branco, preto e a collab NOCTA.</p><span class="btn btn-lima btn-sm">Comprar</span></span><span class="banner-foto">' + midia(p('air-force-1-07-black')) + '</span></a>' +
      '<a class="banner-promo banner-lima" href="#/produtos?linha=nike-tech"><span class="banner-texto"><h3>Nike Tech Fleece</h3><p>Jaqueta Windrunner e calça jogger: o conjunto mais pedido do streetwear.</p><span class="btn btn-sm">Ver coleção</span></span><span class="banner-foto">' + midia(p('jaqueta-nike-tech-fleece-windrunner')) + '</span></a>' +
      '</div></section>' +

      '<section class="secao secao-cinza"><div class="container"><div class="cabecalho-secao"><div><h2 class="titulo-display">Ofertas do dia</h2>' +
      '<p class="cronometro" data-etec="countdown" aria-live="off">Acabam em <b id="cd-h">00</b>:<b id="cd-m">00</b>:<b id="cd-s">00</b></p></div>' +
      '<a class="ver-tudo" href="#/produtos?tag=oferta">Ver todas ' + icone('direita') + '</a></div>' + grade(ofertas) + '</div></section>' +

      '<section class="secao"><div class="container"><div class="beneficios" data-etec="responsivo">' +
      '<div class="beneficio">' + icone('caminhao') + '<div><b>Frete grátis</b><span>Acima de ' + fmt(Core.FRETE_GRATIS_ACIMA) + '</span></div></div>' +
      '<div class="beneficio">' + icone('cartao') + '<div><b>10x sem juros</b><span>Ou 5% OFF no Pix</span></div></div>' +
      '<div class="beneficio">' + icone('troca') + '<div><b>Troca grátis</b><span>Em até 7 dias</span></div></div>' +
      '<div class="beneficio">' + icone('escudo') + '<div><b>Compra segura</b><span>Site protegido</span></div></div>' +
      '</div></div></section>' +

      '<section class="secao" style="padding-top:0"><div class="container"><div class="cta-etec">' +
      '<div><span class="comp-chips"><span class="comp-chip">Visita Etec</span><span class="comp-chip comp-chip-contorno">Desenvolvimento de Sistemas</span></span>' +
      '<h2 class="titulo-display" style="margin-top:16px">Quer aprender a criar um site <span class="lima">como este?</span></h2>' +
      '<p>Tudo nesta loja — o layout, o carrinho, o cálculo de frete, os tênis desenhados com código, o banco de dados e os testes — é conteúdo do curso Técnico em Desenvolvimento de Sistemas da Etec Fernando Prestes.</p></div>' +
      '<div style="display:grid;gap:16px;position:relative;z-index:1"><div class="chips">' +
      ['HTML & CSS', 'JavaScript', 'Banco de Dados', 'SQL & NoSQL', 'APIs REST', 'Apps Mobile', 'Arduino', 'Segurança', 'Testes', 'Scrum'].map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') +
      '</div><div class="slide-botoes"><a class="btn btn-lima" href="#/curso">Conhecer o curso</a><a class="btn btn-contorno-claro" href="#/laboratorio">Laboratório ' + icone('codigo') + '</a></div></div>' +
      '</div></div></section>' +

      '<section class="secao secao-cinza"><div class="container newsletter" data-etec="newsletter">' +
      '<div><h2 class="titulo-display">Não perca nenhum drop</h2><p class="muted" style="margin-top:8px">Receba os lançamentos antes de todo mundo.</p></div>' +
      '<form id="form-news" novalidate><label class="sr-only" for="news-email">Seu e-mail</label><input id="news-email" class="input" type="email" placeholder="seu@email.com" autocomplete="email">' +
      '<button class="btn" type="submit">Quero receber</button><span class="msg-erro" id="news-msg" style="flex-basis:100%"></span></form>' +
      '</div></section>';

    return {
      titulo: '', html: html,
      montar: function (raiz) {
        // Carrossel
        const trilho = $('.slides', raiz);
        const dots = $$('.hero-dots button', raiz);
        const slidesEl = $$('.slide', raiz);
        let atual = 0;
        function ir(n) {
          atual = (n + slides.length) % slides.length;
          trilho.style.transform = 'translateX(-' + atual * 100 + '%)';
          dots.forEach(function (d, i) { d.classList.toggle('ativo', i === atual); });
          slidesEl.forEach(function (s, i) { s.setAttribute('aria-hidden', String(i !== atual)); });
        }
        let auto = setInterval(function () { ir(atual + 1); }, 6000);
        const hero = $('.hero', raiz);
        hero.addEventListener('mouseenter', function () { clearInterval(auto); });
        hero.addEventListener('mouseleave', function () { clearInterval(auto); auto = setInterval(function () { ir(atual + 1); }, 6000); });
        dots.forEach(function (d) { d.addEventListener('click', function () { ir(Number(d.dataset.slide)); }); });
        $('[data-slide-ant]', raiz).addEventListener('click', function () { ir(atual - 1); });
        $('[data-slide-prox]', raiz).addEventListener('click', function () { ir(atual + 1); });
        // Deslizar com o dedo no celular
        let toqueX = null;
        hero.addEventListener('touchstart', function (e) { toqueX = e.touches[0].clientX; clearInterval(auto); }, { passive: true });
        hero.addEventListener('touchend', function (e) {
          if (toqueX === null) return;
          const dx = e.changedTouches[0].clientX - toqueX;
          if (Math.abs(dx) > 40) ir(atual + (dx < 0 ? 1 : -1));
          toqueX = null;
        });

        // Contagem regressiva até a meia-noite
        function tick() {
          const fim = new Date(); fim.setHours(23, 59, 59, 999);
          const resta = Math.max(0, fim - Date.now());
          $('#cd-h').textContent = String(Math.floor(resta / 3600000)).padStart(2, '0');
          $('#cd-m').textContent = String(Math.floor(resta / 60000) % 60).padStart(2, '0');
          $('#cd-s').textContent = String(Math.floor(resta / 1000) % 60).padStart(2, '0');
        }
        tick();
        const relogio = setInterval(tick, 1000);

        // Newsletter
        $('#form-news', raiz).addEventListener('submit', function (e) {
          e.preventDefault();
          const email = $('#news-email', raiz);
          const msg = $('#news-msg', raiz);
          if (!Core.validarEmail(email.value)) {
            email.classList.add('erro'); msg.className = 'msg-erro'; msg.textContent = 'Digite um e-mail válido.';
            return;
          }
          email.classList.remove('erro'); msg.className = 'msg-ok';
          msg.textContent = 'Pronto! (simulação: nenhum e-mail foi enviado)';
          email.value = '';
        });

        return function () { clearInterval(auto); clearInterval(relogio); };
      },
    };
  }

  // ======================================================================
  // VIEW: Catálogo (lista com filtros)
  // ======================================================================
  function urlCatalogo(query, mudancas) {
    const q = new URLSearchParams(query.toString());
    Object.keys(mudancas).forEach(function (k) {
      if (mudancas[k] === null || mudancas[k] === '') q.delete(k); else q.set(k, mudancas[k]);
    });
    const s = q.toString();
    return '#/produtos' + (s ? '?' + s : '');
  }

  function viewCatalogo(_, query) {
    const filtro = {
      categoria: query.get('categoria') || '', linha: query.get('linha') || '', tag: query.get('tag') || '',
      busca: query.get('busca') || '', tamanho: query.get('tamanho') || '',
    };
    const ordem = query.get('ordem') || 'relevancia';
    const lista = Core.ordenarProdutos(Core.filtrarProdutos(DADOS.produtos, filtro), ordem);

    const titulos = { lancamento: 'Lançamentos', oferta: 'Ofertas', 'mais-vendido': 'Mais vendidos' };
    let titulo = 'Todos os produtos';
    if (filtro.busca) titulo = 'Busca: “' + esc(filtro.busca) + '”'; // escapeHTML evita XSS!
    else if (filtro.tag) titulo = titulos[filtro.tag] || 'Produtos';
    else if (filtro.linha) titulo = nomeLinha(filtro.linha);
    else if (filtro.categoria) titulo = nomeCategoria(filtro.categoria);

    function opcao(rotulo, chave, valor) {
      const ativo = (filtro[chave] || '') === valor;
      return '<a href="' + urlCatalogo(query, Object.fromEntries([[chave, ativo ? null : valor]])) + '" class="' + (ativo ? 'ativo' : '') + '">' + rotulo + '</a>';
    }
    const filtros =
      '<details class="filtros" id="filtros" data-etec="busca"><summary class="btn btn-contorno btn-sm esconder-desktop">Filtrar e ordenar</summary><div style="display:grid;gap:18px;margin-top:12px">' +
      '<fieldset><legend>Categoria</legend><div class="filtro-opcoes">' + DADOS.categorias.map(function (c) { return opcao(c.nome, 'categoria', c.id); }).join('') + '</div></fieldset>' +
      '<fieldset><legend>Linha</legend><div class="filtro-opcoes">' + DADOS.linhas.map(function (l) { return opcao(l.nome, 'linha', l.id); }).join('') + '</div></fieldset>' +
      '<fieldset><legend>Destaques</legend><div class="filtro-opcoes">' + opcao('Lançamentos', 'tag', 'lancamento') + opcao('Mais vendidos', 'tag', 'mais-vendido') + opcao('Ofertas', 'tag', 'oferta') + '</div></fieldset>' +
      '<fieldset><legend>Tamanho disponível</legend><div class="filtro-opcoes filtro-tamanhos">' + DADOS.TAMANHOS_TENIS.map(function (t) { return opcao(String(t), 'tamanho', String(t)); }).join('') + '</div></fieldset>' +
      (query.toString() ? '<a class="link" href="#/produtos">Limpar filtros</a>' : '') +
      '</div></details>';

    const ordens = [['relevancia', 'Relevância'], ['mais-vendidos', 'Mais vendidos'], ['menor-preco', 'Menor preço'], ['maior-preco', 'Maior preço'], ['avaliacao', 'Melhor avaliados'], ['nome', 'Nome (A–Z)']];
    const html =
      '<div class="container pagina-topo"><nav class="migalhas" aria-label="Você está em"><a href="#/">Início</a>/<span>Produtos</span></nav>' +
      '<h1 class="titulo-display">' + titulo + '</h1></div>' +
      '<div class="container catalogo">' + filtros + '<section aria-label="Resultados">' +
      '<div class="barra-catalogo"><span class="muted">' + lista.length + ' produto' + (lista.length === 1 ? '' : 's') + '</span>' +
      '<label><span class="sr-only">Ordenar por</span><select id="ordem" class="input">' + ordens.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === ordem ? ' selected' : '') + '>Ordenar: ' + o[1] + '</option>'; }).join('') + '</select></label></div>' +
      (lista.length ? grade(lista, ' data-etec="grid"') :
        '<div class="vazio-box"><b>Nenhum produto encontrado.</b><span class="muted">Tente outra busca ou limpe os filtros.</span><a class="btn" href="#/produtos">Ver todos os produtos</a></div>') +
      '</section></div>';

    return {
      titulo: titulo.replace(/&[^;]+;|“|”/g, ''), html: html,
      montar: function (raiz) {
        if (matchMedia('(min-width: 960px)').matches) $('#filtros', raiz).open = true;
        $('#ordem', raiz).addEventListener('change', function (e) {
          location.hash = urlCatalogo(query, { ordem: e.target.value === 'relevancia' ? null : e.target.value });
        });
      },
    };
  }

  // ======================================================================
  // VIEW: Produto
  // ======================================================================
  function viewProduto(params) {
    const p = produtoPorId(params[0]);
    if (!p) return view404();
    const parc = Core.parcelamento(p.preco);
    const desconto = Core.percentualDesconto(p.precoAntigo, p.preco);
    const fav = Store.favoritos.has(p.id);
    const tenis = p.categoria === 'tenis';
    const relacionados = DADOS.produtos.filter(function (x) { return x.id !== p.id && (x.linha === p.linha || x.categoria === p.categoria); }).slice(0, 4);

    const tamanhos = p.tamanhos.map(function (t) {
      const q = p.estoque[t] || 0;
      return '<button type="button" class="tamanho" data-tamanho="' + t + '"' + (q === 0 ? ' disabled aria-label="' + t + ' esgotado"' : '') + '>' + t + '</button>';
    }).join('');

    const html =
      '<div class="container pagina-topo"><nav class="migalhas" aria-label="Você está em"><a href="#/">Início</a>/<a href="#/produtos?categoria=' + p.categoria + '">' + nomeCategoria(p.categoria) + '</a>/' +
      '<a href="#/produtos?linha=' + p.linha + '">' + nomeLinha(p.linha) + '</a>/<span>' + esc(p.nome) + '</span></nav></div>' +
      '<div class="container produto-pagina">' +
      '<div class="galeria" data-etec="svg-produto"><div class="galeria-principal" id="galeria-principal"><span class="selos">' + selos(p) + '</span>' + midia(p, { carregarJa: true }) + '</div>' +
      '<div class="galeria-miniaturas" role="tablist" aria-label="Fotos do produto">' +
      '<button class="ativo" data-vista="lateral" aria-label="Vista lateral">' + midia(p) + '</button>' +
      '<button data-vista="espelho" aria-label="Vista do outro lado">' + midia(p, { espelhar: true }) + '</button>' +
      '<button class="mini-zoom" data-vista="zoom" aria-label="Detalhe">' + midia(p) + '</button>' +
      '</div></div>' +

      '<div class="produto-info">' +
      '<div><span class="card-linha">' + nomeLinha(p.linha) + ' · SKU ' + p.sku + '</span><h1 class="titulo-display">' + esc(p.nome) + '</h1><p class="cor">' + esc(p.cor) + '</p><div style="margin-top:8px">' + estrelas(p) + '</div></div>' +
      '<div class="bloco-preco">' + (p.precoAntigo ? '<span><span class="preco-antigo">' + fmt(p.precoAntigo) + '</span> <span class="selo selo-vermelho">-' + desconto + '%</span></span>' : '') +
      '<span class="preco">' + fmt(p.preco) + '</span><span class="pix">' + fmt(Core.precoPix(p.preco)) + ' no Pix (5% OFF)</span>' +
      '<span class="parcelas">ou ' + parc.qtd + 'x de ' + fmt(parc.valor) + ' sem juros</span></div>' +

      '<div data-etec="tamanhos"><div class="titulo-bloco"><span>Selecione o tamanho' + (tenis ? ' (BR)' : '') + '</span>' +
      (tenis ? '<button type="button" class="link" id="guia-medidas" style="border:0;background:none;font-weight:700;text-transform:none;letter-spacing:0">' + 'Guia de medidas</button>' : '') + '</div>' +
      '<div class="grade-tamanhos" role="radiogroup" aria-label="Tamanhos">' + tamanhos + '</div><p class="aviso-estoque" id="aviso-estoque" aria-live="polite"></p></div>' +

      '<div class="acoes-compra" data-etec="carrinho"><div style="display:flex;gap:10px;align-items:center"><span class="qtd"><button type="button" id="menos" aria-label="Diminuir quantidade">−</button><span id="qtd" aria-live="polite">1</span><button type="button" id="mais" aria-label="Aumentar quantidade">+</button></span>' +
      '<button type="button" class="btn btn-contorno" data-action="fav" data-id="' + p.id + '" aria-pressed="' + fav + '" style="flex:1" data-etec="favoritos">' + icone('coracao') + '<span>' + (fav ? 'Favoritado' : 'Favoritar') + '</span></button></div>' +
      '<button type="button" class="btn btn-lima btn-bloco" id="comprar-agora">Comprar agora</button>' +
      '<button type="button" class="btn btn-bloco" id="adicionar">' + icone('sacola') + ' Adicionar ao carrinho</button></div>' +

      '<form class="frete-box" id="form-frete" data-etec="frete" novalidate><label class="titulo-bloco" for="cep-produto" style="margin:0">' + '<span>Calcular frete</span><a class="link" href="https://buscacepinter.correios.com.br/" target="_blank" rel="noopener" style="text-transform:none;letter-spacing:0;font-weight:600">Não sei meu CEP</a></label>' +
      '<div class="linha-form"><input class="input" id="cep-produto" inputmode="numeric" placeholder="00000-000" maxlength="9" autocomplete="postal-code" value="' + esc(Core.formatarCep(Store.cep)) + '"><button class="btn" type="submit">Calcular</button></div>' +
      '<div id="resultado-frete" aria-live="polite"></div></form>' +

      '<div class="detalhes"><details open><summary>Descrição</summary><p>' + esc(p.descricao) + '</p></details>' +
      '<details><summary>Detalhes do produto</summary><ul>' + (p.codigo ? '<li>Código de estilo Nike: ' + p.codigo + '</li>' : '') + '<li>SKU VYRO: ' + p.sku + '</li><li>Linha: ' + nomeLinha(p.linha) + '</li><li>Categoria: ' + nomeCategoria(p.categoria) + '</li><li>Cor: ' + esc(p.cor) + '</li><li>Produto 100% original com nota fiscal (simulação)</li></ul></details>' +
      '<details data-etec="cdc"><summary>Trocas e devoluções</summary><p>A primeira troca é grátis. Você pode desistir da compra em até 7 dias após o recebimento, conforme o art. 49 do Código de Defesa do Consumidor.</p></details></div>' +
      '</div></div>' +

      '<section class="secao secao-cinza"><div class="container"><div class="cabecalho-secao"><h2 class="titulo-display">Você também pode gostar</h2></div>' + grade(relacionados) + '</div></section>';

    return {
      titulo: p.nome + ' ' + p.cor, html: html,
      montar: function (raiz) {
        let tamanho = null;
        let qtd = 1;
        const aviso = $('#aviso-estoque', raiz);

        // Galeria
        const principal = $('#galeria-principal', raiz);
        $$('.galeria-miniaturas button', raiz).forEach(function (b) {
          b.addEventListener('click', function () {
            $$('.galeria-miniaturas button', raiz).forEach(function (x) { x.classList.toggle('ativo', x === b); });
            const v = b.dataset.vista;
            principal.classList.toggle('zoom', v === 'zoom');
            principal.innerHTML = '<span class="selos">' + selos(p) + '</span>' + midia(p, { espelhar: v === 'espelho', carregarJa: true });
          });
        });

        // Tamanhos
        $$('.tamanho', raiz).forEach(function (b) {
          b.addEventListener('click', function () {
            $$('.tamanho', raiz).forEach(function (x) { x.classList.toggle('ativo', x === b); x.setAttribute('aria-checked', String(x === b)); });
            tamanho = b.dataset.tamanho;
            const q = p.estoque[tamanho];
            qtd = Math.min(qtd, q);
            $('#qtd', raiz).textContent = qtd;
            aviso.style.color = '';
            aviso.textContent = q <= 2 ? 'Corre! Só ' + q + (q === 1 ? ' unidade' : ' unidades') + ' no tamanho ' + tamanho + '.' : q + ' unidades disponíveis.';
          });
        });
        $('#menos', raiz).addEventListener('click', function () { qtd = Math.max(1, qtd - 1); $('#qtd', raiz).textContent = qtd; });
        $('#mais', raiz).addEventListener('click', function () {
          const max = tamanho ? p.estoque[tamanho] : 10;
          if (qtd < max) qtd++; else aviso.textContent = 'Quantidade máxima disponível.';
          $('#qtd', raiz).textContent = qtd;
        });

        function adicionar() {
          if (!tamanho) {
            aviso.textContent = 'Escolha um tamanho antes de continuar.';
            aviso.style.color = 'var(--vermelho)';
            $('.grade-tamanhos', raiz).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 });
            return false;
          }
          try {
            Store.carrinho.adicionar(p, tamanho, qtd);
            Store.salvarCarrinho();
            return true;
          } catch (e) {
            toast(esc(e.message), { tipo: 'erro' });
            return false;
          }
        }
        $('#adicionar', raiz).addEventListener('click', function () {
          if (adicionar()) toast('<b>' + esc(p.nome) + '</b> (' + tamanho + ') no carrinho', { link: '#/carrinho', linkTexto: 'Ver carrinho' });
        });
        $('#comprar-agora', raiz).addEventListener('click', function () { if (adicionar()) location.hash = '#/carrinho'; });

        // Guia de medidas
        const guia = $('#guia-medidas', raiz);
        if (guia) guia.addEventListener('click', function () {
          modal('Guia de medidas',
            '<p>Meça o comprimento do pé, do calcanhar até a ponta do dedão, e encontre sua numeração:</p>' +
            '<div class="tabela-rolagem"><table class="tabela"><thead><tr><th>BR</th>' + Core.TABELA_PE.map(function (l) { return '<td><b>' + l[0] + '</b></td>'; }).join('') + '</tr></thead>' +
            '<tbody><tr><th>cm</th>' + Core.TABELA_PE.map(function (l) { return '<td>' + String(l[1]).replace('.', ',') + '</td>'; }).join('') + '</tr></tbody></table></div>' +
            '<p class="muted">Tabela aproximada. Na dúvida entre dois tamanhos, escolha o maior.</p>' +
            '<a class="btn btn-lima" href="#/laboratorio/embarcados" data-fechar>' + icone('regua') + ' Medir com o protótipo Arduino</a>');
        });

        // Frete
        const inputCep = $('#cep-produto', raiz);
        mascaraCep(inputCep);
        $('#form-frete', raiz).addEventListener('submit', async function (e) {
          e.preventDefault();
          const alvo = $('#resultado-frete', raiz);
          if (!Core.cepValido(inputCep.value)) { alvo.innerHTML = '<p class="msg-erro">Digite um CEP com 8 números.</p>'; return; }
          Store.cep = Core.limparCep(inputCep.value);
          alvo.innerHTML = '<p class="muted">Consultando CEP…</p>';
          const info = await consultarCep(inputCep.value);
          alvo.innerHTML = htmlOpcoesFrete(info, p.preco * qtd, false);
        });
      },
    };
  }

  // ======================================================================
  // VIEW: Carrinho
  // ======================================================================
  function viewCarrinho() {
    const c = Store.carrinho;
    const itens = c.itens;
    if (!itens.length) {
      return {
        titulo: 'Carrinho',
        html: '<div class="container pagina-topo"><h1 class="titulo-display">Seu carrinho</h1></div><div class="container" style="padding-bottom:64px">' +
          '<div class="vazio-box">' + icone('sacola') + '<b>Seu carrinho está vazio.</b><span class="muted">Que tal começar pelos campeões de venda?</span><a class="btn btn-lima" href="#/produtos?tag=mais-vendido">Ver mais vendidos</a></div></div>',
      };
    }
    const subtotal = c.subtotal;
    const cupom = Store.cupom;
    const precoFrete = precoFreteAtual(subtotal);
    const r = c.resumo({ cupom: cupom, frete: precoFrete || 0 });
    const falta = Math.max(0, Core.FRETE_GRATIS_ACIMA - subtotal);
    const pct = Math.min(100, (subtotal / Core.FRETE_GRATIS_ACIMA) * 100);

    const lista = itens.map(function (i) {
      const p = produtoPorId(i.id);
      return '<article class="item-carrinho"><a class="card-imagem" href="#/produto/' + i.id + '">' + (p ? midia(p) : '') + '</a><div>' +
        '<div class="item-topo"><div><a class="item-nome" href="#/produto/' + i.id + '">' + esc(i.nome) + '</a><div class="item-meta">' + esc(i.cor) + ' · Tamanho ' + esc(i.tamanho) + '</div></div>' +
        '<b>' + fmt(i.preco * i.qtd) + '</b></div>' +
        '<div class="item-rodape"><span class="qtd"><button type="button" data-qtd="-1" data-chave="' + i.chave + '" aria-label="Diminuir">−</button><span>' + i.qtd + '</span>' +
        '<button type="button" data-qtd="1" data-chave="' + i.chave + '" aria-label="Aumentar"' + (i.qtd >= i.max ? ' disabled' : '') + '>+</button></span>' +
        '<span class="item-meta">' + fmt(i.preco) + ' cada</span><button class="btn-remover" data-remover="' + i.chave + '">Remover</button></div></div></article>';
    }).join('');

    const html =
      '<div class="container pagina-topo"><nav class="migalhas"><a href="#/">Início</a>/<span>Carrinho</span></nav><h1 class="titulo-display">Seu carrinho <span class="muted" style="font-size:.5em">(' + c.quantidadeTotal + ')</span></h1></div>' +
      '<div class="container carrinho-pagina"><div class="lista-itens">' + lista +
      '<div class="botoes-linha" style="justify-content:space-between"><a class="link" href="#/produtos">← Continuar comprando</a>' +
      '<button class="btn btn-contorno btn-sm" id="baixar-csv" data-etec="csv">' + icone('download') + ' Baixar orçamento (.csv)</button></div></div>' +

      '<aside class="resumo" data-etec="carrinho" aria-label="Resumo do pedido"><h2 class="titulo-display">Resumo</h2>' +
      '<div class="barra-frete-gratis' + (falta === 0 ? ' completa' : '') + '"><span>' + (falta === 0 ? '🎉 Você ganhou <b>frete grátis</b> no Econômico!' : 'Faltam <b>' + fmt(falta) + '</b> para o frete grátis') + '</span>' +
      '<div class="trilho"><div class="progresso" style="width:' + pct + '%"></div></div></div>' +
      '<div class="resumo-linha"><span>Subtotal</span><span>' + fmt(r.subtotal) + '</span></div>' +
      (r.desconto ? '<div class="resumo-linha desconto"><span>Cupom ' + esc(cupom.toUpperCase()) + '</span><span>− ' + fmt(r.desconto) + '</span></div>' : '') +
      '<div class="resumo-linha"><span>Frete</span><span>' + (precoFrete === null ? '<small>calcule abaixo</small>' : precoFrete === 0 ? '<b class="msg-ok">Grátis</b>' : fmt(precoFrete)) + '</span></div>' +

      '<form id="form-cupom" data-etec="cupom" novalidate><label class="sr-only" for="cupom">Cupom</label><div class="linha-form"><input class="input" id="cupom" placeholder="Cupom de desconto" value="' + esc(cupom) + '" autocomplete="off">' +
      (cupom ? '<button class="btn btn-contorno" type="button" id="remover-cupom">Remover</button>' : '<button class="btn btn-contorno" type="submit">Aplicar</button>') + '</div>' +
      '<p class="' + (r.cupom && r.cupom.valido ? 'msg-ok' : 'msg-erro') + '" id="msg-cupom">' + (r.cupom ? esc(r.cupom.mensagem) : '') + '</p></form>' +
      (cupom ? '' : '<p class="dica-cupom">Dica da Visita Etec: use o cupom <b>VISITAETEC</b> e ganhe 15% OFF</p>') +

      '<form id="form-frete-carrinho" data-etec="frete" novalidate style="display:grid;gap:8px"><label class="sr-only" for="cep-carrinho">CEP</label><div class="linha-form"><input class="input" id="cep-carrinho" inputmode="numeric" placeholder="CEP de entrega" maxlength="9" value="' + esc(Core.formatarCep(Store.cep)) + '">' +
      '<button class="btn btn-contorno" type="submit">OK</button></div><div id="frete-carrinho" aria-live="polite">' + (frete.info ? htmlOpcoesFrete(frete.info, subtotal, true, frete.escolhida) : '') + '</div></form>' +

      '<div class="resumo-total"><span>Total</span><span>' + fmt(r.total) + '</span></div>' +
      '<small>ou <b>' + fmt(r.pix) + '</b> no Pix · ' + r.parcelas.qtd + 'x de ' + fmt(r.parcelas.valor) + ' sem juros</small>' +
      '<a class="btn btn-lima btn-bloco" href="#/checkout">Finalizar compra</a>' +
      '<small style="display:flex;gap:6px;align-items:center">' + icone('escudo').replace('<svg ', '<svg style="width:16px;height:16px" ') + ' Ambiente de demonstração — nenhuma cobrança é feita.</small>' +
      '</aside></div>';

    return {
      titulo: 'Carrinho', html: html,
      montar: function (raiz) {
        // #app continua existindo entre as páginas: os ouvintes colocados nele
        // precisam ser removidos na saída (função de limpeza no final).
        function aoClicar(e) {
          const bq = e.target.closest('[data-qtd]');
          if (bq) {
            const item = Store.carrinho.itens.find(function (i) { return i.chave === bq.dataset.chave; });
            Store.carrinho.alterarQuantidade(bq.dataset.chave, item.qtd + Number(bq.dataset.qtd));
            Store.salvarCarrinho(); navegar();
          }
          const br = e.target.closest('[data-remover]');
          if (br) { Store.carrinho.remover(br.dataset.remover); Store.salvarCarrinho(); toast('Item removido do carrinho'); navegar(); }
        }
        function aoMudar(e) {
          if (e.target.name === 'frete') { frete.escolhida = e.target.value; navegar(); }
        }
        raiz.addEventListener('click', aoClicar);
        raiz.addEventListener('change', aoMudar);
        $('#baixar-csv', raiz).addEventListener('click', function () {
          const csv = Core.carrinhoParaCSV(Store.carrinho.itens);
          const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'orcamento-vyro.csv';
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
          toast('Orçamento baixado! Abra no Excel ou no Planilhas Google.');
        });
        $('#form-cupom', raiz).addEventListener('submit', function (e) {
          e.preventDefault();
          const codigo = $('#cupom', raiz).value.trim();
          const res = Core.aplicarCupom(codigo, Store.carrinho.subtotal);
          if (!res.valido) { const m = $('#msg-cupom', raiz); m.className = 'msg-erro'; m.textContent = res.mensagem; return; }
          Store.cupom = codigo.toUpperCase();
          toast('Cupom aplicado: ' + esc(res.mensagem));
          navegar();
        });
        const rem = $('#remover-cupom', raiz);
        if (rem) rem.addEventListener('click', function () { Store.cupom = ''; navegar(); });

        const inputCep = $('#cep-carrinho', raiz);
        mascaraCep(inputCep);
        $('#form-frete-carrinho', raiz).addEventListener('submit', async function (e) {
          e.preventDefault();
          if (!Core.cepValido(inputCep.value)) { $('#frete-carrinho', raiz).innerHTML = '<p class="msg-erro">Digite um CEP com 8 números.</p>'; return; }
          Store.cep = Core.limparCep(inputCep.value);
          $('#frete-carrinho', raiz).innerHTML = '<p class="muted">Consultando CEP…</p>';
          frete.info = await consultarCep(inputCep.value);
          frete.escolhida = 'economico';
          navegar();
        });
        return function () {
          raiz.removeEventListener('click', aoClicar);
          raiz.removeEventListener('change', aoMudar);
        };
      },
    };
  }

  // ======================================================================
  // VIEW: Checkout
  // ======================================================================
  function viewCheckout() {
    if (!Store.carrinho.quantidadeTotal) return { redirecionar: '#/carrinho' };
    const html =
      '<div class="container pagina-topo"><nav class="migalhas"><a href="#/">Início</a>/<a href="#/carrinho">Carrinho</a>/<span>Finalizar compra</span></nav><h1 class="titulo-display">Finalizar compra</h1></div>' +
      '<div class="container checkout"><form id="form-checkout" novalidate data-etec="checkout">' +
      '<p class="aviso-simulado"><b>Loja de demonstração:</b> não digite dados reais. Para testar use o CPF <code>529.982.247-25</code> e o cartão <code>4111 1111 1111 1111</code>.</p>' +

      '<fieldset class="etapa"><h2><span>1</span>Identificação</h2><div class="grade-campos">' +
      campo('nome', 'Nome completo', 'text', 'c4', 'autocomplete="name"') + campo('cpf', 'CPF', 'text', 'c2', 'inputmode="numeric" maxlength="14" placeholder="000.000.000-00"') +
      campo('email', 'E-mail', 'email', 'c4', 'autocomplete="email"') + campo('telefone', 'Celular', 'tel', 'c2', 'autocomplete="tel" placeholder="(15) 90000-0000"') +
      '</div></fieldset>' +

      '<fieldset class="etapa" data-etec="frete"><h2><span>2</span>Entrega</h2><div class="grade-campos">' +
      campo('cep', 'CEP', 'text', 'c2', 'inputmode="numeric" maxlength="9" placeholder="00000-000" value="' + esc(Core.formatarCep(Store.cep)) + '"') +
      campo('rua', 'Rua', 'text', 'c4', 'autocomplete="address-line1"') + campo('numero', 'Número', 'text', 'c2', 'inputmode="numeric"') +
      campo('bairro', 'Bairro', 'text', 'c2', '') + campo('cidade', 'Cidade / UF', 'text', 'c2', '') +
      '</div><div id="frete-checkout" aria-live="polite"></div></fieldset>' +

      '<fieldset class="etapa"><h2><span>3</span>Pagamento</h2><div class="pagamentos-opcoes" role="radiogroup">' +
      '<input type="radio" name="pagamento" id="pg-pix" value="pix" checked><label for="pg-pix">' + icone('pix') + 'Pix<small>5% OFF</small></label>' +
      '<input type="radio" name="pagamento" id="pg-cartao" value="cartao"><label for="pg-cartao">' + icone('cartao') + 'Cartão<small>até 10x</small></label>' +
      '<input type="radio" name="pagamento" id="pg-boleto" value="boleto"><label for="pg-boleto">' + icone('boleto') + 'Boleto<small>à vista</small></label>' +
      '</div><div class="grade-campos" id="campos-cartao" hidden>' +
      campo('cartao', 'Número do cartão', 'text', 'c4', 'inputmode="numeric" maxlength="19" autocomplete="cc-number" placeholder="0000 0000 0000 0000"') +
      campo('validade', 'Validade', 'text', 'c2', 'placeholder="MM/AA" maxlength="5" autocomplete="cc-exp"') +
      campo('titular', 'Nome impresso', 'text', 'c4', 'autocomplete="cc-name"') + campo('cvv', 'CVV', 'text', 'c2', 'inputmode="numeric" maxlength="4" autocomplete="cc-csc"') +
      '<div class="campo"><label for="parcelas">Parcelas</label><select id="parcelas" class="input"></select></div>' +
      '</div></fieldset>' +

      '<label class="checkbox" data-etec="lgpd"><input type="checkbox" id="aceite"> <span>Li e concordo com a política de privacidade. Meus dados serão usados apenas para entregar o pedido (LGPD).</span></label>' +
      '<p class="msg-erro" id="erro-aceite"></p>' +
      '<button class="btn btn-lima btn-bloco" type="submit" id="confirmar">Confirmar pedido</button>' +
      '</form>' +
      '<aside class="resumo" id="resumo-checkout" aria-label="Resumo do pedido"></aside></div>';

    function campo(id, rotulo, tipo, cls, attrs) {
      return '<div class="campo ' + cls + '"><label for="' + id + '">' + rotulo + '</label><input class="input" id="' + id + '" name="' + id + '" type="' + tipo + '" ' + attrs + '><span class="msg-erro" id="erro-' + id + '"></span></div>';
    }

    return {
      titulo: 'Finalizar compra', html: html,
      montar: function (raiz) {
        const form = $('#form-checkout', raiz);
        const f = function (id) { return $('#' + id, raiz); };
        let forma = 'pix';

        function totais() {
          const subtotal = Store.carrinho.subtotal;
          const pf = precoFreteAtual(subtotal);
          const r = Store.carrinho.resumo({ cupom: Store.cupom, frete: pf || 0 });
          r.freteDefinido = pf !== null;
          r.aPagar = forma === 'pix' ? r.pix : r.total;
          return r;
        }
        function desenharResumo() {
          const r = totais();
          $('#resumo-checkout', raiz).innerHTML = '<h2 class="titulo-display">Seu pedido</h2>' +
            Store.carrinho.itens.map(function (i) { return '<div class="resumo-linha"><span>' + i.qtd + '× ' + esc(i.nome) + ' <small>(' + esc(i.tamanho) + ')</small></span><span>' + fmt(i.preco * i.qtd) + '</span></div>'; }).join('') +
            '<div class="resumo-linha" style="border-top:2px solid var(--cinza-2);padding-top:12px"><span>Subtotal</span><span>' + fmt(r.subtotal) + '</span></div>' +
            (r.desconto ? '<div class="resumo-linha desconto"><span>Cupom</span><span>− ' + fmt(r.desconto) + '</span></div>' : '') +
            '<div class="resumo-linha"><span>Frete</span><span>' + (!r.freteDefinido ? '<small>informe o CEP</small>' : r.frete === 0 ? '<b class="msg-ok">Grátis</b>' : fmt(r.frete)) + '</span></div>' +
            (forma === 'pix' ? '<div class="resumo-linha desconto"><span>Desconto Pix (5%)</span><span>− ' + fmt(r.total - r.pix) + '</span></div>' : '') +
            '<div class="resumo-total"><span>Total</span><span>' + fmt(r.aPagar) + '</span></div>';
          const sel = f('parcelas');
          const max = Core.parcelamento(r.total).qtd;
          const atual = sel.value;
          sel.innerHTML = Array.from({ length: max }, function (_, i) {
            return '<option value="' + (i + 1) + '">' + (i + 1) + 'x de ' + fmt(Core.arredondar(r.total / (i + 1))) + ' sem juros</option>';
          }).join('');
          if (atual && Number(atual) <= max) sel.value = atual;
        }

        // Máscaras
        f('cpf').addEventListener('input', function () { this.value = Core.formatarCPF(this.value); });
        f('cartao').addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '); });
        f('validade').addEventListener('input', function () { this.value = this.value.replace(/\D/g, '').slice(0, 4).replace(/(\d{2})(\d)/, '$1/$2'); });
        f('telefone').addEventListener('input', function () {
          const d = this.value.replace(/\D/g, '').slice(0, 11);
          this.value = d.length > 6 ? '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7) : d.length > 2 ? '(' + d.slice(0, 2) + ') ' + d.slice(2) : d;
        });
        mascaraCep(f('cep'));

        // CEP → endereço automático (ViaCEP)
        async function buscarEndereco() {
          const alvo = $('#frete-checkout', raiz);
          if (!Core.cepValido(f('cep').value)) return;
          Store.cep = Core.limparCep(f('cep').value);
          alvo.innerHTML = '<p class="muted">Buscando endereço…</p>';
          frete.info = await consultarCep(f('cep').value);
          if (frete.info.ok && frete.info.cidade) {
            if (frete.info.logradouro) f('rua').value = frete.info.logradouro;
            if (frete.info.bairro) f('bairro').value = frete.info.bairro;
            f('cidade').value = frete.info.cidade + ' / ' + frete.info.uf;
            f('numero').focus();
          }
          alvo.innerHTML = htmlOpcoesFrete(frete.info, Store.carrinho.subtotal, true, frete.escolhida);
          desenharResumo();
        }
        f('cep').addEventListener('input', function () { if (Core.limparCep(this.value).length === 8) buscarEndereco(); });
        if (Core.cepValido(Store.cep)) {
          if (frete.info) { $('#frete-checkout', raiz).innerHTML = htmlOpcoesFrete(frete.info, Store.carrinho.subtotal, true, frete.escolhida); }
          else buscarEndereco();
        }
        form.addEventListener('change', function (e) {
          if (e.target.name === 'frete') { frete.escolhida = e.target.value; desenharResumo(); }
          if (e.target.name === 'pagamento') {
            forma = e.target.value;
            f('campos-cartao').hidden = forma !== 'cartao';
            desenharResumo();
          }
        });

        // Validação e envio
        function erro(id, msg) {
          const el = f(id), m = $('#erro-' + id, raiz);
          if (el) el.classList.toggle('erro', !!msg);
          if (m) m.textContent = msg || '';
          return msg ? 1 : 0;
        }
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          let erros = 0;
          erros += erro('nome', f('nome').value.trim().split(/\s+/).length < 2 ? 'Digite nome e sobrenome.' : '');
          erros += erro('cpf', !Core.validarCPF(f('cpf').value) ? 'CPF inválido (os dígitos verificadores não batem).' : '');
          erros += erro('email', !Core.validarEmail(f('email').value) ? 'E-mail inválido.' : '');
          erros += erro('telefone', f('telefone').value.replace(/\D/g, '').length < 10 ? 'Celular inválido.' : '');
          erros += erro('cep', !Core.cepValido(f('cep').value) ? 'CEP inválido.' : (!frete.info || !frete.info.ok) ? 'Não conseguimos calcular o frete para este CEP.' : '');
          erros += erro('rua', !f('rua').value.trim() ? 'Informe a rua.' : '');
          erros += erro('numero', !f('numero').value.trim() ? 'Informe o número.' : '');
          erros += erro('cidade', !f('cidade').value.trim() ? 'Informe a cidade.' : '');
          if (forma === 'cartao') {
            erros += erro('cartao', !Core.validarCartao(f('cartao').value) ? 'Número de cartão inválido (algoritmo de Luhn).' : '');
            const v = f('validade').value.match(/^(\d{2})\/(\d{2})$/);
            const agora = new Date();
            const vencido = !v || Number(v[1]) < 1 || Number(v[1]) > 12 || new Date(2000 + Number(v[2]), Number(v[1])) <= agora;
            erros += erro('validade', vencido ? 'Validade inválida ou vencida.' : '');
            erros += erro('titular', !f('titular').value.trim() ? 'Informe o nome impresso.' : '');
            erros += erro('cvv', !/^\d{3,4}$/.test(f('cvv').value) ? 'CVV inválido.' : '');
          }
          const aceite = f('aceite').checked;
          $('#erro-aceite', raiz).textContent = aceite ? '' : 'É preciso aceitar a política de privacidade.';
          if (!aceite) erros++;
          if (erros) {
            const primeiro = $('.input.erro', raiz) || f('aceite');
            primeiro.focus();
            toast('Confira os campos destacados (' + erros + ').', { tipo: 'erro' });
            return;
          }

          const r = totais();
          const cpf = f('cpf').value;
          const pedido = {
            numero: Core.gerarNumeroPedido(), data: new Date().toISOString(),
            cliente: { nome: f('nome').value.trim(), email: f('email').value.trim(), cpf: '***.' + cpf.slice(4, 11) + '-**' },
            entrega: { cep: Core.formatarCep(f('cep').value), rua: f('rua').value.trim(), numero: f('numero').value.trim(), bairro: f('bairro').value.trim(), cidade: f('cidade').value.trim(), opcao: frete.escolhida },
            pagamento: { forma: forma, parcelas: forma === 'cartao' ? Number(f('parcelas').value) : 1, final: forma === 'cartao' ? f('cartao').value.slice(-4) : null },
            itens: Store.carrinho.itens.map(function (i) { const p = produtoPorId(i.id); return { sku: p ? p.sku : i.id, nome: i.nome, cor: i.cor, tamanho: i.tamanho, qtd: i.qtd, preco: i.preco }; }),
            valores: { subtotal: r.subtotal, desconto: r.desconto, frete: r.frete, descontoPix: forma === 'pix' ? Core.arredondar(r.total - r.pix) : 0, total: r.aPagar },
            cupom: Store.cupom || null,
          };
          Store.ultimoPedido = pedido;
          Store.carrinho.limpar();
          Store.salvarCarrinho();
          Store.cupom = '';
          location.hash = '#/pedido/' + pedido.numero;
        });

        desenharResumo();
      },
    };
  }

  // ======================================================================
  // VIEW: Pedido confirmado (+ "bastidores": JSON e SQL)
  // ======================================================================
  function sqlTexto(v) { return "'" + String(v).replace(/'/g, "''") + "'"; }

  function viewPedido(params) {
    const p = Store.ultimoPedido;
    if (!p || p.numero !== params[0]) {
      return { titulo: 'Pedido', html: '<div class="container confirmacao"><div class="vazio-box"><b>Pedido não encontrado.</b><a class="btn" href="#/">Voltar para a loja</a></div></div>' };
    }
    const json = JSON.stringify({ cliente: p.cliente, entrega: p.entrega, pagamento: { forma: p.pagamento.forma, parcelas: p.pagamento.parcelas }, itens: p.itens.map(function (i) { return { sku: i.sku, tamanho: i.tamanho, qtd: i.qtd }; }), cupom: p.cupom }, null, 2);
    const sql = [
      '-- Tudo dentro de uma TRANSAÇÃO: se algo falhar, ROLLBACK desfaz tudo.',
      '-- (Na aplicação real os valores vão em consultas parametrizadas,',
      '--  que previnem SQL Injection.)',
      'BEGIN;',
      '',
      'INSERT INTO cliente (nome, email, cpf_mascarado)',
      '  VALUES (' + sqlTexto(p.cliente.nome) + ', ' + sqlTexto(p.cliente.email) + ', ' + sqlTexto(p.cliente.cpf) + ');',
      'SET @cliente_id = LAST_INSERT_ID();',
      '',
      'INSERT INTO pedido (numero, cliente_id, subtotal, desconto, frete, total, forma_pagamento, criado_em)',
      '  VALUES (' + sqlTexto(p.numero) + ', @cliente_id, ' + p.valores.subtotal.toFixed(2) + ', ' + (p.valores.desconto + p.valores.descontoPix).toFixed(2) + ', ' + p.valores.frete.toFixed(2) + ', ' + p.valores.total.toFixed(2) + ', ' + sqlTexto(p.pagamento.forma) + ', NOW());',
      'SET @pedido_id = LAST_INSERT_ID();',
      '',
    ].concat(p.itens.map(function (i) {
      return 'INSERT INTO item_pedido (pedido_id, produto_id, tamanho, quantidade, preco_unitario)\n  SELECT @pedido_id, id, ' + sqlTexto(i.tamanho) + ', ' + i.qtd + ', ' + i.preco.toFixed(2) + ' FROM produto WHERE sku = ' + sqlTexto(i.sku) + ';\n' +
        'UPDATE estoque SET quantidade = quantidade - ' + i.qtd + '\n  WHERE produto_id = (SELECT id FROM produto WHERE sku = ' + sqlTexto(i.sku) + ') AND tamanho = ' + sqlTexto(i.tamanho) + ';\n';
    })).concat(['COMMIT;']).join('\n');

    const formas = { pix: 'Pix', cartao: 'Cartão de crédito', boleto: 'Boleto' };
    const html =
      '<div class="container confirmacao"><div class="confirmacao-topo"><div class="check-grande">' + icone('check') + '</div>' +
      '<h1 class="titulo-display">Pedido confirmado!</h1><p>Obrigado, <b>' + esc(p.cliente.nome.split(' ')[0]) + '</b>. Número do pedido: <span class="numero-pedido">' + esc(p.numero) + '</span></p>' +
      '<p class="aviso-simulado">Esta é uma <b>simulação</b> do projeto escolar: nada foi cobrado e nenhum produto será enviado.</p></div>' +

      '<div class="pedido-grade"><div class="resumo" style="position:static"><h2 class="titulo-display">Resumo</h2>' +
      p.itens.map(function (i) { return '<div class="resumo-linha"><span>' + i.qtd + '× ' + esc(i.nome) + ' <small>(' + esc(i.cor) + ', ' + esc(i.tamanho) + ')</small></span><span>' + fmt(i.preco * i.qtd) + '</span></div>'; }).join('') +
      '<div class="resumo-linha"><span>Pagamento</span><span>' + formas[p.pagamento.forma] + (p.pagamento.forma === 'cartao' ? ' (' + p.pagamento.parcelas + 'x) final ' + esc(p.pagamento.final) : '') + '</span></div>' +
      '<div class="resumo-linha"><span>Entrega</span><span>' + esc(p.entrega.rua) + ', ' + esc(p.entrega.numero) + ' — ' + esc(p.entrega.cidade) + '</span></div>' +
      '<div class="resumo-total"><span>Total</span><span>' + fmt(p.valores.total) + '</span></div></div>' +

      '<section class="bastidores tema-escuro" data-etec="pedido" style="padding:20px;border-radius:20px"><div class="bastidores-cabecalho">' + icone('codigo').replace('<svg ', '<svg style="width:28px;height:28px;color:var(--lima)" ') +
      '<h2 class="titulo-display" style="font-size:1.4rem">Bastidores: o que o servidor faria</h2></div>' +
      '<p style="color:#cfcfcf;font-size:.92rem">1) O navegador envia o pedido para a API REST em JSON (Programação Web II):</p>' +
      blocoCodigo('POST /api/pedidos HTTP/1.1\nContent-Type: application/json\n\n' + json, 'requisição HTTP', 'http') +
      '<p style="color:#cfcfcf;font-size:.92rem">2) A API grava tudo no banco de dados MySQL (Banco de Dados II):</p>' +
      blocoCodigo(sql, 'database/vyro.sql', 'sql') +
      '<p style="color:#cfcfcf;font-size:.92rem">3) E responde <span class="status status-2">201 Created</span> com o número do pedido.</p>' +
      '</section></div>' +
      '<div class="botoes-linha" style="justify-content:center"><a class="btn btn-lima" href="#/">Voltar para a loja</a><a class="btn btn-contorno" href="#/curso">Conhecer o curso</a></div></div>';
    return { titulo: 'Pedido confirmado', html: html };
  }

  // ======================================================================
  // VIEW: Favoritos
  // ======================================================================
  function viewFavoritos() {
    const lista = DADOS.produtos.filter(function (p) { return Store.favoritos.has(p.id); });
    return {
      titulo: 'Favoritos',
      html: '<div class="container pagina-topo"><nav class="migalhas"><a href="#/">Início</a>/<span>Favoritos</span></nav><h1 class="titulo-display">Favoritos</h1></div>' +
        '<div class="container" style="padding:16px 16px 64px" data-etec="favoritos">' +
        (lista.length ? grade(lista) : '<div class="vazio-box">' + icone('coracao') + '<b>Você ainda não favoritou nada.</b><span class="muted">Toque no coração dos produtos para guardá-los aqui.</span><a class="btn" href="#/produtos">Explorar produtos</a></div>') +
        '</div>',
    };
  }

  // ======================================================================
  // VIEW: O curso (Visita Etec)
  // ======================================================================
  function viewCurso(_, query) {
    const destaque = query.get('c');
    let moduloInicial = 'I';
    if (destaque && CURSO.componentes[destaque]) moduloInicial = CURSO.componentes[destaque].modulo;
    const total = CURSO.modulos.reduce(function (t, m) { return t + m.componentes.length; }, 0);

    function htmlComponentes(m) {
      return '<div class="barra-horas" aria-hidden="true">' + m.componentes.map(function (c) { return '<span style="flex:' + c.horas + '" title="' + c.codigo + ' — ' + c.horas + 'h"></span>'; }).join('') + '</div>' +
        '<p class="legenda-horas">' + m.titulo + ' · ' + m.horas + ' horas · certificação de <b style="color:var(--lima)">' + m.certificacao + '</b></p>' +
        '<div class="grade-componentes" style="margin-top:16px">' + m.componentes.map(function (c) {
          return '<article class="componente" id="comp-' + c.codigo + '"><div class="componente-topo"><span class="codigo-comp">' + c.codigo + '</span><span class="horas">' + c.horas + ' horas</span></div>' +
            '<h3>' + esc(c.nome) + '</h3><ul>' + c.aprende.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' +
            '<div class="na-vyro"><b>Na VYRO</b><span>' + esc(c.naVyro.texto) + '</span><a href="' + c.naVyro.rota + '">Ver na prática →</a></div></article>';
        }).join('') + '</div>';
    }

    const html =
      '<div class="tema-escuro">' +
      '<section class="curso-hero"><div class="container"><span class="etiqueta">' + icone('diploma').replace('<svg ', '<svg style="width:16px;height:16px" ') + ' Visita Etec · ' + CURSO.escola + '</span>' +
      '<h1 class="titulo-display">Técnico em <span class="lima">Desenvolvimento de Sistemas</span></h1>' +
      '<p>A VYRO Store é um site de exemplo criado para mostrar, na prática, o que você aprende no curso. Cada parte da loja corresponde a uma matéria do plano de curso — ligue o <b class="lima">Modo Etec</b> no botão do canto da tela e explore.</p>' +
      '<div class="slide-botoes" style="margin-top:24px"><button class="btn btn-lima" data-action="modo-etec-ir">Explorar a loja com o Modo Etec</button><a class="btn btn-contorno-claro" href="#/laboratorio">Abrir o Laboratório ' + icone('codigo') + '</a></div>' +
      '<div class="numeros"><div class="numero"><b>' + CURSO.horas.toLocaleString('pt-BR') + 'h</b><span>de curso</span></div><div class="numero"><b>3</b><span>módulos semestrais</span></div>' +
      '<div class="numero"><b>' + total + '</b><span>componentes curriculares</span></div><div class="numero"><b>3</b><span>certificações</span></div></div>' +
      '</div></section>' +

      '<section class="secao" style="padding-top:24px"><div class="container"><div class="cabecalho-secao"><div><h2 class="titulo-display">Itinerário formativo</h2><p>Cada módulo concluído já dá direito a uma certificação</p></div></div>' +
      '<div class="itinerario">' + CURSO.modulos.map(function (m) {
        return '<div class="passo"><span class="modulo-tag">' + m.titulo.toUpperCase() + ' · ' + m.horas + ' horas</span><h3>' + m.certificacao + '</h3><p>' + m.resumo + '</p>' +
          '<span class="certificado">' + icone('diploma') + (m.id === 'III' ? 'Diploma de Técnico' : 'Qualificação profissional') + '</span></div>';
      }).join('') + '</div></div></section>' +

      '<section class="secao" id="componentes"><div class="container"><div class="cabecalho-secao"><div><h2 class="titulo-display">O que você aprende</h2><p>Todos os componentes do plano de curso — e onde cada um aparece na VYRO</p></div></div>' +
      '<div class="abas-modulos" role="tablist">' + CURSO.modulos.map(function (m) {
        return '<button role="tab" data-modulo="' + m.id + '" aria-selected="' + (m.id === moduloInicial) + '" class="' + (m.id === moduloInicial ? 'ativo' : '') + '">' + m.titulo + ' · ' + m.certificacao + '</button>';
      }).join('') + '</div><div id="lista-componentes">' + htmlComponentes(CURSO.modulos.find(function (m) { return m.id === moduloInicial; })) + '</div></div></section>' +

      '<section class="secao"><div class="container duas-colunas">' +
      '<div class="cartao-escuro"><h3>Perfil profissional</h3><p>' + CURSO.perfil + '</p><h3 style="margin-top:8px">Mercado de trabalho</h3><p>' + CURSO.mercado + '</p></div>' +
      '<div class="cartao-escuro"><h3>Competências pessoais</h3><ul><li>Ética profissional e autonomia intelectual</li><li>Resiliência e capacidade de lidar com situações novas</li>' +
      '<li>Proatividade e iniciativa</li><li>Manter-se atualizado com as novas tecnologias</li><li>Argumentar de forma lógica e escolher a melhor solução a tempo</li><li>Trabalho em equipe e perfil intraempreendedor</li></ul></div>' +
      '</div></section>' +

      '<section class="secao"><div class="container"><div class="cartao-escuro"><span class="comp-chips"><span class="comp-chip">II.7</span><span class="comp-chip">III.8</span></span>' +
      '<h3>Do plano ao TCC: a VYRO como projeto</h3><p>No Módulo II os alunos planejam o Trabalho de Conclusão de Curso; no Módulo III, desenvolvem. Veja como a VYRO poderia ser apresentada:</p>' +
      '<div class="tcc-grade"><div class="tcc-item"><b>Problema</b><span>Lojas independentes de sneakers vendem só por redes sociais, sem catálogo organizado, cálculo de frete nem controle de estoque.</span></div>' +
      '<div class="tcc-item"><b>Objetivo</b><span>Desenvolver uma loja virtual responsiva com catálogo, carrinho, frete por CEP, banco de dados e API própria.</span></div>' +
      '<div class="tcc-item"><b>Justificativa</b><span>O comércio eletrônico cresce a cada ano e pequenas lojas precisam de soluções acessíveis e seguras (LGPD).</span></div></div>' +
      '<p style="font-size:.88rem">Documentos do projeto na pasta <code class="lima">/docs</code> do repositório: requisitos, histórias de usuário e roteiro da apresentação.</p></div></div></section>' +

      '<section class="secao" style="padding-top:0"><div class="container"><p class="fonte-plano">Fonte: Plano de Curso nº ' + CURSO.planoNumero + ' — Habilitação Profissional de Técnico em Desenvolvimento de Sistemas, Centro Paula Souza (Eixo Tecnológico ' + CURSO.eixo + '). ' +
      'A carga horária exibida é o total em horas de cada componente.</p></div></section>' +
      '</div>';

    return {
      titulo: 'O curso — Visita Etec', html: html, manterRolagem: !!destaque,
      montar: function (raiz) {
        const lista = $('#lista-componentes', raiz);
        $$('.abas-modulos button', raiz).forEach(function (b) {
          b.addEventListener('click', function () {
            $$('.abas-modulos button', raiz).forEach(function (x) { x.classList.toggle('ativo', x === b); x.setAttribute('aria-selected', String(x === b)); });
            lista.innerHTML = htmlComponentes(CURSO.modulos.find(function (m) { return m.id === b.dataset.modulo; }));
          });
        });
        if (destaque) {
          const el = document.getElementById('comp-' + destaque);
          if (el) {
            setTimeout(function () {
              el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              el.style.borderColor = 'var(--lima)';
              el.animate([{ boxShadow: '0 0 0 0 rgba(199,255,61,.8)' }, { boxShadow: '0 0 0 14px rgba(199,255,61,0)' }], { duration: 900, iterations: 2 });
            }, 60);
          }
        }
      },
    };
  }

  // ======================================================================
  // VIEW: Fotos dos produtos (ferramenta para montar a apresentação)
  // ======================================================================
  function copiarTexto(texto, aviso) {
    function alternativa() {
      const campo = document.createElement('textarea');
      campo.value = texto; document.body.appendChild(campo); campo.select();
      try { document.execCommand('copy'); toast(aviso); } catch (e) { toast('Selecione e copie manualmente: ' + esc(texto), { tipo: 'erro' }); }
      campo.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(function () { toast(aviso); }, alternativa);
    } else alternativa();
  }

  function codigoFotosJs() {
    const tudo = Object.assign({}, root.VYRO_FOTOS || {}, Store.armazenamento.ler('fotos', {}));
    const linhas = Object.keys(tudo).map(function (id) { return "  '" + id + "': '" + String(tudo[id]).replace(/'/g, '%27') + "',"; });
    return 'window.VYRO_FOTOS = {\n' + linhas.join('\n') + (linhas.length ? '\n' : '') + '};\n';
  }

  function viewFotos() {
    const lista = DADOS.produtos;
    const coladas = Store.armazenamento.ler('fotos', {});
    const itens = lista.map(function (p) {
      const google = 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(p.busca);
      return '<article class="foto-item" data-produto="' + p.id + '">' +
        '<div class="card-imagem">' + midia(p, { carregarJa: true }) + '</div>' +
        '<div class="foto-info"><div><b>' + esc(p.nome) + '</b> <span class="muted">' + esc(p.cor) + (p.codigo ? ' · ' + p.codigo : '') + '</span></div>' +
        '<span class="status-foto" data-status>verificando…</span>' +
        '<div class="botoes-linha"><a class="btn btn-lima btn-sm" href="' + google + '" target="_blank" rel="noopener">' + icone('busca') + ' Buscar foto</a>' +
        '<button type="button" class="btn btn-contorno btn-sm" data-copiar="' + p.id + '.jpg">Copiar nome do arquivo</button></div>' +
        '<code class="nome-arquivo">img/produtos/' + p.id + '.jpg</code>' +
        '<form class="linha-form" data-link="' + p.id + '" novalidate><label class="sr-only" for="link-' + p.id + '">Endereço da imagem</label>' +
        '<input class="input" id="link-' + p.id + '" type="url" placeholder="…ou cole o endereço da imagem (https://…)" value="' + esc(coladas[p.id] || '') + '">' +
        '<button class="btn btn-sm" type="submit">Usar link</button></form></div></article>';
    }).join('');

    const html =
      '<div class="container pagina-topo"><nav class="migalhas"><a href="#/">Início</a>/<span>Fotos dos produtos</span></nav>' +
      '<h1 class="titulo-display">Fotos dos produtos</h1>' +
      '<p class="muted" style="max-width:70ch;margin-top:8px">Página de apoio para montar a apresentação. Cada produto procura a foto na pasta <code>img/produtos</code>; enquanto ela não existir, a loja mostra uma ilustração.</p></div>' +
      '<div class="container fotos-pagina">' +
      '<ol class="fotos-passos">' +
      '<li><b>Buscar foto</b> abre o Google Imagens já com o nome e o código do tênis.</li>' +
      '<li>Clique com o botão direito na foto escolhida → <b>Salvar imagem como…</b></li>' +
      '<li>Salve dentro da pasta <code>img/produtos</code> do projeto com o nome indicado (use <b>Copiar nome do arquivo</b>). Pode ser .jpg, .png ou .webp.</li>' +
      '<li>Aperte <b>F5</b>. A foto aparece em todo o site, até sem internet.</li></ol>' +
      '<div class="fotos-progresso" aria-live="polite"><span><b id="fotos-ok">0</b> de ' + lista.length + ' produtos com foto</span><div class="trilho"><div class="progresso" id="fotos-barra" style="width:0%"></div></div>' +
      '<button class="btn btn-contorno btn-sm" type="button" id="recarregar-fotos">Verificar de novo (F5)</button></div>' +
      '<div class="fotos-lista">' + itens + '</div>' +
      '<section class="etapa" style="margin-top:32px"><h2><span>' + icone('codigo').replace('<svg ', '<svg style="width:16px;height:16px" ') + '</span>Levar os links para outro computador</h2>' +
      '<p class="muted">Links colados acima ficam salvos só neste navegador. Para que funcionem em qualquer computador, copie o código abaixo e cole no arquivo <code>js/fotos.js</code> (no GitHub: abra o arquivo → ícone de lápis → cole → <b>Commit changes</b>). Links precisam de internet; arquivos na pasta não.</p>' +
      '<pre class="codigo" id="codigo-fotos"></pre><div class="botoes-linha"><button class="btn btn-sm" type="button" id="copiar-codigo">Copiar código</button></div></section>' +
      '</div>';

    return {
      titulo: 'Fotos dos produtos', html: html,
      montar: function (raiz) {
        function atualizarCodigo() { $('#codigo-fotos', raiz).innerHTML = realcar(codigoFotosJs()); }
        function marcar(id, fonte) {
          const item = raiz.querySelector('[data-produto="' + id + '"] [data-status]');
          if (!item) return;
          const tipo = fonte === 'svg' ? 'falta' : /^img\//.test(fonte) ? 'local' : 'link';
          item.className = 'status-foto status-' + tipo;
          item.textContent = tipo === 'falta' ? 'Sem foto — mostrando ilustração' : tipo === 'local' ? 'Foto na pasta ✓ (' + fonte.split('/').pop() + ')' : 'Foto por link ✓';
          const total = Object.keys(fotoResolvida).filter(function (k) { return fotoResolvida[k] !== 'svg' && produtoPorId(k); }).length;
          $('#fotos-ok', raiz).textContent = total;
          $('#fotos-barra', raiz).style.width = (total / lista.length * 100) + '%';
        }
        function aoResolver(e) { marcar(e.detail.id, e.detail.fonte); }
        document.addEventListener('vyro:foto', aoResolver);
        Object.keys(fotoResolvida).forEach(function (id) { marcar(id, fotoResolvida[id]); });
        atualizarCodigo();

        raiz.addEventListener('click', function (e) {
          const b = e.target.closest('[data-copiar]');
          if (b) copiarTexto(b.dataset.copiar, 'Nome copiado: <b>' + esc(b.dataset.copiar) + '</b>');
        });
        $('#copiar-codigo', raiz).addEventListener('click', function () { copiarTexto(codigoFotosJs(), 'Código copiado. Cole no arquivo js/fotos.js.'); });
        $('#recarregar-fotos', raiz).addEventListener('click', function () { location.reload(); });
        $$('form[data-link]', raiz).forEach(function (form) {
          form.addEventListener('submit', function (e) {
            e.preventDefault();
            const id = form.dataset.link;
            const url = $('input', form).value.trim();
            const mapa = Store.armazenamento.ler('fotos', {});
            if (url && !/^https?:\/\/\S+$/i.test(url)) { toast('Cole um endereço que comece com http:// ou https://', { tipo: 'erro' }); return; }
            if (url) mapa[id] = url; else delete mapa[id];
            Store.armazenamento.gravar('fotos', mapa);
            delete fotoResolvida[id];
            form.closest('.foto-item').querySelector('.card-imagem').innerHTML = midia(produtoPorId(id), { carregarJa: true });
            atualizarCodigo();
            toast(url ? 'Link salvo. Se a imagem não abrir, a loja volta para a foto da pasta ou a ilustração.' : 'Link removido.');
          });
        });
        return function () { document.removeEventListener('vyro:foto', aoResolver); };
      },
    };
  }

  // ======================================================================
  // VIEW: 404
  // ======================================================================
  function view404() {
    return {
      titulo: 'Página não encontrada',
      html: '<div class="container" style="padding:80px 16px;text-align:center;display:grid;gap:16px;justify-items:center">' +
        '<span class="titulo-display" style="font-size:6rem;line-height:1">404</span><p>Essa página saiu para correr e não voltou.</p>' +
        '<p class="muted"><span class="status status-4">404 Not Found</span> é o código HTTP para "recurso não encontrado".</p><a class="btn btn-lima" href="#/">Voltar ao início</a></div>',
    };
  }

  rota(/^\/$/, viewHome);
  rota(/^\/produtos$/, viewCatalogo);
  rota(/^\/produto\/([\w-]+)$/, viewProduto);
  rota(/^\/carrinho$/, viewCarrinho);
  rota(/^\/checkout$/, viewCheckout);
  rota(/^\/pedido\/([\w-]+)$/, viewPedido);
  rota(/^\/favoritos$/, viewFavoritos);
  rota(/^\/curso$/, viewCurso);
  rota(/^\/fotos$/, viewFotos);

  // ======================================================================
  // Cabeçalho: contador, busca com sugestões, menu mobile
  // ======================================================================
  function atualizarContadores(animar) {
    const n = Store.carrinho.quantidadeTotal;
    $$('[data-contador="carrinho"]').forEach(function (el) {
      el.textContent = n; el.dataset.valor = n;
      if (animar) { el.classList.remove('pulo'); void el.offsetWidth; el.classList.add('pulo'); }
    });
    const f = Store.favoritos.size;
    $$('[data-contador="favoritos"]').forEach(function (el) { el.textContent = f; el.dataset.valor = f; });
  }

  function montarBusca(form) {
    const input = $('input', form);
    const caixa = $('.sugestoes', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const termo = input.value.trim();
      if (caixa) caixa.hidden = true;
      location.hash = '#/produtos' + (termo ? '?busca=' + encodeURIComponent(termo) : '');
      input.blur();
    });
    if (!caixa) return;
    input.addEventListener('input', function () {
      const termo = input.value.trim();
      if (termo.length < 2) { caixa.hidden = true; return; }
      const res = Core.filtrarProdutos(DADOS.produtos, { busca: termo }).slice(0, 5);
      caixa.innerHTML = res.length ? res.map(function (p) {
        return '<a href="#/produto/' + p.id + '"><span class="mini">' + midia(p) + '</span><span><b>' + esc(p.nome) + '</b><small>' + esc(p.cor) + ' · ' + fmt(p.preco) + '</small></span></a>';
      }).join('') : '<div class="vazio">Nada encontrado para “' + esc(termo) + '”</div>';
      caixa.hidden = false;
    });
    document.addEventListener('click', function (e) { if (!form.contains(e.target)) caixa.hidden = true; });
    caixa.addEventListener('click', function () { caixa.hidden = true; input.value = ''; });
  }

  // ======================================================================
  // Inicialização
  // ======================================================================
  function iniciar() {
    $('#logo-header').innerHTML = Art.logo();
    $('#logo-footer').innerHTML = Art.logo({ classe: 'logo-grande' });
    $('#ano').textContent = new Date().getFullYear();

    // Carrinho/favoritos de uma versão antiga do catálogo: descarta o que não existe mais
    Store.carrinho.itens.forEach(function (i) { if (!produtoPorId(i.id)) Store.carrinho.remover(i.chave); });
    Store.salvarCarrinho();
    Array.from(Store.favoritos).forEach(function (id) { if (!produtoPorId(id)) Store.alternarFavorito(id); });

    $$('form.busca, form.busca-mobile').forEach(montarBusca);
    atualizarContadores(false);
    Store.on('carrinho', function () { atualizarContadores(true); });
    Store.on('favoritos', function () { atualizarContadores(false); });

    // Cliques globais (delegação de eventos)
    document.addEventListener('click', function (e) {
      const pino = e.target.closest('.pino-etec');
      if (pino) { e.preventDefault(); e.stopPropagation(); abrirTopico(pino.dataset.topico); return; }

      const acao = e.target.closest('[data-action]');
      if (!acao) return;
      const tipo = acao.dataset.action;
      if (tipo === 'modo-etec') definirModoEtec(!document.body.classList.contains('modo-etec'), true);
      if (tipo === 'modo-etec-ir') { definirModoEtec(true, true); location.hash = '#/'; }
      if (tipo === 'menu') $('#menu-mobile').classList.add('aberto');
      if (tipo === 'fechar-menu') $('#menu-mobile').classList.remove('aberto');
      if (tipo === 'fav') {
        e.preventDefault();
        const ativo = Store.alternarFavorito(acao.dataset.id);
        $$('[data-action="fav"][data-id="' + acao.dataset.id + '"]').forEach(function (b) {
          b.classList.toggle('ativo', ativo); b.setAttribute('aria-pressed', String(ativo));
          const span = b.querySelector('span'); if (span) span.textContent = ativo ? 'Favoritado' : 'Favoritar';
        });
        toast(ativo ? 'Adicionado aos favoritos' : 'Removido dos favoritos', ativo ? { link: '#/favoritos', linkTexto: 'Ver favoritos' } : {});
      }
    });
    $('#gaveta-etec').addEventListener('click', function (e) { if (e.target.closest('[data-fechar]') || e.target.closest('a')) fecharGaveta(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { fecharGaveta(); $('#menu-mobile').classList.remove('aberto'); }
    });

    // Dentro do "celular" do Laboratório (iframe) a loja aparece limpa
    // (marcado pelo parâmetro ?embed no endereço do iframe)
    const embutido = /[?&]embed\b/.test(location.search);
    if (embutido) document.body.classList.add('embutido');

    // Aviso de cookies (LGPD)
    if (Store.consentimento === null && !embutido) {
      setTimeout(function () {
        const c = document.createElement('div');
        c.className = 'cookies';
        c.setAttribute('data-etec', 'lgpd');
        c.setAttribute('role', 'region');
        c.setAttribute('aria-label', 'Aviso de privacidade');
        c.innerHTML = '<p><b>Privacidade (LGPD):</b> a VYRO guarda seu carrinho e favoritos apenas no seu navegador (LocalStorage). Nenhum dado é enviado para servidores.</p>' +
          '<div class="botoes-linha"><a class="btn btn-contorno-claro btn-sm" href="#/laboratorio/seguranca">Ver meus dados</a><button class="btn btn-lima btn-sm">Entendi</button></div>';
        document.body.appendChild(c);
        $('button', c).addEventListener('click', function () { Store.consentimento = { aceito: true, em: new Date().toISOString() }; c.remove(); });
        decorarEtec();
      }, 1500);
    }

    window.addEventListener('hashchange', navegar);
    if (!embutido) definirModoEtec(!!Store.modoEtec, false);
    navegar();
  }

  root.VYRO = {
    rota: rota, navegar: navegar, toast: toast, modal: modal, icone: icone, realcar: realcar, blocoCodigo: blocoCodigo,
    cardProduto: cardProduto, produtoPorId: produtoPorId, consultarCep: consultarCep, decorarEtec: decorarEtec, $: $, $$: $$,
  };

  document.addEventListener('DOMContentLoaded', iniciar);
})(typeof self !== 'undefined' ? self : this);
