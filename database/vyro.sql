-- =====================================================================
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
  ('tenis', 'Tênis'),
  ('roupas', 'Roupas'),
  ('acessorios', 'Acessórios');

INSERT INTO linha (id, nome, descricao) VALUES
  ('air-max', 'Air Max', 'Amortecimento visível desde 1987'),
  ('shox', 'Shox', 'As colunas que viraram ícone'),
  ('air-force-1', 'Air Force 1', 'O clássico das quadras às ruas'),
  ('dunk', 'Dunk', 'Do basquete ao skate'),
  ('streetwear', 'Streetwear', 'Roupas para completar o fit'),
  ('acessorios', 'Acessórios', 'Os detalhes que fazem a diferença');

INSERT INTO produto (id, sku, slug, nome, cor, categoria_id, linha_id, preco, preco_antigo, avaliacao, descricao) VALUES
  (1, 'VY-0001', 'air-max-plus-tn-preto-volt', 'Nike Air Max Plus TN', 'Preto/Volt', 'tenis', 'air-max', 1299.99, NULL, 4.9, 'O TN que dominou as ruas desde 1998. Cabedal com as linhas onduladas inspiradas em palmeiras ao pôr do sol e unidades Tuned Air para amortecimento em cada passo.'),
  (2, 'VY-0002', 'air-max-plus-tn-sunset', 'Nike Air Max Plus TN', 'Sunset', 'tenis', 'air-max', 1299.99, NULL, 4.8, 'A colorway que virou lenda: degradê do amarelo ao roxo, como o céu no fim da tarde. Um dos modelos mais procurados da VYRO.'),
  (3, 'VY-0003', 'air-max-plus-tn-hyper-blue', 'Nike Air Max Plus TN', 'Hyper Blue', 'tenis', 'air-max', 1039.99, 1299.99, 4.7, 'Degradê em tons de azul com ondas brancas que se destacam em qualquer look. Unidades Tuned Air no calcanhar e no antepé.'),
  (4, 'VY-0004', 'air-max-95-neon', 'Nike Air Max 95', 'Neon', 'tenis', 'air-max', 1199.99, NULL, 4.9, 'Inspirado na anatomia humana: as camadas laterais lembram músculos e a coluna vertebral. Detalhes em verde neon e Air visível no calcanhar e no antepé.'),
  (5, 'VY-0005', 'air-max-95-triple-black', 'Nike Air Max 95', 'Triple Black', 'tenis', 'air-max', 959.99, 1199.99, 4.8, 'Todo preto, do cadarço ao solado. O 95 mais versátil para usar todos os dias.'),
  (6, 'VY-0006', 'air-max-95-crimson', 'Nike Air Max 95', 'Crimson', 'tenis', 'air-max', 1249.99, NULL, 4.6, 'Camadas em degradê vermelho com o clássico solado do 95. Lançamento com estoque limitado.'),
  (7, 'VY-0007', 'air-max-90-infravermelho', 'Nike Air Max 90', 'Infravermelho', 'tenis', 'air-max', 899.99, NULL, 4.8, 'A janela de Air no calcanhar, os painéis em camurça cinza e os detalhes em vermelho infravermelho: um clássico de 1990.'),
  (8, 'VY-0008', 'air-max-97-prata', 'Nike Air Max 97', 'Prata Metálico', 'tenis', 'air-max', 1199.99, NULL, 4.7, 'Inspirado nos trens-bala japoneses, com linhas que parecem ondas na água e Air visível de ponta a ponta.'),
  (9, 'VY-0009', 'shox-tl-preto', 'Nike Shox TL', 'Preto Metálico', 'tenis', 'shox', 1399.99, NULL, 4.9, 'Colunas Shox de ponta a ponta para um passo com efeito mola. O retorno do ícone dos anos 2000.'),
  (10, 'VY-0010', 'shox-tl-branco-prata', 'Nike Shox TL', 'Branco/Prata', 'tenis', 'shox', 1399.99, NULL, 4.8, 'Branco com colunas prateadas: o Shox TL na versão mais limpa e combinável.'),
  (11, 'VY-0011', 'shox-r4-preto-vermelho', 'Nike Shox R4', 'Preto/Vermelho', 'tenis', 'shox', 1049.99, 1299.99, 4.7, 'Quatro colunas no calcanhar e visual agressivo. O R4 que marcou época, agora com preço de oferta.'),
  (12, 'VY-0012', 'air-force-1-07-branco', 'Nike Air Force 1 ''07', 'Triple White', 'tenis', 'air-force-1', 799.99, NULL, 4.9, 'O tênis mais vendido da VYRO. Couro branco, solado espesso e um visual que combina com absolutamente tudo.'),
  (13, 'VY-0013', 'air-force-1-07-preto', 'Nike Air Force 1 ''07', 'Triple Black', 'tenis', 'air-force-1', 799.99, NULL, 4.7, 'Todo preto e cheio de atitude. O AF1 para quem não quer se preocupar com sujeira.'),
  (14, 'VY-0014', 'air-force-1-low-vyro-lime', 'Nike Air Force 1 Low', 'Branco/Verde-Limão', 'tenis', 'air-force-1', 849.99, NULL, 4.8, 'Colorway branco com detalhes em verde-limão, a cor da VYRO. Edição de lançamento.'),
  (15, 'VY-0015', 'dunk-low-panda', 'Nike Dunk Low Retro', 'Preto/Branco "Panda"', 'tenis', 'dunk', 899.99, NULL, 4.8, 'O Dunk preto e branco que virou febre. Couro com sobreposições contrastantes e solado de borracha.'),
  (16, 'VY-0016', 'dunk-low-verde', 'Nike Dunk Low Retro', 'Verde/Branco', 'tenis', 'dunk', 719.99, 899.99, 4.7, 'Verde escuro e branco, inspirado nas cores dos times universitários dos anos 80.'),
  (17, 'VY-0017', 'dunk-low-cinza', 'Nike Dunk Low', 'Cinza/Branco', 'tenis', 'dunk', 949.99, NULL, 4.6, 'Tons de cinza e branco para um Dunk discreto e fácil de combinar.'),
  (18, 'VY-0018', 'camiseta-oversized-vyro-preta', 'Camiseta Oversized VYRO', 'Preta', 'roupas', 'streetwear', 149.90, NULL, 4.8, 'Algodão 100% fio 30.1 penteado, modelagem oversized e estampa VYRO em silk.'),
  (19, 'VY-0019', 'moletom-canguru-vyro-motion', 'Moletom Canguru VYRO Motion', 'Cinza Mescla', 'roupas', 'streetwear', 299.90, NULL, 4.9, 'Moletom flanelado com capuz, bolso canguru e o símbolo VYRO bordado.'),
  (20, 'VY-0020', 'jaqueta-corta-vento-vyro', 'Jaqueta Corta-Vento VYRO Tech', 'Preto/Limão', 'roupas', 'streetwear', 279.90, 349.90, 4.7, 'Nylon leve e resistente à água, recortes em verde-limão e capuz embutido na gola.'),
  (21, 'VY-0021', 'bermuda-nylon-vyro', 'Bermuda Nylon VYRO', 'Preta', 'roupas', 'streetwear', 179.90, NULL, 4.6, 'Bermuda de nylon com cordão, bolsos laterais e forro em tela.'),
  (22, 'VY-0022', 'bone-dad-hat-vyro', 'Boné Dad Hat VYRO', 'Preto', 'acessorios', 'acessorios', 129.90, NULL, 4.8, 'Aba curva, regulagem traseira com fivela de metal e símbolo VYRO bordado.'),
  (23, 'VY-0023', 'shoulder-bag-vyro-street', 'Shoulder Bag VYRO Street', 'Preto/Limão', 'acessorios', 'acessorios', 127.90, 159.90, 4.7, 'Bolsa transversal compacta com dois compartimentos e alça ajustável.'),
  (24, 'VY-0024', 'kit-meias-cano-alto-vyro', 'Kit 3 Meias Cano Alto VYRO', 'Branco/Preto/Cinza', 'acessorios', 'acessorios', 79.90, NULL, 4.9, 'Três pares de meias cano alto em algodão com punho canelado.');

INSERT INTO produto_tag (produto_id, tag) VALUES
  (1, 'lancamento'),
  (1, 'destaque'),
  (2, 'mais-vendido'),
  (3, 'oferta'),
  (4, 'mais-vendido'),
  (4, 'destaque'),
  (5, 'oferta'),
  (6, 'lancamento'),
  (7, 'mais-vendido'),
  (8, 'lancamento'),
  (9, 'lancamento'),
  (9, 'destaque'),
  (10, 'mais-vendido'),
  (11, 'oferta'),
  (12, 'mais-vendido'),
  (12, 'destaque'),
  (14, 'lancamento'),
  (15, 'mais-vendido'),
  (16, 'oferta'),
  (17, 'lancamento'),
  (18, 'mais-vendido'),
  (19, 'lancamento'),
  (20, 'oferta'),
  (22, 'mais-vendido'),
  (23, 'oferta');

INSERT INTO estoque (produto_id, tamanho, quantidade) VALUES
  (1, '34', 6),
  (1, '35', 1),
  (1, '36', 0),
  (1, '37', 8),
  (1, '38', 4),
  (1, '39', 0),
  (1, '40', 4),
  (1, '41', 3),
  (1, '42', 4),
  (1, '43', 0),
  (1, '44', 2),
  (2, '34', 8),
  (2, '35', 6),
  (2, '36', 1),
  (2, '37', 0),
  (2, '38', 3),
  (2, '39', 2),
  (2, '40', 7),
  (2, '41', 2),
  (2, '42', 6),
  (2, '43', 5),
  (2, '44', 7),
  (3, '34', 1),
  (3, '35', 1),
  (3, '36', 3),
  (3, '37', 1),
  (3, '38', 3),
  (3, '39', 5),
  (3, '40', 0),
  (3, '41', 2),
  (3, '42', 8),
  (3, '43', 2),
  (3, '44', 1),
  (4, '34', 3),
  (4, '35', 6),
  (4, '36', 5),
  (4, '37', 3),
  (4, '38', 3),
  (4, '39', 8),
  (4, '40', 3),
  (4, '41', 1),
  (4, '42', 1),
  (4, '43', 8),
  (4, '44', 6),
  (5, '34', 5),
  (5, '35', 1),
  (5, '36', 8),
  (5, '37', 4),
  (5, '38', 2),
  (5, '39', 1),
  (5, '40', 6),
  (5, '41', 0),
  (5, '42', 3),
  (5, '43', 4),
  (5, '44', 0),
  (6, '34', 7),
  (6, '35', 6),
  (6, '36', 0),
  (6, '37', 6),
  (6, '38', 2),
  (6, '39', 4),
  (6, '40', 0),
  (6, '41', 0),
  (6, '42', 5),
  (6, '43', 1),
  (6, '44', 5),
  (7, '34', 0),
  (7, '35', 1),
  (7, '36', 2),
  (7, '37', 8),
  (7, '38', 1),
  (7, '39', 7),
  (7, '40', 2),
  (7, '41', 0),
  (7, '42', 7),
  (7, '43', 7),
  (7, '44', 0),
  (8, '34', 2),
  (8, '35', 6),
  (8, '36', 4),
  (8, '37', 0),
  (8, '38', 1),
  (8, '39', 0),
  (8, '40', 5),
  (8, '41', 0),
  (8, '42', 0),
  (8, '43', 4),
  (8, '44', 4),
  (9, '34', 4),
  (9, '35', 1),
  (9, '36', 6),
  (9, '37', 1),
  (9, '38', 0),
  (9, '39', 3),
  (9, '40', 8),
  (9, '41', 8),
  (9, '42', 2),
  (9, '43', 0),
  (9, '44', 8),
  (10, '34', 6),
  (10, '35', 6),
  (10, '36', 8),
  (10, '37', 3),
  (10, '38', 0),
  (10, '39', 5),
  (10, '40', 2),
  (10, '41', 7),
  (10, '42', 4),
  (10, '43', 7),
  (10, '44', 3),
  (11, '34', 0),
  (11, '35', 1),
  (11, '36', 0),
  (11, '37', 4),
  (11, '38', 0),
  (11, '39', 8),
  (11, '40', 5),
  (11, '41', 7),
  (11, '42', 6),
  (11, '43', 3),
  (11, '44', 7),
  (12, '34', 1),
  (12, '35', 6),
  (12, '36', 3),
  (12, '37', 6),
  (12, '38', 0),
  (12, '39', 1),
  (12, '40', 8),
  (12, '41', 6),
  (12, '42', 0),
  (12, '43', 0),
  (12, '44', 2),
  (13, '34', 3),
  (13, '35', 1),
  (13, '36', 5),
  (13, '37', 8),
  (13, '38', 0),
  (13, '39', 4),
  (13, '40', 1),
  (13, '41', 6),
  (13, '42', 1),
  (13, '43', 6),
  (13, '44', 6),
  (14, '34', 5),
  (14, '35', 6),
  (14, '36', 7),
  (14, '37', 0),
  (14, '38', 8),
  (14, '39', 7),
  (14, '40', 4),
  (14, '41', 5),
  (14, '42', 3),
  (14, '43', 2),
  (14, '44', 1),
  (15, '34', 7),
  (15, '35', 1),
  (15, '36', 0),
  (15, '37', 1),
  (15, '38', 8),
  (15, '39', 0),
  (15, '40', 7),
  (15, '41', 5),
  (15, '42', 5),
  (15, '43', 0),
  (15, '44', 5),
  (16, '34', 0),
  (16, '35', 7),
  (16, '36', 1),
  (16, '37', 3),
  (16, '38', 8),
  (16, '39', 3),
  (16, '40', 0),
  (16, '41', 4),
  (16, '42', 8),
  (16, '43', 5),
  (16, '44', 0),
  (17, '34', 2),
  (17, '35', 2),
  (17, '36', 3),
  (17, '37', 5),
  (17, '38', 7),
  (17, '39', 6),
  (17, '40', 3),
  (17, '41', 3),
  (17, '42', 0),
  (17, '43', 2),
  (17, '44', 4),
  (18, 'P', 4),
  (18, 'M', 7),
  (18, 'G', 5),
  (18, 'GG', 6),
  (19, 'P', 6),
  (19, 'M', 2),
  (19, 'G', 8),
  (19, 'GG', 8),
  (20, 'P', 0),
  (20, 'M', 7),
  (20, 'G', 0),
  (20, 'GG', 0),
  (21, 'P', 1),
  (21, 'M', 2),
  (21, 'G', 2),
  (21, 'GG', 1),
  (22, 'Único', 3),
  (23, 'Único', 5),
  (24, '34-38', 8),
  (24, '39-44', 7);

-- Um cliente e um pedido de exemplo
INSERT INTO cliente (id, nome, email, cpf_mascarado) VALUES
  (1, 'Cliente de Exemplo', 'cliente@exemplo.com', '***.982.247-**');

-- ---------------------------------------------------------------------
-- TRANSAÇÃO: finalizar um pedido (tudo ou nada)
-- ---------------------------------------------------------------------
START TRANSACTION;
  INSERT INTO pedido (numero, cliente_id, subtotal, desconto, frete, total, forma_pagamento)
    VALUES ('VY261013-0001', 1, 1299.99, 194.99, 0.00, 1105.00, 'pix');
  SET @pedido_id = LAST_INSERT_ID();

  INSERT INTO item_pedido (pedido_id, produto_id, tamanho, quantidade, preco_unitario)
    SELECT @pedido_id, id, '40', 1, preco FROM produto WHERE sku = 'VY-0002';

  UPDATE estoque SET quantidade = quantidade - 1
   WHERE produto_id = (SELECT id FROM produto WHERE sku = 'VY-0002') AND tamanho = '40'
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
