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
  ('nike-tech', 'Nike Tech', 'Tech Fleece: leve, quente e estruturado'),
  ('nocta', 'NOCTA', 'A linha de Drake com a Nike'),
  ('nike-club', 'Nike Club', 'Os básicos da Nike Sportswear'),
  ('dri-fit', 'Dri-FIT', 'Tecido que afasta o suor'),
  ('acessorios', 'Acessórios', 'Bonés, bolsas e meias');

INSERT INTO produto (id, sku, slug, nome, cor, categoria_id, linha_id, preco, preco_antigo, avaliacao, descricao) VALUES
  (1, 'VY-0001', 'air-max-plus-deadpool', 'Nike Air Max Plus TN', '"Deadpool" Preto/Vermelho', 'tenis', 'air-max', 1299.99, NULL, 4.9, 'O TN que ganhou o apelido de "Deadpool" pelo vermelho intenso com detalhes em preto. As linhas onduladas do cabedal e as unidades Tuned Air fazem dele um dos modelos mais desejados das ruas.'),
  (2, 'VY-0002', 'air-max-plus-patta-barcelona', 'Nike Air Max Plus TN x Patta', '"FC Barcelona — Culers del Món"', 'tenis', 'air-max', 1899.99, NULL, 4.9, 'Collab da Patta com o FC Barcelona: degradê azul-grená nas cores do clube, escudo no cadarço e a inscrição "Culers del Món" na palmilha.'),
  (3, 'VY-0003', 'air-max-plus-sunset', 'Nike Air Max Plus TN', '"Sunset"', 'tenis', 'air-max', 1299.99, NULL, 4.8, 'A colorway original de 1998: degradê do amarelo ao roxo, como o céu no fim da tarde.'),
  (4, 'VY-0004', 'air-max-plus-hyper-blue', 'Nike Air Max Plus TN', '"Hyper Blue"', 'tenis', 'air-max', 1039.99, 1299.99, 4.7, 'Degradê azul com ondas que se destacam em qualquer look. Unidades Tuned Air no calcanhar e no antepé.'),
  (5, 'VY-0005', 'air-max-plus-triple-black', 'Nike Air Max Plus TN', '"Triple Black"', 'tenis', 'air-max', 1199.99, NULL, 4.8, 'Todo preto, do cadarço às bolhas de Air. O TN mais versátil para usar todos os dias.'),
  (6, 'VY-0006', 'air-max-95-og-neon', 'Nike Air Max 95 OG', '"Neon"', 'tenis', 'air-max', 1199.99, NULL, 4.9, 'A colorway original de 1995, inspirada na anatomia humana: camadas que lembram músculos, ilhoses que lembram costelas e o verde neon que virou lenda.'),
  (7, 'VY-0007', 'air-max-95-triple-white', 'Nike Air Max 95 Essential', '"Triple White"', 'tenis', 'air-max', 1099.99, NULL, 4.7, 'Branco com detalhes em Grey Fog. As camadas onduladas de couro ganham destaque no 95 todo branco.'),
  (8, 'VY-0008', 'air-max-95-corteiz-honey-black', 'Nike Air Max 95 SP x Corteiz', '"Honey Black"', 'tenis', 'air-max', 2299.99, NULL, 5.0, 'Collab da Corteiz em Black/Tour Yellow: cabedal todo preto com detalhes em amarelo-mel. Um dos 95 mais disputados dos últimos anos.'),
  (9, 'VY-0009', 'air-max-95-triple-black', 'Nike Air Max 95 Essential', '"Triple Black"', 'tenis', 'air-max', 959.99, 1199.99, 4.8, 'Todo preto, do cadarço ao solado. O 95 para quem não quer se preocupar com sujeira.'),
  (10, 'VY-0010', 'air-max-90-infrared', 'Nike Air Max 90', '"Infrared"', 'tenis', 'air-max', 899.99, NULL, 4.8, 'A janela de Air no calcanhar, os painéis cinza e os detalhes em vermelho Infrared: o clássico de 1990. Na Nike, esta versão também aparece com o nome Air Max III.'),
  (11, 'VY-0011', 'air-max-97-silver-bullet', 'Nike Air Max 97', '"Silver Bullet"', 'tenis', 'air-max', 1199.99, NULL, 4.7, 'Inspirado nos trens-bala japoneses: linhas que parecem ondas na água e Air visível de ponta a ponta.'),
  (12, 'VY-0012', 'shox-tl-black', 'Nike Shox TL', '"Black/Metallic Hematite"', 'tenis', 'shox', 1399.99, NULL, 4.9, 'Colunas Shox de ponta a ponta para um passo com efeito mola. O retorno do ícone dos anos 2000.'),
  (13, 'VY-0013', 'shox-tl-white-silver', 'Nike Shox TL', '"White/Metallic Silver"', 'tenis', 'shox', 1399.99, NULL, 4.8, 'Branco com colunas prateadas: o Shox TL na versão mais limpa e combinável.'),
  (14, 'VY-0014', 'shox-r4-black', 'Nike Shox R4', '"Triple Black"', 'tenis', 'shox', 1049.99, 1299.99, 4.7, 'Quatro colunas no calcanhar e visual agressivo. O R4 que marcou época, agora com preço de oferta.'),
  (15, 'VY-0015', 'air-force-1-07-white', 'Nike Air Force 1 ''07', '"Triple White"', 'tenis', 'air-force-1', 799.99, NULL, 4.9, 'O tênis mais vendido da VYRO. Couro branco, solado espesso e um visual que combina com absolutamente tudo.'),
  (16, 'VY-0016', 'air-force-1-07-black', 'Nike Air Force 1 ''07', '"Triple Black"', 'tenis', 'air-force-1', 799.99, NULL, 4.7, 'Todo preto e cheio de atitude. O AF1 para usar sem medo.'),
  (17, 'VY-0017', 'air-force-1-nocta-certified-lover-boy', 'Nike Air Force 1 Low x NOCTA', '"Certified Lover Boy"', 'tenis', 'air-force-1', 1499.99, NULL, 4.8, 'Parceria da Nike com a NOCTA, de Drake: AF1 branco com detalhes em azul claro e o coração "Love You Forever" no calcanhar.'),
  (18, 'VY-0018', 'dunk-low-panda', 'Nike Dunk Low Retro', '"Panda" Preto/Branco', 'tenis', 'dunk', 899.99, NULL, 4.8, 'O Dunk preto e branco que virou febre. Couro com sobreposições contrastantes e solado de borracha.'),
  (19, 'VY-0019', 'dunk-low-grey-fog', 'Nike Dunk Low Retro', '"Grey Fog"', 'tenis', 'dunk', 719.99, 899.99, 4.7, 'Cinza claro e branco: o Dunk discreto que combina com qualquer roupa.'),
  (20, 'VY-0020', 'dunk-low-university-blue', 'Nike Dunk Low Retro', '"University Blue"', 'tenis', 'dunk', 949.99, NULL, 4.6, 'Azul universitário e branco, inspirado nos times de basquete dos anos 80.'),
  (21, 'VY-0021', 'camiseta-nike-sportswear-club', 'Camiseta Nike Sportswear Club', 'Preta', 'roupas', 'nike-club', 179.99, NULL, 4.8, 'O básico da Nike: algodão macio, modelagem regular e o Swoosh bordado no peito.'),
  (22, 'VY-0022', 'camiseta-nocta-big-body-cs', 'Camiseta NOCTA Big Body CS', 'Cinza Mescla', 'roupas', 'nocta', 399.99, NULL, 4.9, 'Linha NOCTA, de Drake com a Nike: ombros caídos, corte amplo e algodão de gramatura média.'),
  (23, 'VY-0023', 'camiseta-nike-dri-fit-legend', 'Camiseta Nike Dri-FIT Legend', 'Preta', 'roupas', 'dri-fit', 129.99, 169.99, 4.7, 'Tecido Dri-FIT que afasta o suor da pele. Para treinar ou para o dia a dia.'),
  (24, 'VY-0024', 'moletom-nike-club-fleece', 'Moletom Nike Sportswear Club Fleece', 'Preto', 'roupas', 'nike-club', 449.99, NULL, 4.8, 'Moletom com capuz em fleece macio por dentro, bolso canguru e punhos canelados.'),
  (25, 'VY-0025', 'moletom-nike-dri-fit-standard-issue', 'Moletom Nike Dri-FIT Standard Issue', 'Dark Grey Heather', 'roupas', 'dri-fit', 549.99, NULL, 4.7, 'Moletom de basquete com tecido Dri-FIT: quente no aquecimento e seco durante o jogo.'),
  (26, 'VY-0026', 'jaqueta-nike-tech-fleece-windrunner', 'Jaqueta Nike Tech Fleece Windrunner', 'Preta', 'roupas', 'nike-tech', 899.99, NULL, 4.9, 'O Tech Fleece que virou uniforme do streetwear: zíper inteiro, capuz e recortes Windrunner.'),
  (27, 'VY-0027', 'calca-nike-tech-fleece-jogger', 'Calça Nike Tech Fleece Jogger', 'Preta', 'roupas', 'nike-tech', 799.99, NULL, 4.8, 'Jogger Tech Fleece com punho no tornozelo e bolso com zíper. Combina com a jaqueta Windrunner.'),
  (28, 'VY-0028', 'bone-nike-club', 'Boné Nike Club', 'Preto/Branco', 'acessorios', 'acessorios', 149.99, NULL, 4.8, 'Aba curva, regulagem traseira e Swoosh bordado na frente.'),
  (29, 'VY-0029', 'bolsa-nike-heritage-crossbody', 'Bolsa Transversal Nike Heritage', 'Preta', 'acessorios', 'acessorios', 159.99, 199.99, 4.7, 'Shoulder bag compacta com bolso principal, bolso frontal com zíper e alça ajustável.'),
  (30, 'VY-0030', 'meias-nike-everyday-cushioned', 'Meias Nike Everyday Cushioned (3 pares)', 'Branco', 'acessorios', 'acessorios', 99.99, NULL, 4.9, 'Três pares de meias cano alto com amortecimento na sola e tecido Dri-FIT.');

INSERT INTO produto_tag (produto_id, tag) VALUES
  (1, 'mais-vendido'),
  (1, 'destaque'),
  (2, 'lancamento'),
  (2, 'destaque'),
  (3, 'mais-vendido'),
  (4, 'oferta'),
  (6, 'mais-vendido'),
  (6, 'destaque'),
  (8, 'lancamento'),
  (8, 'destaque'),
  (9, 'oferta'),
  (10, 'mais-vendido'),
  (11, 'lancamento'),
  (12, 'lancamento'),
  (12, 'destaque'),
  (13, 'mais-vendido'),
  (14, 'oferta'),
  (15, 'mais-vendido'),
  (15, 'destaque'),
  (17, 'lancamento'),
  (18, 'mais-vendido'),
  (19, 'oferta'),
  (20, 'lancamento'),
  (21, 'mais-vendido'),
  (22, 'lancamento'),
  (23, 'oferta'),
  (24, 'mais-vendido'),
  (26, 'lancamento'),
  (26, 'destaque'),
  (28, 'mais-vendido'),
  (29, 'oferta');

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
  (18, '34', 4),
  (18, '35', 7),
  (18, '36', 5),
  (18, '37', 6),
  (18, '38', 7),
  (18, '39', 0),
  (18, '40', 6),
  (18, '41', 3),
  (18, '42', 2),
  (18, '43', 8),
  (18, '44', 0),
  (19, '34', 6),
  (19, '35', 2),
  (19, '36', 8),
  (19, '37', 8),
  (19, '38', 6),
  (19, '39', 1),
  (19, '40', 0),
  (19, '41', 2),
  (19, '42', 4),
  (19, '43', 4),
  (19, '44', 3),
  (20, '34', 0),
  (20, '35', 7),
  (20, '36', 0),
  (20, '37', 0),
  (20, '38', 6),
  (20, '39', 4),
  (20, '40', 2),
  (20, '41', 2),
  (20, '42', 7),
  (20, '43', 1),
  (20, '44', 8),
  (21, 'P', 1),
  (21, 'M', 2),
  (21, 'G', 2),
  (21, 'GG', 1),
  (22, 'P', 3),
  (22, 'M', 7),
  (22, 'G', 4),
  (22, 'GG', 3),
  (23, 'P', 5),
  (23, 'M', 2),
  (23, 'G', 6),
  (23, 'GG', 5),
  (24, 'P', 8),
  (24, 'M', 7),
  (24, 'G', 8),
  (24, 'GG', 6),
  (25, 'P', 0),
  (25, 'M', 2),
  (25, 'G', 0),
  (25, 'GG', 8),
  (26, 'P', 2),
  (26, 'M', 7),
  (26, 'G', 3),
  (26, 'GG', 0),
  (27, 'P', 4),
  (27, 'M', 2),
  (27, 'G', 5),
  (27, 'GG', 1),
  (28, 'Único', 6),
  (29, 'Único', 3),
  (30, '34-38', 1),
  (30, '39-44', 7);

-- Um cliente e um pedido de exemplo
INSERT INTO cliente (id, nome, email, cpf_mascarado) VALUES
  (1, 'Cliente de Exemplo', 'cliente@exemplo.com', '***.982.247-**');

-- ---------------------------------------------------------------------
-- TRANSAÇÃO: finalizar um pedido (tudo ou nada)
-- ---------------------------------------------------------------------
START TRANSACTION;
  INSERT INTO pedido (numero, cliente_id, subtotal, desconto, frete, total, forma_pagamento)
    VALUES ('VY261013-0001', 1, 1899.99, 285.00, 0.00, 1614.99, 'pix');
  SET @pedido_id = LAST_INSERT_ID();

  INSERT INTO item_pedido (pedido_id, produto_id, tamanho, quantidade, preco_unitario)
    SELECT @pedido_id, id, '34', 1, preco FROM produto WHERE sku = 'VY-0002';

  UPDATE estoque SET quantidade = quantidade - 1
   WHERE produto_id = (SELECT id FROM produto WHERE sku = 'VY-0002') AND tamanho = '34'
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
