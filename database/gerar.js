#!/usr/bin/env node
/*
 * Gera os scripts de banco de dados a partir do catálogo (js/data.js):
 *   database/vyro.sql      → MySQL 8 (Banco de Dados I e II)
 *   database/mongodb.js    → MongoDB / mongosh (Banco de Dados III)
 *
 * Uso: node database/gerar.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const dados = require('../js/data.js');

// Pedido de exemplo calculado a partir do catálogo (cupom VISITAETEC de 15%, pagamento no Pix)
const exemplo = dados.produtos[1];
const exTamanho = String(exemplo.tamanhos.find((t) => exemplo.estoque[t] > 0));
const exDesconto = Math.round(exemplo.preco * 0.15 * 100) / 100;
const exTotal = Math.round((exemplo.preco - exDesconto) * 100) / 100;

const q = (v) => (v === null || v === undefined ? 'NULL' : "'" + String(v).replace(/'/g, "''") + "'");
const n = (v) => (v === null || v === undefined ? 'NULL' : Number(v).toFixed(2));

// ======================= SQL (MySQL 8) =======================
let sql = `-- =====================================================================
-- VYRO Store — Banco de dados relacional (MySQL 8)
-- Componentes: I.3 Banco de Dados I (modelagem, DDL)
--              II.3 Banco de Dados II (DML, DQL, transações)
-- Arquivo gerado por database/gerar.js a partir de js/data.js
-- Projeto educacional fictício — Visita Etec
-- =====================================================================

DROP DATABASE IF EXISTS vyro_db;
CREATE DATABASE vyro_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vyro_db;

-- ---------------------------------------------------------------------
-- DDL: criação das tabelas (modelo normalizado até a 3ª forma normal)
-- ---------------------------------------------------------------------
CREATE TABLE categoria (
  id    VARCHAR(20)  PRIMARY KEY,
  nome  VARCHAR(50)  NOT NULL
);

CREATE TABLE linha (
  id         VARCHAR(20)  PRIMARY KEY,
  nome       VARCHAR(50)  NOT NULL,
  descricao  VARCHAR(120)
);

CREATE TABLE produto (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  sku           VARCHAR(10)   NOT NULL UNIQUE,
  slug          VARCHAR(80)   NOT NULL UNIQUE,
  nome          VARCHAR(80)   NOT NULL,
  cor           VARCHAR(60)   NOT NULL,
  categoria_id  VARCHAR(20)   NOT NULL,
  linha_id      VARCHAR(20)   NOT NULL,
  preco         DECIMAL(10,2) NOT NULL CHECK (preco > 0),
  preco_antigo  DECIMAL(10,2) NULL,
  avaliacao     DECIMAL(2,1)  NULL,
  descricao     TEXT,
  CONSTRAINT fk_produto_categoria FOREIGN KEY (categoria_id) REFERENCES categoria(id),
  CONSTRAINT fk_produto_linha     FOREIGN KEY (linha_id)     REFERENCES linha(id)
);

CREATE TABLE produto_tag (
  produto_id  INT          NOT NULL,
  tag         VARCHAR(20)  NOT NULL,
  PRIMARY KEY (produto_id, tag),
  CONSTRAINT fk_tag_produto FOREIGN KEY (produto_id) REFERENCES produto(id) ON DELETE CASCADE
);

-- Um produto tem vários tamanhos (relacionamento 1:N)
CREATE TABLE estoque (
  produto_id  INT          NOT NULL,
  tamanho     VARCHAR(10)  NOT NULL,
  quantidade  INT          NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
  PRIMARY KEY (produto_id, tamanho),
  CONSTRAINT fk_estoque_produto FOREIGN KEY (produto_id) REFERENCES produto(id) ON DELETE CASCADE
);

CREATE TABLE cliente (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  nome           VARCHAR(100) NOT NULL,
  email          VARCHAR(120) NOT NULL,
  cpf_mascarado  VARCHAR(14)  NULL,   -- LGPD: guardamos só o necessário
  criado_em      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pedido (
  id               INT AUTO_INCREMENT PRIMARY KEY,
  numero           VARCHAR(20)   NOT NULL UNIQUE,
  cliente_id       INT           NOT NULL,
  subtotal         DECIMAL(10,2) NOT NULL,
  desconto         DECIMAL(10,2) NOT NULL DEFAULT 0,
  frete            DECIMAL(10,2) NOT NULL DEFAULT 0,
  total            DECIMAL(10,2) NOT NULL,
  forma_pagamento  ENUM('pix', 'cartao', 'boleto') NOT NULL,
  status           ENUM('aguardando', 'pago', 'enviado', 'entregue', 'cancelado') NOT NULL DEFAULT 'aguardando',
  criado_em        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_pedido_cliente FOREIGN KEY (cliente_id) REFERENCES cliente(id)
);

-- Tabela associativa: um pedido tem vários produtos e um produto aparece em vários pedidos (N:N)
CREATE TABLE item_pedido (
  pedido_id       INT           NOT NULL,
  produto_id      INT           NOT NULL,
  tamanho         VARCHAR(10)   NOT NULL,
  quantidade      INT           NOT NULL CHECK (quantidade > 0),
  preco_unitario  DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (pedido_id, produto_id, tamanho),
  CONSTRAINT fk_item_pedido  FOREIGN KEY (pedido_id)  REFERENCES pedido(id) ON DELETE CASCADE,
  CONSTRAINT fk_item_produto FOREIGN KEY (produto_id) REFERENCES produto(id)
);

-- Carrinho de quem ainda não finalizou a compra (identificado pela sessão)
CREATE TABLE item_carrinho (
  sessao          VARCHAR(64)   NOT NULL,
  produto_id      INT           NOT NULL,
  tamanho         VARCHAR(10)   NOT NULL,
  quantidade      INT           NOT NULL CHECK (quantidade > 0),
  preco_unitario  DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (sessao, produto_id, tamanho),
  CONSTRAINT fk_carrinho_produto FOREIGN KEY (produto_id) REFERENCES produto(id)
);

CREATE INDEX idx_produto_linha ON produto (linha_id);
CREATE INDEX idx_produto_preco ON produto (preco);

-- ---------------------------------------------------------------------
-- DML: dados do catálogo
-- ---------------------------------------------------------------------
INSERT INTO categoria (id, nome) VALUES
${dados.categorias.map((c) => `  (${q(c.id)}, ${q(c.nome)})`).join(',\n')};

INSERT INTO linha (id, nome, descricao) VALUES
${dados.linhas.map((l) => `  (${q(l.id)}, ${q(l.nome)}, ${q(l.descricao)})`).join(',\n')};

INSERT INTO produto (id, sku, slug, nome, cor, categoria_id, linha_id, preco, preco_antigo, avaliacao, descricao) VALUES
${dados.produtos.map((p, i) => `  (${i + 1}, ${q(p.sku)}, ${q(p.id)}, ${q(p.nome)}, ${q(p.cor)}, ${q(p.categoria)}, ${q(p.linha)}, ${n(p.preco)}, ${n(p.precoAntigo)}, ${p.avaliacao.toFixed(1)}, ${q(p.descricao)})`).join(',\n')};

INSERT INTO produto_tag (produto_id, tag) VALUES
${dados.produtos.flatMap((p, i) => p.tags.map((t) => `  (${i + 1}, ${q(t)})`)).join(',\n')};

INSERT INTO estoque (produto_id, tamanho, quantidade) VALUES
${dados.produtos.flatMap((p, i) => p.tamanhos.map((t) => `  (${i + 1}, ${q(t)}, ${p.estoque[t]})`)).join(',\n')};

-- Um cliente e um pedido de exemplo
INSERT INTO cliente (id, nome, email, cpf_mascarado) VALUES
  (1, 'Cliente de Exemplo', 'cliente@exemplo.com', '***.982.247-**');

-- ---------------------------------------------------------------------
-- TRANSAÇÃO: finalizar um pedido (tudo ou nada)
-- ---------------------------------------------------------------------
START TRANSACTION;
  INSERT INTO pedido (numero, cliente_id, subtotal, desconto, frete, total, forma_pagamento)
    VALUES ('VY261013-0001', 1, ${n(exemplo.preco)}, ${n(exDesconto)}, 0.00, ${n(exTotal)}, 'pix');
  SET @pedido_id = LAST_INSERT_ID();

  INSERT INTO item_pedido (pedido_id, produto_id, tamanho, quantidade, preco_unitario)
    SELECT @pedido_id, id, ${q(exTamanho)}, 1, preco FROM produto WHERE sku = ${q(exemplo.sku)};

  UPDATE estoque SET quantidade = quantidade - 1
   WHERE produto_id = (SELECT id FROM produto WHERE sku = ${q(exemplo.sku)}) AND tamanho = ${q(exTamanho)}
     AND quantidade > 0;
  -- Se o UPDATE não alterar nenhuma linha (sem estoque), a aplicação executa ROLLBACK.
COMMIT;

-- ---------------------------------------------------------------------
-- DQL: consultas usadas no Laboratório do site
-- ---------------------------------------------------------------------

-- 1) Air Max abaixo de R$ 1.200 (seleção, projeção e ordenação)
SELECT sku, nome, cor, preco
  FROM produto
 WHERE linha_id = 'air-max' AND preco < 1200
 ORDER BY preco;

-- 2) Quantidade de produtos e preço médio por linha (agrupamento + funções agregadas)
SELECT linha_id AS linha, COUNT(*) AS produtos, ROUND(AVG(preco), 2) AS preco_medio
  FROM produto
 GROUP BY linha_id
 ORDER BY produtos DESC;

-- 3) Estoque por tamanho de um produto (junção interna)
SELECT p.nome, p.cor, e.tamanho, e.quantidade
  FROM produto p
 INNER JOIN estoque e ON e.produto_id = p.id
 WHERE p.sku = 'VY-0002';

-- 4) Ofertas com percentual de desconto
SELECT nome, cor, preco_antigo, preco,
       ROUND((1 - preco / preco_antigo) * 100) AS desconto_pct
  FROM produto
 WHERE preco_antigo IS NOT NULL
 ORDER BY desconto_pct DESC;

-- 5) Tamanhos esgotados
SELECT p.nome, p.cor, e.tamanho
  FROM estoque e
  JOIN produto p ON p.id = e.produto_id
 WHERE e.quantidade = 0 AND p.categoria_id = 'tenis'
 ORDER BY p.nome
 LIMIT 10;

-- 6) Unidades e valor em estoque por categoria
SELECT p.categoria_id AS categoria,
       SUM(e.quantidade) AS unidades,
       SUM(e.quantidade * p.preco) AS valor_estoque
  FROM produto p
  JOIN estoque e ON e.produto_id = p.id
 GROUP BY p.categoria_id;

-- 7) Produtos que nunca foram vendidos (junção externa à esquerda)
SELECT p.sku, p.nome, p.cor
  FROM produto p
  LEFT JOIN item_pedido i ON i.produto_id = p.id
 WHERE i.pedido_id IS NULL;

-- 8) Pedidos com o nome do cliente e a quantidade de itens
SELECT pe.numero, c.nome AS cliente, pe.total, pe.status, SUM(i.quantidade) AS itens
  FROM pedido pe
  JOIN cliente c     ON c.id = pe.cliente_id
  JOIN item_pedido i ON i.pedido_id = pe.id
 GROUP BY pe.id, pe.numero, c.nome, pe.total, pe.status;
`;

// ======================= MongoDB =======================
const docs = dados.produtos.map((p) => ({
  sku: p.sku, slug: p.id, nome: p.nome, cor: p.cor, categoria: p.categoria, linha: p.linha,
  preco: p.preco, precoAntigo: p.precoAntigo, tags: p.tags,
  estoque: p.tamanhos.map((t) => ({ tamanho: String(t), qtd: p.estoque[t] })),
  avaliacao: { media: p.avaliacao, total: p.avaliacoes },
}));

const mongo = `// =====================================================================
// VYRO Store — Banco de dados NoSQL de documentos (MongoDB)
// Componente: III.2 Banco de Dados III
// Como usar:  mongosh < database/mongodb.js
// Arquivo gerado por database/gerar.js a partir de js/data.js
// =====================================================================

use('vyro');
db.produtos.drop();

// Cada produto é UM documento, com o estoque embutido (modelo "embedded").
db.produtos.insertMany(${JSON.stringify(docs, null, 2)});

// Índices para buscas rápidas
db.produtos.createIndex({ sku: 1 }, { unique: true });
db.produtos.createIndex({ linha: 1, preco: 1 });

// ---------- Consultas (CRUD) ----------

// READ: Air Max abaixo de R$ 1.200, do mais barato para o mais caro
db.produtos.find(
  { linha: 'air-max', preco: { $lt: 1200 } },
  { _id: 0, sku: 1, nome: 1, cor: 1, preco: 1 }
).sort({ preco: 1 });

// READ: produtos com o tamanho 40 disponível
db.produtos.find({ estoque: { $elemMatch: { tamanho: '40', qtd: { $gt: 0 } } } }, { _id: 0, nome: 1, cor: 1 });

// UPDATE: vendeu um par do tamanho ${exTamanho} do ${exemplo.sku} (operador posicional $)
db.produtos.updateOne(
  { sku: '${exemplo.sku}', estoque: { $elemMatch: { tamanho: '${exTamanho}', qtd: { $gt: 0 } } } },
  { $inc: { 'estoque.$.qtd': -1 } }
);

// AGREGAÇÃO: quantidade de produtos e preço médio por linha
db.produtos.aggregate([
  { $group: { _id: '$linha', produtos: { $sum: 1 }, precoMedio: { $avg: '$preco' } } },
  { $sort: { produtos: -1 } }
]);

// AGREGAÇÃO: total de unidades em estoque por categoria
db.produtos.aggregate([
  { $unwind: '$estoque' },
  { $group: { _id: '$categoria', unidades: { $sum: '$estoque.qtd' } } }
]);
`;

fs.writeFileSync(path.join(__dirname, 'vyro.sql'), sql);
fs.writeFileSync(path.join(__dirname, 'mongodb.js'), mongo);
console.log('Gerados: database/vyro.sql e database/mongodb.js');
