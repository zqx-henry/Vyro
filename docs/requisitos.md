# Documento de requisitos — VYRO Store

Componentes relacionados: **II.1 Análise e Projeto de Sistemas** · **III.6 Linguagem, Trabalho e Tecnologia**

## 1. Visão geral

A VYRO Store é uma loja virtual independente de sneakers (foco em Nike: Air Max TN, Air Max 95, Shox,
Air Force 1 e Dunk) e de roupas/acessórios streetwear. Identidade visual em preto `#111111`, branco `#FFFFFF`
e verde-limão `#C7FF3D`. Slogan: **"Seu próximo Nike está aqui."**

**Objetivo do projeto:** servir de exemplo, no Visita Etec, do que se aprende no curso Técnico em
Desenvolvimento de Sistemas, relacionando cada funcionalidade a um componente do plano de curso.

**Partes interessadas:** visitantes do Visita Etec, alunos e professores do curso, cliente fictício da loja.

## 2. Requisitos funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF01 | Exibir página inicial com banners promocionais, categorias, lançamentos, mais vendidos e ofertas | Alta |
| RF02 | Listar produtos com filtros (categoria, linha, destaque, tamanho disponível) e ordenação | Alta |
| RF03 | Buscar produtos por texto, ignorando acentos e maiúsculas, com sugestões | Média |
| RF04 | Exibir página do produto com imagens, preço, preço no Pix, parcelamento, tamanhos e estoque | Alta |
| RF05 | Calcular frete pelo CEP (API ViaCEP) com opções Econômico e Expresso | Alta |
| RF06 | Adicionar, alterar quantidade e remover itens do carrinho | Alta |
| RF07 | Aplicar cupom de desconto | Média |
| RF08 | Finalizar compra com identificação, endereço (preenchido pelo CEP) e pagamento (Pix, cartão, boleto) | Alta |
| RF09 | Exibir confirmação do pedido com o JSON e o SQL equivalentes | Média |
| RF10 | Favoritar produtos | Baixa |
| RF11 | Exportar o carrinho para planilha (CSV) | Baixa |
| RF12 | Modo Etec: mostrar o componente curricular de cada parte da página | Alta |
| RF13 | Página do curso com módulos, componentes, carga horária e certificações | Alta |
| RF14 | Laboratório com demonstrações interativas (algoritmos, SQL, HTTP, segurança, Arduino, testes, Kanban) | Média |
| RF15 | API REST para listar produtos, calcular frete e criar/consultar pedidos | Média |

## 3. Requisitos não funcionais

| ID | Requisito |
|---|---|
| RNF01 | Funcionar abrindo o `index.html` direto, sem servidor e sem instalar nada |
| RNF02 | Funcionar sem internet (exceto consulta de CEP, que tem alternativa local) |
| RNF03 | Layout responsivo, mobile-first, de 320 px até telas grandes |
| RNF04 | Acessibilidade: HTML semântico, textos alternativos, navegação por teclado e foco visível |
| RNF05 | Segurança: todo texto digitado é escapado antes de ir para a tela (XSS); servidor envia cabeçalhos de segurança e CSP |
| RNF06 | Privacidade (LGPD): dados ficam apenas no navegador, com opção de visualizar e apagar |
| RNF07 | Testabilidade: regras de negócio em funções puras cobertas por testes automatizados |
| RNF08 | Sem dependências externas obrigatórias (JavaScript puro e Node.js nativo) |

## 4. Regras de negócio

| ID | Regra |
|---|---|
| RN01 | Pagamento no Pix tem 5% de desconto sobre o total |
| RN02 | Parcelamento em até 10x sem juros, com parcela mínima de R$ 30,00 |
| RN03 | Frete Econômico grátis para compras a partir de R$ 999,00 |
| RN04 | Frete calculado pela região do CEP (SP, Sudeste, Sul, Centro-Oeste, Nordeste, Norte) |
| RN05 | Não é possível comprar quantidade maior que o estoque do tamanho escolhido |
| RN06 | Cupons: `VISITAETEC` (15%), `PRIMEIRACOMPRA` (10%), `VYRO50` (R$ 50 acima de R$ 500) |
| RN07 | CPF validado pelos dígitos verificadores; cartão validado pelo algoritmo de Luhn |
| RN08 | Troca ou devolução em até 7 dias após o recebimento (CDC, art. 49) |
| RN09 | O CPF é armazenado mascarado (`***.982.247-**`), seguindo o princípio da minimização da LGPD |

## 5. Histórias de usuário (backlog)

| ID | História | Pontos | Situação |
|---|---|---|---|
| H1 | Como cliente, quero ver os lançamentos na página inicial | 3 | Pronto |
| H2 | Como cliente, quero filtrar tênis pelo meu tamanho | 5 | Pronto |
| H3 | Como cliente, quero calcular o frete pelo CEP | 5 | Pronto |
| H4 | Como cliente, quero usar um cupom de desconto | 2 | Pronto |
| H5 | Como visitante da Etec, quero ver qual matéria ensina cada parte do site | 5 | Pronto |
| H6 | Como cliente, quero pagar com Pix, cartão ou boleto | 8 | Em teste |
| H7 | Como lojista, quero um painel com as vendas do dia | 8 | Em andamento |
| H8 | Como cliente, quero acompanhar a entrega do meu pedido | 5 | Em andamento |
| H9 | Como lojista, quero cadastrar produtos sem mexer no código | 8 | Backlog |
| H10 | Como cliente, quero criar uma conta e ver meus pedidos | 13 | Backlog |
| H11 | Como cliente, quero ser avisado quando meu tamanho voltar | 5 | Backlog |

## 6. Modelo de dados (resumo)

```mermaid
erDiagram
    CATEGORIA ||--o{ PRODUTO : classifica
    LINHA ||--o{ PRODUTO : agrupa
    PRODUTO ||--o{ ESTOQUE : "tem tamanhos"
    PRODUTO ||--o{ PRODUTO_TAG : "tem tags"
    CLIENTE ||--o{ PEDIDO : faz
    PEDIDO ||--|{ ITEM_PEDIDO : contem
    PRODUTO ||--o{ ITEM_PEDIDO : "aparece em"

    PRODUTO {
        int id PK
        string sku UK
        string nome
        string cor
        string categoria_id FK
        string linha_id FK
        decimal preco
        decimal preco_antigo
    }
    ESTOQUE {
        int produto_id PK, FK
        string tamanho PK
        int quantidade
    }
    PEDIDO {
        int id PK
        string numero UK
        int cliente_id FK
        decimal total
        enum forma_pagamento
        enum status
    }
    ITEM_PEDIDO {
        int pedido_id PK, FK
        int produto_id PK, FK
        string tamanho PK
        int quantidade
        decimal preco_unitario
    }
```

Script completo: [`database/vyro.sql`](../database/vyro.sql) · versão NoSQL: [`database/mongodb.js`](../database/mongodb.js)

## 7. API REST

| Método | Rota | Resposta |
|---|---|---|
| GET | `/api/produtos?categoria=&linha=&tag=&busca=&ordem=` | 200 — lista de produtos |
| GET | `/api/produtos/{sku}` | 200 — produto · 404 — não encontrado |
| GET | `/api/frete?cep=&subtotal=` | 200 — opções de frete · 400 — CEP inválido |
| POST | `/api/pedidos` | 201 — pedido criado · 400 — dados inválidos · 409 — sem estoque |
| GET | `/api/pedidos/{numero}` | 200 — pedido · 404 — não encontrado |
