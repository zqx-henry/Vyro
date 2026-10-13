#!/usr/bin/env node
/*
 * VYRO Store — Servidor HTTP + API REST (sem dependências externas)
 * ---------------------------------------------------------------
 * Componentes: II.6 Programação Web II (back-end, REST, status HTTP)
 *              III.3 Internet e Protocolos (servidor HTTP, cabeçalhos, MIME types)
 *              III.1 Segurança (cabeçalhos de segurança, CSP, path traversal)
 *
 * Como rodar:   npm start      →  http://localhost:3000
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const produtos = require('./controllers/produtos');
const pedidos = require('./controllers/pedidos');

const RAIZ = path.resolve(__dirname, '..');
const PORTA = Number(process.env.PORT) || 3000;

// ---------- Rotas da API (método + caminho → controller) ----------
const rotas = [
  ['GET', /^\/api\/produtos$/, produtos.listar],
  ['GET', /^\/api\/produtos\/(?<sku>[\w-]+)$/, produtos.detalhar],
  ['GET', /^\/api\/frete$/, produtos.frete],
  ['POST', /^\/api\/pedidos$/, pedidos.criar],
  ['GET', /^\/api\/pedidos\/(?<numero>[\w-]+)$/, pedidos.detalhar],
];

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.md': 'text/markdown; charset=utf-8',
};

// Cabeçalhos de segurança (OWASP / Mozilla Web Security Guidelines)
const SEGURANCA = {
  'Content-Security-Policy': [
    "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com", "img-src 'self' data: https:", "connect-src 'self' https://viacep.com.br",
    "frame-ancestors 'self'", "base-uri 'self'", "form-action 'self'",
  ].join('; '),
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
};

function lerCorpo(req) {
  return new Promise((resolve, reject) => {
    let dados = '';
    req.on('data', (parte) => {
      dados += parte;
      if (dados.length > 1e6) { reject(new Error('Corpo grande demais')); req.destroy(); }
    });
    req.on('end', () => {
      if (!dados) return resolve(null);
      try { resolve(JSON.parse(dados)); } catch (e) { reject(new Error('JSON inválido')); }
    });
  });
}

function servirArquivo(req, res, caminho) {
  // Segurança: impede "path traversal" (ex.: /../../etc/passwd)
  const alvo = path.normalize(path.join(RAIZ, decodeURIComponent(caminho === '/' ? '/index.html' : caminho)));
  if (!alvo.startsWith(RAIZ + path.sep) || /[\\/](\.git|node_modules|server)([\\/]|$)/.test(alvo.slice(RAIZ.length))) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('403 Forbidden');
  }
  fs.readFile(alvo, (erro, conteudo) => {
    if (erro) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('404 Not Found');
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(alvo)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(req.method === 'HEAD' ? undefined : conteudo);
  });
}

const servidor = http.createServer(async (req, res) => {
  const inicio = Date.now();
  const url = new URL(req.url, 'http://localhost');
  Object.entries(SEGURANCA).forEach(([k, v]) => res.setHeader(k, v));
  res.on('finish', () => {
    if (process.env.NODE_ENV !== 'test') console.log(`${req.method.padEnd(6)} ${url.pathname}${url.search}  →  ${res.statusCode}  (${Date.now() - inicio} ms)`);
  });

  const json = (status, corpo) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(corpo, null, 2));
  };

  if (url.pathname.startsWith('/api/')) {
    if (req.method === 'OPTIONS') { res.writeHead(204, { Allow: 'GET, POST, OPTIONS' }); return res.end(); }
    const doCaminho = rotas.filter(([, padrao]) => padrao.test(url.pathname));
    if (!doCaminho.length) return json(404, { erro: 'Rota não encontrada.' });
    const rota = doCaminho.find(([metodo]) => metodo === req.method);
    if (!rota) return json(405, { erro: `Método ${req.method} não permitido nesta rota.` });
    try {
      const body = req.method === 'POST' ? await lerCorpo(req) : null;
      const params = url.pathname.match(rota[1]).groups || {};
      return rota[2](req, res, { params, query: url.searchParams, body, json });
    } catch (e) {
      return json(e.message === 'JSON inválido' ? 400 : 500, { erro: e.message });
    }
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') return json(405, { erro: 'Método não permitido.' });
  return servirArquivo(req, res, url.pathname);
});

// Endereços IPv4 desta máquina na rede local (Wi-Fi / cabo)
function enderecosRede() {
  const lista = [];
  Object.values(require('os').networkInterfaces()).forEach((placas) => {
    (placas || []).forEach((p) => { if (p.family === 'IPv4' && !p.internal) lista.push(p.address); });
  });
  return lista;
}

function abrirNavegador(url) {
  const { exec } = require('child_process');
  const cmd = process.platform === 'win32' ? `start "" "${url}"` : process.platform === 'darwin' ? `open "${url}"` : `xdg-open "${url}"`;
  exec(cmd, () => { /* se não conseguir abrir, o endereço já está no terminal */ });
}

function iniciar(porta, tentativas) {
  const aoFalhar = (e) => {
    servidor.removeListener('listening', aoOuvir);
    if (e.code === 'EADDRINUSE' && tentativas > 0) {
      console.log(`  A porta ${porta} já está em uso, tentando a ${porta + 1}...`);
      return iniciar(porta + 1, tentativas - 1);
    }
    console.error('  Não foi possível iniciar o servidor:', e.message);
    process.exit(1);
  };
  const aoOuvir = () => {
    servidor.removeListener('error', aoFalhar);
    const local = `http://localhost:${porta}`;
    console.log('\n  ✔ VYRO Store no ar!');
    console.log(`\n    Neste computador:     ${local}`);
    enderecosRede().forEach((ip) => console.log(`    Na mesma rede Wi-Fi:  http://${ip}:${porta}`));
    console.log(`\n    API de exemplo:       ${local}/api/produtos?linha=shox`);
    console.log('\n  Para desligar, feche esta janela ou aperte Ctrl + C.\n');
    if (process.argv.includes('--abrir')) abrirNavegador(local);
  };
  servidor.once('error', aoFalhar);
  servidor.once('listening', aoOuvir);
  servidor.listen(porta);
}

if (require.main === module) iniciar(PORTA, 10);

module.exports = servidor;
