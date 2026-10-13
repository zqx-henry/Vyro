# Roteiro de apresentação — Visita Etec

**Projeto:** VYRO Store — *Seu próximo Nike está aqui.*
**Curso:** Técnico em Desenvolvimento de Sistemas — Etec Fernando Prestes
**Duração sugerida:** 5 a 8 minutos por grupo de visitantes

---

## Antes de começar (checklist)

- [ ] Abrir o `index.html` no navegador (Chrome ou Edge) e apertar **F11** para tela cheia.
- [ ] (Opcional) Conferir em **Fotos dos produtos** (rodapé) se aparece "30 de 30 produtos com foto".
- [ ] Zerar a demonstração: **Laboratório › Segurança › "Apagar todos os meus dados"** (limpa carrinho, favoritos e Modo Etec).
- [ ] Testar a internet calculando um frete com o CEP `01001-000`. Sem internet, o site continua funcionando — o frete é estimado pela região do CEP.
- [ ] Deixar à mão os dados de teste:
  - CPF: `529.982.247-25`
  - Cartão: `4111 1111 1111 1111` · validade `12/29` · CVV `123`
  - Cupom: `VISITAETEC` (15% OFF)
- [ ] (Opcional) Se o computador tiver Node.js: rodar `npm start` e abrir `http://localhost:3000` para a API funcionar no Laboratório.

---

## 1. Abertura (30 segundos)

> "Oi, tudo bem? Este é um site de loja de tênis que **parece real**, mas foi feito como exemplo do que a gente
> aprende no curso de Desenvolvimento de Sistemas. Tudo o que vocês vão ver aqui — o visual, o carrinho, o cálculo de
> frete, o banco de dados — é conteúdo das matérias do curso."

## 2. Navegando como cliente (2 minutos)

1. **Página inicial:** mostre o carrossel de banners, as categorias (Air Max, Shox, Air Force 1, Dunk...) e os lançamentos.
   > "Se uma foto não carregar, o site desenha o tênis sozinho com código (SVG). Assim a loja nunca fica com imagem quebrada."
2. Clique no **Air Max Plus TN "Deadpool"**.
   - Clique em **Adicionar ao carrinho** sem escolher o tamanho → aparece o aviso. *"O sistema valida antes de deixar continuar."*
   - Escolha um tamanho (os riscados estão esgotados) e calcule o frete com o CEP do visitante.
   > "O site perguntou para um servidor dos Correios/ViaCEP qual é a cidade deste CEP, pela internet, e calculou o frete."
3. **Adicione ao carrinho** → abra o carrinho → aplique o cupom **VISITAETEC**.
   - Clique em **Baixar orçamento (.csv)** → abre no Excel.
4. **Finalizar compra** com os dados de teste. Tente primeiro um CPF errado (ex.: `111.111.111-11`) para mostrar a validação.
5. Na tela **Pedido confirmado**, role até **Bastidores**:
   > "Aqui está o que o servidor faria: o pedido vai em formato JSON para a API e é gravado no banco de dados com comandos SQL."

## 3. Ligando o Modo Etec (2 minutos)

1. Clique no botão **Modo Etec `</>`** (canto inferior esquerdo).
2. Aparecem etiquetas verdes com códigos como **I.6**, **II.3**, **III.5**. Clique em algumas:
   - No **cabeçalho** → HTML semântico e SPA (o site troca de página sem recarregar).
   - Na **vitrine** → CSS Grid (o navegador decide quantos produtos cabem por linha).
   - No **frete** → API e JSON.
   > "Cada etiqueta mostra **em qual matéria e em qual módulo** a gente aprende aquilo, e um pedacinho do código de verdade."

## 4. Laboratório (2 minutos — escolha 2 ou 3 abas)

| Aba | O que mostrar | Frase de efeito |
|---|---|---|
| **Algoritmos** | Clique em *Ordenar* e veja as barras se organizando | "É assim que o computador ordena do menor para o maior preço." |
| **Banco de Dados** | Clique nas consultas SQL; mostre "O SEU carrinho agora" | "Isso é SQL, a linguagem para conversar com bancos de dados." |
| **Embarcados** | Arraste o controle do pé e veja o LCD e o LED | "Com Arduino dá para fazer um medidor de pé para a loja física." |
| **Segurança** | Digite uma senha e veja a força e o hash | "O site nunca guarda sua senha, só essa 'impressão digital'." |
| **Testes** | Clique em *Rodar testes* | "Antes de publicar, 41 testes conferem se tudo continua certo." |
| **Scrum & Kanban** | Arraste um cartão | "É assim que equipes de verdade organizam o trabalho." |
| **Mobile** | Navegue no "celular" | "O mesmo site se adapta ao celular." |

## 5. Página do curso (1 minuto)

Abra **Visita Etec** no menu:
- **1.200 horas, 3 módulos e 3 certificações** — cada módulo concluído já dá uma qualificação:
  - Módulo I → Auxiliar em Desenvolvimento de Sistemas
  - Módulos I + II → Programador de Computadores
  - Módulos I + II + III → **Técnico em Desenvolvimento de Sistemas**
- Clique nas abas dos módulos e em **"Ver na prática →"** de qualquer matéria.

## 6. Encerramento

> "Tudo isso foi feito só com o que se aprende no curso. Se vocês curtem tecnologia, games, apps ou sites,
> esse curso é um ótimo começo. Alguma pergunta?"

---

## Perguntas frequentes dos visitantes

**Preciso saber programar para entrar no curso?**
Não. O Módulo I começa do zero, com lógica de programação e algoritmos.

**Que linguagens a gente aprende?**
HTML, CSS e JavaScript para web, SQL para banco de dados, linguagens orientadas a objetos para sistemas,
programação de microcontroladores (Arduino) e desenvolvimento de apps para celular.

**Dá para trabalhar depois do curso?**
Sim. O plano de curso cita empresas e departamentos de desenvolvimento de sistemas em organizações públicas e
privadas, além de atuar como profissional autônomo.

**Esse site vende tênis de verdade?**
Não! É uma loja fictícia, feita só para demonstração. Não é um site da Nike e nenhuma compra é cobrada.

**Quanto tempo levou para fazer?**
Responda com a experiência do grupo. Dica: mostre o quadro Kanban no Laboratório para explicar como o trabalho foi dividido.

---

## Se algo der errado

| Problema | Solução |
|---|---|
| Frete mostra "sem internet: estimativa" | Normal sem rede — o site usa o plano B. Continue a demonstração. |
| "CEP não encontrado" | O CEP não existe na base. Use `01001-000`. |
| Carrinho com itens de outra pessoa | Laboratório › Segurança › Apagar todos os meus dados. |
| Botão da API no Laboratório dá erro | Só funciona com `npm start`. Pule essa parte ou mostre o código. |
| Fontes diferentes / sem ícones de fonte | Sem internet o site usa as fontes do sistema. Tudo continua funcionando. |
