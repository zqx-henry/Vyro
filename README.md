# VYRO Store — *Seu próximo Nike está aqui.*

Loja virtual **fictícia** de sneakers e streetwear, criada como **site de exemplo para o Visita Etec** do curso
**Técnico em Desenvolvimento de Sistemas — Etec Fernando Prestes**.

A ideia: o visitante navega por uma loja que parece de verdade (vitrines, produto, carrinho, frete, checkout)
e, ao ligar o **Modo Etec**, vê em cada parte da página **qual matéria do curso ensina aquilo**.
Tudo foi montado seguindo o **Plano de Curso nº 560 do Centro Paula Souza** (3 módulos, 1.200 horas).

> ⚠️ Projeto educacional para apresentação escolar. A VYRO é uma loja independente e imaginária,
> **não é um site oficial da Nike**, não vende nada e não faz cobranças. As fotos dos produtos são usadas
> só na apresentação, sem fins comerciais — **mantenha o repositório privado e não publique o site.**

## Fotos dos produtos

O catálogo tem 30 produtos Nike reais (TN "Deadpool", TN Patta "Barcelona", 95 Corteiz "Honey Black",
95 "Neon", Shox TL, AF1 NOCTA, Dunk "Panda", Nike Tech Fleece, NOCTA, Club, Dri-FIT...),
**todos já com foto** na pasta **`img/produtos/`** (funciona sem internet).

- As fotos vieram da API pública de produtos da Nike (fotos oficiais) e do StockX, e foram padronizadas
  (fundo branco, recorte e margem iguais) pelo script `ferramentas/baixar_fotos.py`.
  A origem de cada foto está em `ferramentas/fontes-fotos.json`.
- Para **trocar uma foto**, salve outra imagem em `img/produtos` com o mesmo nome
  (ex.: `air-max-plus-deadpool.jpg`), ou use a página **Fotos dos produtos** (rodapé → `index.html#/fotos`),
  que tem o botão **Buscar foto** e mostra se cada produto está com foto.
- Se alguma foto faltar, o site mostra uma ilustração em SVG no lugar (nunca uma imagem quebrada).

---

## Como abrir (escolha um jeito)

Primeiro baixe o projeto: no GitHub, clique em **Code → Download ZIP** e extraia a pasta.

### 1. Localhost com um clique (recomendado)
- **Windows:** dê dois cliques em **`iniciar.bat`**.
- **Mac/Linux:** rode `sh iniciar.sh` no terminal.

O navegador abre sozinho em **http://localhost:3000**. A janela preta também mostra um endereço
como `http://192.168.x.x:3000`: quem estiver na **mesma rede Wi-Fi** (o celular dos visitantes, por exemplo)
consegue abrir a loja por ele. Se a porta 3000 estiver ocupada, o servidor usa a 3001, 3002...

O atalho usa o [Node.js](https://nodejs.org) (18 ou mais novo). Se o computador não tiver Node, ele tenta o
Python; se não tiver nenhum dos dois, abre o `index.html` direto.

### 2. Direto no navegador — sem instalar nada
Dê dois cliques em **`index.html`**. Funciona **até sem internet**: só a busca de endereço pelo CEP precisa
de rede (e, sem rede, o frete é estimado pela faixa do CEP). Só a API do Laboratório fica desligada.

### Comandos no terminal

```bash
npm start          # servidor em http://localhost:3000
npm test           # roda os testes automatizados (unitários + API)
```

Exemplos da API: `http://localhost:3000/api/produtos?linha=shox` · `http://localhost:3000/api/frete?cep=01001000`

### 3. Online pelo GitHub Pages
Em **Settings → Pages**, escolha a branch e a pasta `/ (root)`.
(Em contas gratuitas o GitHub Pages só funciona com repositório **público**.)

---

## Roteiro rápido para apresentar

1. **Página inicial** → mostre o carrossel, as categorias e os lançamentos.
2. Abra o **Nike Air Max Plus TN "Deadpool"**, escolha um tamanho, calcule o frete e **adicione ao carrinho**.
3. No carrinho use o cupom **`VISITAETEC`** (15% OFF) e clique em **Baixar orçamento** (abre no Excel).
4. **Finalize a compra** com CPF de teste `529.982.247-25` e cartão de teste `4111 1111 1111 1111`.
5. Na confirmação, mostre os **bastidores**: o JSON enviado à API e o SQL gravado no banco.
6. Ligue o **Modo Etec** (botão no canto inferior esquerdo) e clique nas etiquetas verdes `</>`.
7. Abra o **Laboratório** (Bubble Sort animado, console SQL, Arduino simulado, testes, Kanban...).
8. Termine na página **Visita Etec → O curso**, com os 3 módulos e as certificações.

Roteiro completo, com falas e perguntas frequentes: [`docs/roteiro-apresentacao.md`](docs/roteiro-apresentacao.md).

---

## Onde cada matéria do curso aparece no site

| Código | Componente curricular | Onde aparece na VYRO |
|---|---|---|
| **Módulo I** | *Auxiliar em Desenvolvimento de Sistemas* | |
| I.1 | Inglês Instrumental | Glossário inglês → português (Laboratório › Inglês & terminal) |
| I.2 | Programação e Algoritmos | CPF (teste de mesa), Luhn, parcelas, cupons, Bubble Sort animado — `js/core.js` |
| I.3 | Banco de Dados I | Modelo E-R normalizado e DDL — `database/vyro.sql` |
| I.4 | Ética e Cidadania Organizacional | Aviso LGPD, direito de arrependimento (CDC art. 49), aviso de loja fictícia |
| I.5 | Design Digital | Identidade visual, logotipo, fotos (bitmap) e ilustrações de reserva em SVG — `js/art.js` |
| I.6 | Programação Web I | HTML5, CSS Grid/Flexbox, DOM, eventos, `fetch` + JSON, LocalStorage |
| I.7 | Fundamentos da Informática | Comandos de terminal (git, npm, ping) |
| I.8 | Operação de Software Aplicativo | Exportar o carrinho para planilha (CSV) |
| **Módulo II** | *Programador de Computadores* | |
| II.1 | Análise e Projeto de Sistemas | Requisitos (`docs/requisitos.md`) e quadro Kanban/Scrum |
| II.2 | Desenvolvimento de Sistemas | Classe `Carrinho` (POO, encapsulamento), MVC no servidor |
| II.3 | Banco de Dados II | Console SQL (SELECT, JOIN, GROUP BY) e transação do pedido |
| II.4 | Sistemas Embarcados | Medidor de pé com Arduino — `embarcados/medidor_pe.ino` + simulador |
| II.5 | Programação de Aplicativos Mobile I | Layout mobile-first, prévia no "celular" |
| II.6 | Programação Web II | API REST em Node.js — `server/` |
| II.7 | Planejamento do TCC | "Do plano ao TCC" na página do curso |
| **Módulo III** | *Técnico em Desenvolvimento de Sistemas* | |
| III.1 | Segurança de Sistemas de Informação | XSS/escapeHTML, força de senha, hash SHA-256, CSP e cabeçalhos de segurança |
| III.2 | Banco de Dados III | Documento MongoDB — `database/mongodb.js` |
| III.3 | Internet e Protocolos | Inspetor HTTP (método, status, cabeçalhos, JSON) |
| III.4 | Programação de Aplicativos Mobile II | Manifesto PWA, recursos do aparelho |
| III.5 | Programação Web III | A loja é uma **SPA** com roteador próprio — `js/app.js` |
| III.6 | Linguagem, Trabalho e Tecnologia | README, requisitos e roteiro de apresentação |
| III.7 | Desenvolvimento de Sistemas II | 41 testes unitários + 7 testes de integração |
| III.8 | Desenvolvimento do TCC | Processo completo: Kanban → código → GitHub |

---

## Estrutura do projeto

```
index.html              → "casca" da aplicação (cabeçalho, rodapé, Modo Etec)
iniciar.bat / .sh       → liga o localhost com um clique
manifest.webmanifest    → permite instalar como app (PWA)
css/style.css           → identidade visual e layout responsivo
js/data.js              → catálogo (30 produtos Nike, estoque por tamanho)
js/fotos.js             → links opcionais de fotos (gerado na página #/fotos)
img/produtos/           → fotos dos produtos (uma por produto, nome = id)
ferramentas/            → script que baixou e padronizou as fotos + origem de cada uma
js/core.js              → regras de negócio puras (carrinho, frete, validações)
js/art.js               → ilustrações SVG usadas quando falta a foto
js/store.js             → estado + LocalStorage
js/app.js               → roteador SPA e páginas da loja
js/curso.js             → conteúdo do plano de curso e textos do Modo Etec
js/lab.js               → página Laboratório (demos interativas)
js/tests.js             → testes automatizados (rodam no navegador e no Node)
server/                 → API REST em Node.js (MVC, sem dependências)
tests/                  → execução dos testes no terminal
database/               → script MySQL, script MongoDB e gerador
embarcados/             → código Arduino do medidor de pé
docs/                   → requisitos e roteiro da apresentação
```

## Identidade visual

| Cor | Hex | Uso |
|---|---|---|
| Preto | `#111111` | fundo do cabeçalho, textos, botões |
| Branco | `#FFFFFF` | fundo da loja |
| Verde-limão | `#C7FF3D` | destaques, chamadas e o símbolo |

Logotipo: **VYRO** em caixa-alta, tipografia grossa e inclinada + símbolo geométrico de duas setas (movimento e velocidade).

## Tecnologias

HTML5, CSS3, JavaScript puro (sem frameworks, para mostrar os fundamentos), SVG, Node.js (módulo `http`),
SQL (MySQL), MongoDB, C++ para Arduino. Nenhuma dependência externa para instalar.

---

Fonte do conteúdo curricular: *Plano de Curso nº 560 — Habilitação Profissional de Técnico em Desenvolvimento
de Sistemas*, Centro Paula Souza, Eixo Tecnológico Informação e Comunicação.
