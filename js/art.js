/*
 * VYRO Store — Ilustrações vetoriais (SVG) geradas por código
 * ---------------------------------------------------------------
 * Componente: I.5 Design Digital (imagens vetoriais, camadas, cores HEX)
 *
 * Em vez de fotos, cada produto é desenhado em SVG a partir de um
 * "modelo" (silhueta) e de uma paleta de cores. Vantagens:
 *  - Funciona offline (ótimo para apresentação no laboratório);
 *  - Arquivo levíssimo e nítido em qualquer tela (vetor não pixeliza);
 *  - Trocar a cor de um produto é só mudar um código hexadecimal.
 */
(function (root) {
  'use strict';

  let seq = 0;
  const novoId = function (prefixo) { seq += 1; return prefixo + seq; };

  // ---------- Silhuetas base (viewBox 0 0 400 220, bico para a direita) ----------
  const CABEDAL_CANO_BAIXO =
    'M40 156 C36 124 38 96 50 80 C60 70 84 70 104 76 C122 82 142 84 160 74 L198 52 ' +
    'C208 46 218 50 220 60 L228 84 C264 100 304 108 338 116 C368 122 384 134 384 156 Z';

  const CABEDAL_CORRIDA =
    'M42 146 C37 116 40 94 52 80 C62 72 84 72 102 78 C120 84 140 84 158 74 L196 54 ' +
    'C206 48 216 52 218 62 L226 86 C262 104 302 116 338 124 C366 130 384 142 382 160 ' +
    'C300 156 220 150 140 144 L54 140 Z';

  // Entressola de corrida: mais alta no calcanhar e descendo até o bico.
  const ENTRESSOLA_CORRIDA =
    'M38 138 C40 134 46 132 54 132 L140 136 C220 142 300 148 352 150 C376 151 389 158 387 170 ' +
    'C385 180 375 184 362 184 L52 184 C40 184 34 178 34 168 Z';
  const SOLADO_CORRIDA =
    'M36 178 L372 178 C384 179 390 186 384 191 C380 195 371 196 360 196 L54 196 C42 196 36 192 36 186 Z';

  // Topo da entressola de corrida em função de x (usado no Shox e nas bolhas do TN).
  function topoEntressola(x) {
    if (x <= 54) return 132;
    if (x <= 140) return 132 + (x - 54) * (4 / 86);
    return 136 + (x - 140) * (14 / 212);
  }

  function sombra() {
    return '<ellipse cx="210" cy="203" rx="178" ry="9" fill="#000" opacity=".13"/>';
  }

  function cadarcos(x1, y1, x2, y2, n, cor) {
    let s = '';
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const px = -dy / len, py = dx / len; // vetor perpendicular
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      // desloca para dentro do cabedal, para os cadarços não "saírem" do tênis
      const cx = x1 + dx * t + px * 9, cy = y1 + dy * t + py * 9;
      const a = 7;
      s += '<line x1="' + (cx - px * a - dx / len * 3).toFixed(1) + '" y1="' + (cy - py * a - dy / len * 3).toFixed(1) +
        '" x2="' + (cx + px * a + dx / len * 3).toFixed(1) + '" y2="' + (cy + py * a + dy / len * 3).toFixed(1) +
        '" stroke="#000" stroke-opacity=".25" stroke-width="7" stroke-linecap="round"/>';
      s += '<line x1="' + (cx - px * a - dx / len * 3).toFixed(1) + '" y1="' + (cy - py * a - dy / len * 3).toFixed(1) +
        '" x2="' + (cx + px * a + dx / len * 3).toFixed(1) + '" y2="' + (cy + py * a + dy / len * 3).toFixed(1) +
        '" stroke="' + cor + '" stroke-width="4.5" stroke-linecap="round"/>';
    }
    return s;
  }

  function contorno(d) {
    return '<path d="' + d + '" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="1.6" stroke-linejoin="round"/>';
  }

  // Sombreado sutil para dar volume (degradê do claro para o escuro).
  function volume(id, d, clip) {
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs>' +
      '<path d="' + d + '" fill="url(#' + id + ')" clip-path="url(#' + clip + ')"/>';
  }

  function golaInterna(cor) {
    return '<path d="M50 80 C60 70 84 70 104 76 C122 82 142 84 160 74 L198 52" fill="none" stroke="' + cor +
      '" stroke-width="7" stroke-linecap="round" opacity=".55"/>';
  }

  // ---------- Tênis de cano baixo: Air Force 1 e Dunk ----------
  function canoBaixo(c, tipo) {
    const clip = novoId('clip');
    const vol = novoId('vol');
    let s = '<defs><clipPath id="' + clip + '"><path d="' + CABEDAL_CANO_BAIXO + '"/></clipPath></defs>';
    s += sombra();
    s += '<path d="' + CABEDAL_CANO_BAIXO + '" fill="' + c.cabedal + '"/>';
    s += '<g clip-path="url(#' + clip + ')">';
    const sob = c.sobreposicao;
    // Biqueira, contraforte (calcanhar) e ilhoses
    s += '<path d="M300 170 C296 140 306 116 330 106 L400 106 L400 170 Z" fill="' + sob + '"/>';
    s += '<path d="M0 170 L0 40 L80 40 C80 92 98 134 132 170 Z" fill="' + sob + '"/>';
    s += '<path d="M222 82 C262 100 302 110 342 118" fill="none" stroke="' + sob + '" stroke-width="34"/>';
    if (tipo === 'dunk') {
      // Painel lateral que liga o calcanhar ao cadarço, típico do Dunk
      s += '<path d="M40 128 C110 128 170 110 236 86 L250 104 C190 132 120 150 40 152 Z" fill="' + sob + '"/>';
    } else {
      // Perfurações na biqueira do AF1
      for (let y = 128; y <= 148; y += 9) {
        for (let x = 336; x <= 380; x += 10) {
          s += '<circle cx="' + (x + (y % 2 ? 5 : 0)) + '" cy="' + y + '" r="1.8" fill="#000" opacity=".18"/>';
        }
      }
      s += '<path d="M40 140 C120 138 190 118 236 92" fill="none" stroke="' + (c.destaque || sob) + '" stroke-width="9" stroke-linecap="round"/>';
    }
    // Costuras
    s += '<path d="M302 168 C298 142 308 118 332 108" fill="none" stroke="#000" stroke-opacity=".25" stroke-dasharray="3 3"/>';
    s += '<path d="M84 44 C84 92 100 132 132 168" fill="none" stroke="#000" stroke-opacity=".25" stroke-dasharray="3 3"/>';
    s += '<path d="M218 98 C258 114 298 124 338 132" fill="none" stroke="#000" stroke-opacity=".2" stroke-dasharray="3 3"/>';
    s += '</g>';
    s += volume(vol, CABEDAL_CANO_BAIXO, clip);
    s += golaInterna('#000');
    // Lingueta e etiqueta do calcanhar
    s += '<path d="M198 52 C208 46 218 50 220 60 L226 80 L204 70 Z" fill="' + sob + '" opacity=".9"/>';
    s += '<rect x="44" y="92" width="10" height="26" rx="3" fill="' + (c.destaque || sob) + '"/>';
    s += contorno(CABEDAL_CANO_BAIXO);
    s += cadarcos(232, 88, 326, 114, 5, c.cadarco);
    // Solado tipo "cupsole": alto e reto
    s += '<path d="M36 150 H370 Q388 152 387 170 Q386 186 368 188 H52 Q35 188 33 170 Q32 152 36 150 Z" fill="' + c.entressola + '"/>';
    s += '<path d="M42 160 H376" stroke="#000" stroke-opacity=".22" stroke-dasharray="4 3"/>';
    s += '<path d="M40 182 H382 Q384 194 368 195 H54 Q38 194 40 182 Z" fill="' + c.solado + '"/>';
    s += contorno('M36 150 H370 Q388 152 387 170 Q386 186 368 188 H52 Q35 188 33 170 Q32 152 36 150 Z');
    return s;
  }

  // ---------- Partes comuns dos modelos de corrida ----------
  function baseCorrida(cabedalFill, defsExtra) {
    const clip = novoId('clip');
    let s = '<defs><clipPath id="' + clip + '"><path d="' + CABEDAL_CORRIDA + '"/></clipPath>' + (defsExtra || '') + '</defs>';
    s += sombra();
    s += '<path d="' + CABEDAL_CORRIDA + '" fill="' + cabedalFill + '"/>';
    return { s: s, clip: clip };
  }

  function entressolaCorrida(c, extra) {
    let s = '<path d="' + ENTRESSOLA_CORRIDA + '" fill="' + c.entressola + '"/>';
    s += extra || '';
    s += contorno(ENTRESSOLA_CORRIDA);
    s += '<path d="' + SOLADO_CORRIDA + '" fill="' + c.solado + '"/>';
    return s;
  }

  function janelaAir(id, x, y, w, h, cor) {
    let s = '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="' + cor + '" stop-opacity=".55"/></linearGradient></defs>';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + Math.min(9, h / 2) + '" fill="url(#' + id + ')" stroke="#000" stroke-opacity=".25"/>';
    for (let i = x + 10; i < x + w - 4; i += 10) {
      s += '<line x1="' + i + '" y1="' + (y + 3) + '" x2="' + i + '" y2="' + (y + h - 3) + '" stroke="#000" stroke-opacity=".12"/>';
    }
    return s;
  }

  // ---------- Air Max Plus (TN) ----------
  function tn(c) {
    const grad = novoId('tng');
    const stops = c.gradiente.map(function (cor, i, arr) {
      return '<stop offset="' + (i / (arr.length - 1)) + '" stop-color="' + cor + '"/>';
    }).join('');
    const b = baseCorrida('url(#' + grad + ')', '<linearGradient id="' + grad + '" x1="0" y1="0" x2="0" y2="1">' + stops + '</linearGradient>');
    let s = b.s;
    s += '<g clip-path="url(#' + b.clip + ')" fill="none" stroke="' + c.ondas + '" stroke-linecap="round">';
    // As famosas linhas onduladas ("palmeiras")
    s += '<path d="M30 150 C70 146 96 120 130 112 C168 102 186 82 214 64" stroke-width="6"/>';
    s += '<path d="M52 162 C100 158 130 136 168 126 C206 116 228 98 252 86" stroke-width="6"/>';
    s += '<path d="M96 168 C150 162 184 146 220 138 C258 128 282 114 300 108" stroke-width="6"/>';
    s += '<path d="M150 170 C200 166 240 154 276 146 C308 140 330 130 350 124" stroke-width="5"/>';
    s += '</g>';
    s += golaInterna('#000');
    s += '<path d="M196 54 C206 48 216 52 218 62 L224 82 L204 72 Z" fill="' + c.lingueta + '"/>';
    s += contorno(CABEDAL_CORRIDA);
    s += cadarcos(230, 90, 320, 118, 5, c.cadarco);
    // Bolhas Tuned Air
    let bolhas = '';
    const bid = novoId('tnb');
    bolhas += '<defs><radialGradient id="' + bid + '" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".95"/>' +
      '<stop offset="1" stop-color="' + c.bolhas + '" stop-opacity=".8"/></radialGradient></defs>';
    [64, 86, 108, 262, 284, 306, 328].forEach(function (x) {
      const top = topoEntressola(x) + 12;
      bolhas += '<rect x="' + (x - 9) + '" y="' + top + '" width="18" height="' + (174 - top) + '" rx="8" fill="url(#' + bid + ')" stroke="#000" stroke-opacity=".25"/>';
    });
    // "Rabo de baleia" (shank) no meio do pé
    bolhas += '<path d="M150 176 C170 150 200 146 236 152 C220 160 204 168 196 178 Z" fill="' + c.ondas + '" opacity=".9"/>';
    s += entressolaCorrida(c, bolhas);
    return s;
  }

  // ---------- Air Max 95 ----------
  function am95(c) {
    const b = baseCorrida(c.camadas[3]);
    let s = b.s;
    s += '<g clip-path="url(#' + b.clip + ')">';
    // Camadas laterais em degradê (de baixo para cima)
    s += '<path d="M0 200 L0 104 C50 96 90 112 130 100 C170 88 210 104 250 98 C290 92 330 110 400 104 L400 200 Z" fill="' + c.camadas[2] + '"/>';
    s += '<path d="M0 200 L0 124 C50 116 90 132 130 120 C170 108 210 124 250 118 C290 112 330 130 400 124 L400 200 Z" fill="' + c.camadas[1] + '"/>';
    s += '<path d="M0 200 L0 142 C50 136 90 150 130 140 C170 130 210 144 250 138 C290 132 330 148 400 142 L400 200 Z" fill="' + c.camadas[0] + '"/>';
    // Biqueira em tela (mesh)
    s += '<path d="M318 200 L318 120 C350 116 380 126 400 132 L400 200 Z" fill="' + c.camadas[1] + '" opacity=".8"/>';
    s += '</g>';
    s += golaInterna('#000');
    s += contorno(CABEDAL_CORRIDA);
    // Ilhoses em cor de destaque
    for (let i = 0; i < 6; i++) {
      s += '<circle cx="' + (230 + i * 18) + '" cy="' + (91 + i * 5.4) + '" r="3.5" fill="' + c.destaque + '"/>';
    }
    s += cadarcos(230, 90, 322, 120, 5, c.cadarco);
    const j1 = novoId('air'), j2 = novoId('air');
    s += entressolaCorrida(c, janelaAir(j1, 60, 146, 70, 26, c.destaque) + janelaAir(j2, 292, 158, 48, 18, c.destaque));
    return s;
  }

  // ---------- Air Max 90 ----------
  function am90(c) {
    const b = baseCorrida(c.cabedal);
    let s = b.s;
    s += '<g clip-path="url(#' + b.clip + ')">';
    // Malha (mesh) pontilhada na parte central
    for (let y = 92; y < 134; y += 7) {
      for (let x = 120; x < 300; x += 7) {
        s += '<circle cx="' + (x + (y % 2 ? 3 : 0)) + '" cy="' + y + '" r="1.3" fill="#000" opacity=".1"/>';
      }
    }
    s += '<path d="M0 200 L0 132 C90 134 200 132 290 126 C320 122 348 114 370 112 L400 112 L400 200 Z" fill="' + c.painel + '"/>';
    s += '<path d="M0 200 L0 40 L84 40 C86 90 104 126 140 150 L140 200 Z" fill="' + c.painel + '"/>';
    s += '<path d="M222 84 C262 102 302 114 342 122" fill="none" stroke="' + c.painel + '" stroke-width="30"/>';
    s += '<path d="M90 142 C120 120 150 108 186 104 L194 116 C160 122 130 134 104 152 Z" fill="' + c.destaque + '"/>';
    s += '</g>';
    s += golaInterna('#000');
    s += '<rect x="46" y="96" width="10" height="24" rx="3" fill="' + c.destaque + '"/>';
    s += contorno(CABEDAL_CORRIDA);
    s += cadarcos(230, 90, 322, 120, 5, c.cadarco);
    const j = novoId('air');
    let extra = janelaAir(j, 62, 146, 62, 24, c.destaque);
    extra += '<path d="M40 166 C120 170 220 172 380 170" stroke="' + c.destaque + '" stroke-width="3" fill="none" opacity=".7"/>';
    s += entressolaCorrida(c, extra);
    return s;
  }

  // ---------- Air Max 97 ----------
  function am97(c) {
    const b = baseCorrida(c.cabedal);
    let s = b.s;
    s += '<g clip-path="url(#' + b.clip + ')" fill="none" stroke="' + c.linhas + '" stroke-width="2.2">';
    for (let k = 0; k < 9; k++) {
      const y = 78 + k * 9;
      s += '<path d="M20 ' + (y + 18) + ' C110 ' + (y + 8) + ' 200 ' + (y + 30) + ' 300 ' + (y + 34) + ' C340 ' + (y + 36) + ' 370 ' + (y + 40) + ' 400 ' + (y + 46) + '"/>';
    }
    s += '</g>';
    s += golaInterna('#000');
    s += '<path d="M244 98 L262 92" stroke="' + c.destaque + '" stroke-width="5" stroke-linecap="round"/>';
    s += contorno(CABEDAL_CORRIDA);
    s += cadarcos(230, 90, 322, 120, 5, c.cadarco);
    const j = novoId('air');
    s += entressolaCorrida(c, janelaAir(j, 56, 150, 300, 20, '#9ecbff'));
    return s;
  }

  // ---------- Shox (TL = colunas de ponta a ponta / R4 = 4 colunas) ----------
  function shox(c, completo) {
    const b = baseCorrida(c.cabedal);
    let s = b.s;
    s += '<g clip-path="url(#' + b.clip + ')">';
    s += '<path d="M0 200 L0 120 C100 118 220 112 300 104 C340 100 370 104 400 110 L400 200 Z" fill="' + c.painel + '"/>';
    s += '<path d="M60 128 C140 116 210 98 260 84" fill="none" stroke="' + c.destaque + '" stroke-width="4" stroke-linecap="round"/>';
    s += '</g>';
    s += golaInterna('#000');
    s += contorno(CABEDAL_CORRIDA);
    s += cadarcos(230, 90, 322, 120, 5, c.cadarco);

    const gid = novoId('shx');
    s += '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + c.colunas[1] + '"/>' +
      '<stop offset=".45" stop-color="' + c.colunas[0] + '"/><stop offset="1" stop-color="' + c.colunas[1] + '"/></linearGradient></defs>';
    // Placa superior acompanhando a entressola
    s += '<path d="M38 140 C40 134 46 132 54 132 L140 136 C220 142 300 148 352 150 C376 151 388 156 388 164 ' +
      'L380 162 C330 160 250 154 140 148 L54 146 C46 146 40 146 38 140 Z" fill="' + c.placa + '"/>';
    const xs = completo ? [60, 92, 124, 156, 196, 236, 276, 316, 350] : [60, 92, 124, 156];
    xs.forEach(function (x) {
      const top = topoEntressola(x) + 10;
      s += '<rect x="' + (x - 11) + '" y="' + top + '" width="22" height="' + (178 - top) + '" rx="10" fill="url(#' + gid + ')" stroke="#000" stroke-opacity=".3"/>';
    });
    if (!completo) {
      s += '<path d="M176 146 L352 154 C376 156 388 160 387 170 C385 180 375 184 362 184 L176 184 Z" fill="' + (c.entressola || c.placa) + '"/>';
    }
    s += '<path d="M40 176 H376 Q390 178 386 186 H40 Z" fill="' + c.placa + '"/>';
    s += '<path d="' + SOLADO_CORRIDA + '" fill="' + c.solado + '"/>';
    return s;
  }

  // ---------- Roupas e acessórios (viewBox 0 0 300 300) ----------
  function simbolo(cor, x, y, escala) {
    const e = escala || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')" fill="' + cor + '">' +
      '<path d="M0 0 H9 L19 12 L9 24 H0 L10 12 Z"/><path d="M13 0 H22 L32 12 L22 24 H13 L23 12 Z" opacity=".55"/></g>';
  }

  function textoVyro(cor, x, y, tam, conteudo) {
    const t = String(conteudo || 'VYRO').replace(/[<>&"]/g, '');
    const tamanho = Math.min(tam, Math.round(tam * 4.6 / Math.max(4, t.length)));
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Archivo, Arial Black, Impact, sans-serif" font-weight="900" ' +
      'font-style="italic" font-size="' + tamanho + '" letter-spacing="-1" fill="' + cor + '">' + t + '</text>';
  }

  const ROUPAS = {
    camiseta: function (c) {
      const d = 'M98 46 C112 58 132 64 150 64 C168 64 188 58 202 46 L252 70 L274 122 L236 136 L224 116 L224 262 L76 262 L76 116 L64 136 L26 122 L48 70 Z';
      return '<ellipse cx="150" cy="276" rx="90" ry="7" fill="#000" opacity=".12"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<path d="M110 50 C124 60 138 64 150 64 C162 64 176 60 190 50" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="5"/>' +
        (c.texto ? textoVyro(c.estampa, 150, 160, 46, c.texto) : simbolo(c.estampa, 134, 150, 1)) + contorno(d);
    },
    moletom: function (c) {
      const d = 'M96 60 C104 40 126 26 150 26 C174 26 196 40 204 60 L250 78 L278 214 L244 222 L226 132 L226 266 L74 266 L74 132 L56 222 L22 214 L50 78 Z';
      return '<ellipse cx="150" cy="280" rx="96" ry="7" fill="#000" opacity=".12"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<path d="M112 72 C118 52 134 42 150 42 C166 42 182 52 188 72 C176 86 124 86 112 72 Z" fill="#000" opacity=".2"/>' +
        '<path d="M138 84 L134 128 M162 84 L166 128" stroke="' + c.detalhe + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M98 196 H202 L214 244 H86 Z" fill="#000" opacity=".12"/>' +
        (c.texto ? textoVyro(c.estampa, 150, 172, 40, c.texto) : simbolo(c.estampa, 126, 140, 1.5)) +
        '<rect x="74" y="252" width="152" height="14" fill="#000" opacity=".12"/>' + contorno(d);
    },
    jaqueta: function (c) {
      const d = 'M100 50 C112 40 130 34 150 34 C170 34 188 40 200 50 L252 74 L280 216 L246 224 L228 130 L228 266 L72 266 L72 130 L54 224 L20 216 L48 74 Z';
      return '<ellipse cx="150" cy="280" rx="96" ry="7" fill="#000" opacity=".12"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<path d="M48 74 L100 50 L120 120 L72 150 L54 224 L20 216 Z" fill="' + c.recorte + '"/>' +
        '<path d="M252 74 L200 50 L180 120 L228 150 L246 224 L280 216 Z" fill="' + c.recorte + '"/>' +
        '<path d="M150 50 V266" stroke="' + c.detalhe + '" stroke-width="3" stroke-dasharray="4 3"/>' +
        '<rect x="70" y="250" width="160" height="16" fill="#000" opacity=".2"/>' +
        contorno(d);
    },
    bermuda: function (c) {
      const d = 'M66 60 H234 L254 230 L164 240 L150 130 L136 240 L46 230 Z';
      return '<ellipse cx="150" cy="262" rx="100" ry="7" fill="#000" opacity=".12"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<rect x="66" y="60" width="168" height="22" fill="#000" opacity=".25"/>' +
        '<path d="M142 82 L136 108 M158 82 L164 108" stroke="' + c.detalhe + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M60 150 L82 150 M240 150 L218 150" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>' +
        contorno(d);
    },
    calca: function (c) {
      const d = 'M92 30 H208 L226 272 L166 278 L150 120 L134 278 L74 272 Z';
      return '<ellipse cx="150" cy="288" rx="90" ry="6" fill="#000" opacity=".12"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<rect x="92" y="30" width="116" height="18" fill="#000" opacity=".25"/>' +
        '<path d="M144 48 L140 74 M156 48 L160 74" stroke="' + c.detalhe + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M88 120 L106 170 M212 120 L194 170" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>' +
        '<rect x="74" y="258" width="60" height="14" fill="#000" opacity=".25"/><rect x="166" y="262" width="60" height="14" fill="#000" opacity=".25"/>' +
        contorno(d);
    },
    bone: function (c) {
      const d = 'M60 180 C60 110 100 70 150 70 C200 70 240 110 240 180 Z';
      return '<ellipse cx="160" cy="240" rx="110" ry="8" fill="#000" opacity=".12"/>' +
        '<path d="M150 178 C210 172 268 180 286 204 C270 214 210 212 150 200 Z" fill="' + c.base + '"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<path d="M150 70 V178 M104 80 C94 120 96 150 100 180 M196 80 C206 120 204 150 200 180" stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none"/>' +
        '<circle cx="150" cy="72" r="6" fill="' + c.base + '" stroke="#fff" stroke-opacity=".2"/>' +
        '<path d="M124 136 C140 150 166 148 186 124 C170 136 150 140 124 136 Z" fill="' + c.detalhe + '"/>' + contorno(d);
    },
    bolsa: function (c) {
      const d = 'M60 120 H240 Q256 120 256 136 V236 Q256 252 240 252 H60 Q44 252 44 236 V136 Q44 120 60 120 Z';
      return '<ellipse cx="150" cy="266" rx="110" ry="7" fill="#000" opacity=".12"/>' +
        '<path d="M70 124 C70 40 230 40 230 124" fill="none" stroke="' + c.base + '" stroke-width="12"/>' +
        '<path d="M70 124 C70 40 230 40 230 124" fill="none" stroke="' + c.detalhe + '" stroke-width="3" stroke-dasharray="6 6"/>' +
        '<path d="' + d + '" fill="' + c.base + '"/>' +
        '<path d="M44 160 H256" stroke="' + c.detalhe + '" stroke-width="4"/>' +
        '<rect x="96" y="186" width="108" height="40" rx="8" fill="#000" opacity=".25"/>' +
        textoVyro(c.detalhe, 150, 216, 26, c.texto) + contorno(d);
    },
    meias: function (c) {
      function meia(dx, cor, faixa) {
        const d = 'M' + (dx + 30) + ' 40 H' + (dx + 80) + ' V190 C' + (dx + 80) + ' 230 ' + (dx + 60) + ' 250 ' + (dx + 20) + ' 250 H' + (dx - 10) +
          ' C' + (dx - 30) + ' 250 ' + (dx - 30) + ' 222 ' + (dx - 10) + ' 212 L' + (dx + 30) + ' 190 Z';
        return '<path d="' + d + '" fill="' + cor + '"/>' +
          '<rect x="' + (dx + 30) + '" y="58" width="50" height="7" fill="' + faixa + '"/><rect x="' + (dx + 30) + '" y="72" width="50" height="7" fill="' + faixa + '"/>' +
          contorno(d);
      }
      return '<ellipse cx="150" cy="264" rx="120" ry="7" fill="#000" opacity=".12"/>' +
        meia(40, '#d9d9d9', '#111') + meia(110, '#111111', '#C7FF3D') + meia(180, c.base, c.detalhe);
    },
  };

  // ---------- API pública ----------
  function produto(prod, opcoes) {
    const o = opcoes || {};
    const c = prod.arte || {};
    let corpo, viewBox;
    switch (prod.modelo) {
      case 'af1': corpo = canoBaixo(c, 'af1'); break;
      case 'dunk': corpo = canoBaixo(c, 'dunk'); break;
      case 'tn': corpo = tn(c); break;
      case 'am95': corpo = am95(c); break;
      case 'am90': corpo = am90(c); break;
      case 'am97': corpo = am97(c); break;
      case 'shox-tl': corpo = shox(c, true); break;
      case 'shox-r4': corpo = shox(c, false); break;
      default:
        corpo = ROUPAS[prod.modelo] ? ROUPAS[prod.modelo](c) : '';
    }
    viewBox = ROUPAS[prod.modelo] ? '0 0 300 300' : '0 0 420 220';
    const titulo = (prod.nome + ' ' + (prod.cor || '')).replace(/[<>&"]/g, '');
    const transform = o.espelhar ? ' style="transform:scaleX(-1)"' : '';
    return '<svg class="arte-produto" viewBox="' + viewBox + '" role="img" aria-label="' + titulo + '" xmlns="http://www.w3.org/2000/svg"' + transform + '>' +
      '<title>' + titulo + '</title>' + corpo + '</svg>';
  }

  function logo(opcoes) {
    const o = opcoes || {};
    return '<span class="logo' + (o.classe ? ' ' + o.classe : '') + '">' +
      '<svg class="logo-simbolo" viewBox="0 0 34 26" aria-hidden="true"><path d="M1 1 H10 L20 13 L10 25 H1 L11 13 Z" fill="#C7FF3D"/>' +
      '<path d="M14 1 H23 L33 13 L23 25 H14 L24 13 Z" fill="#C7FF3D" opacity=".55"/></svg>' +
      '<span class="logo-texto">VYRO</span></span>';
  }

  root.VyroArt = { produto: produto, logo: logo, simbolo: simbolo };
})(typeof self !== 'undefined' ? self : this);
