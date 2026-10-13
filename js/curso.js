/*
 * VYRO Store — Dados do curso Técnico em Desenvolvimento de Sistemas
 * ---------------------------------------------------------------
 * Fonte: Plano de Curso nº 560 — Centro Paula Souza (Eixo Informação e Comunicação).
 * Carga horária = "Total em Horas" de cada componente curricular.
 */
(function (root) {
  'use strict';

  const modulos = [
    {
      id: 'I', titulo: 'Módulo I', certificacao: 'Auxiliar em Desenvolvimento de Sistemas', horas: 400,
      resumo: 'A base de tudo: lógica de programação, primeiras páginas web, banco de dados relacional e design.',
      componentes: [
        {
          codigo: 'I.1', nome: 'Inglês Instrumental', horas: 32,
          aprende: ['Leitura de documentação técnica em inglês', 'Vocabulário da área (request, deploy, bug...)', 'Termos técnicos e suas equivalências em português'],
          naVyro: { texto: 'Glossário inglês–português com os termos usados no código da loja.', rota: '#/laboratorio/glossario' }
        },
        {
          codigo: 'I.2', nome: 'Programação e Algoritmos', horas: 96,
          aprende: ['Lógica de programação e algoritmos', 'Variáveis, decisões e laços de repetição', 'Funções, vetores e matrizes', 'Depuração com breakpoints'],
          naVyro: { texto: 'Validação de CPF e cartão, cálculo de parcelas, cupons e o Bubble Sort animado.', rota: '#/laboratorio/algoritmos' }
        },
        {
          codigo: 'I.3', nome: 'Banco de Dados I', horas: 48,
          aprende: ['Modelo relacional e diagrama E-R', 'Normalização (1FN, 2FN, 3FN)', 'Criação de tabelas, chaves e índices (DDL)'],
          naVyro: { texto: 'Modelo E-R da loja: produto, estoque, cliente, pedido e itens.', rota: '#/laboratorio/banco' }
        },
        {
          codigo: 'I.4', nome: 'Ética e Cidadania Organizacional', horas: 48,
          aprende: ['Ética profissional em TI', 'Código de Defesa do Consumidor', 'LGPD — Lei Geral de Proteção de Dados', 'Direitos autorais e acessibilidade'],
          naVyro: { texto: 'Aviso de cookies (LGPD), direito de arrependimento de 7 dias (CDC) e aviso de que a loja é fictícia.', rota: '#/laboratorio/seguranca' }
        },
        {
          codigo: 'I.5', nome: 'Design Digital', horas: 32,
          aprende: ['Imagens vetoriais e bitmap', 'Cores RGB, CMYK e hexadecimal', 'Tipografia, Gestalt e logotipos', 'Prototipação de interfaces'],
          naVyro: { texto: 'Identidade visual (#111111, #FFFFFF, #C7FF3D), logotipo, fotos dos produtos e ilustrações SVG de reserva.', rota: '#/' }
        },
        {
          codigo: 'I.6', nome: 'Programação Web I', horas: 80,
          aprende: ['HTML5 semântico e formulários', 'CSS3: Flexbox, Grid, animações e mobile-first', 'JavaScript: DOM, eventos, APIs, JSON e LocalStorage', 'Publicação de sites com GitHub Pages'],
          naVyro: { texto: 'A loja inteira: vitrines em Grid, carrinho salvo no navegador e frete via API de CEP.', rota: '#/produtos' }
        },
        {
          codigo: 'I.7', nome: 'Fundamentos da Informática', horas: 32,
          aprende: ['Hardware, software e sistemas operacionais', 'Representação binária', 'Linha de comando no Windows e no Linux', 'Redes, nuvem e Internet das Coisas'],
          naVyro: { texto: 'Comandos de terminal para rodar o projeto (git, npm, node) descritos no README.', rota: '#/laboratorio/glossario' }
        },
        {
          codigo: 'I.8', nome: 'Operação de Software Aplicativo', horas: 32,
          aprende: ['Editores de texto, planilhas e apresentações', 'Ferramentas colaborativas na nuvem', 'Fórmulas, gráficos e filtros em planilhas'],
          naVyro: { texto: 'Botão "Baixar orçamento" que exporta o carrinho para planilha (CSV).', rota: '#/carrinho' }
        },
      ],
    },
    {
      id: 'II', titulo: 'Módulo II', certificacao: 'Programador de Computadores', horas: 400,
      resumo: 'Programação orientada a objetos, SQL de verdade, back-end, apps mobile e sistemas embarcados.',
      componentes: [
        {
          codigo: 'II.1', nome: 'Análise e Projeto de Sistemas', horas: 32,
          aprende: ['Levantamento de requisitos', 'UML e análise orientada a objetos', 'Métodos ágeis: Scrum e Kanban', 'Design Sprint'],
          naVyro: { texto: 'Quadro Kanban com as histórias de usuário usadas para construir a VYRO.', rota: '#/laboratorio/agil' }
        },
        {
          codigo: 'II.2', nome: 'Desenvolvimento de Sistemas', horas: 96,
          aprende: ['Programação orientada a objetos', 'Encapsulamento, herança e polimorfismo', 'Padrões MVC e DAO', 'CRUD e prevenção de SQL Injection'],
          naVyro: { texto: 'A classe Carrinho, com atributos privados e métodos (adicionar, remover, resumo).', rota: '#/carrinho' }
        },
        {
          codigo: 'II.3', nome: 'Banco de Dados II', horas: 48,
          aprende: ['SQL: INSERT, UPDATE, DELETE e SELECT', 'JOINs, agrupamentos e funções agregadas', 'Transações (COMMIT e ROLLBACK)'],
          naVyro: { texto: 'Console SQL com consultas sobre o catálogo e os INSERTs gerados ao finalizar um pedido.', rota: '#/laboratorio/banco' }
        },
        {
          codigo: 'II.4', nome: 'Sistemas Embarcados', horas: 48,
          aprende: ['Microcontroladores (Arduino) e IoT', 'Protoboard, LEDs, botões e sensores', 'Entradas/saídas digitais e analógicas'],
          naVyro: { texto: 'Medidor de pé com sensor ultrassônico que sugere a numeração do tênis.', rota: '#/laboratorio/embarcados' }
        },
        {
          codigo: 'II.5', nome: 'Programação de Aplicativos Mobile I', horas: 64,
          aprende: ['Apps nativos e multiplataforma (React Native, Flutter)', 'Layouts, componentes e navegação', 'Armazenamento offline'],
          naVyro: { texto: 'Layout mobile-first: a loja se adapta a qualquer celular.', rota: '#/laboratorio/mobile' }
        },
        {
          codigo: 'II.6', nome: 'Programação Web II', horas: 80,
          aprende: ['Back-end MVC no servidor', 'Criação de APIs REST (GET, POST, PUT, DELETE)', 'ORM, autenticação e códigos de status HTTP'],
          naVyro: { texto: 'API REST em Node.js (pasta /server) com rotas de produtos e pedidos.', rota: '#/laboratorio/http' }
        },
        {
          codigo: 'II.7', nome: 'Planejamento do TCC', horas: 32,
          aprende: ['Escolha do tema: pertinência, relevância e viabilidade', 'Problema, hipóteses, objetivos e justificativa', 'Técnicas de pesquisa e cronograma'],
          naVyro: { texto: 'A VYRO poderia ser um TCC: veja a proposta na seção "Do plano ao TCC".', rota: '#/curso' }
        },
      ],
    },
    {
      id: 'III', titulo: 'Módulo III', certificacao: 'Técnico em Desenvolvimento de Sistemas', horas: 400,
      resumo: 'Segurança, NoSQL, protocolos de Internet, apps avançados, SPA, testes e o desenvolvimento do TCC.',
      componentes: [
        {
          codigo: 'III.1', nome: 'Segurança de Sistemas de Informação', horas: 32,
          aprende: ['OWASP Top 10 e segurança web', 'Criptografia, hash e certificados', 'HTTPS, CORS e Content Security Policy', 'Privacidade e LGPD'],
          naVyro: { texto: 'Proteção contra XSS, medidor de força de senha e hash SHA-256.', rota: '#/laboratorio/seguranca' }
        },
        {
          codigo: 'III.2', nome: 'Banco de Dados III', horas: 48,
          aprende: ['Bancos NoSQL: documento, chave-valor, coluna e grafo', 'MongoDB: coleções, documentos e agregação', 'Conceitos de Big Data e Ciência de Dados'],
          naVyro: { texto: 'O mesmo produto modelado como documento MongoDB.', rota: '#/laboratorio/banco' }
        },
        {
          codigo: 'III.3', nome: 'Internet e Protocolos', horas: 48,
          aprende: ['Modelo TCP/IP, DNS, portas e sockets', 'Protocolo HTTP: métodos, cabeçalhos e status', 'Ferramentas de rede e DevTools'],
          naVyro: { texto: 'Inspetor HTTP mostrando a requisição real feita para a API de CEP.', rota: '#/laboratorio/http' }
        },
        {
          codigo: 'III.4', nome: 'Programação de Aplicativos Mobile II', horas: 80,
          aprende: ['Consumo de APIs REST no app', 'Câmera, sensores e localização', 'Integração com embarcados via Bluetooth', 'Publicação nas lojas'],
          naVyro: { texto: 'Prévia da loja em um celular e manifesto para instalar como app (PWA).', rota: '#/laboratorio/mobile' }
        },
        {
          codigo: 'III.5', nome: 'Programação Web III', horas: 80,
          aprende: ['Aplicações de página única (SPA)', 'Componentes, estados e rotas', 'Autenticação e consumo de APIs REST', 'Testes automatizados'],
          naVyro: { texto: 'A VYRO é uma SPA: troca de página sem recarregar, com roteamento próprio.', rota: '#/' }
        },
        {
          codigo: 'III.6', nome: 'Linguagem, Trabalho e Tecnologia', horas: 32,
          aprende: ['Redação técnica e comercial', 'Relatórios, currículos e documentação', 'Apresentação oral de projetos'],
          naVyro: { texto: 'README, documento de requisitos e o roteiro desta apresentação (pasta /docs).', rota: '#/curso' }
        },
        {
          codigo: 'III.7', nome: 'Desenvolvimento de Sistemas II', horas: 32,
          aprende: ['Boas práticas, refatoração e programação em par', 'Testes unitários, de integração e de usabilidade', 'Qualidade de software (CMMI, MPS.br) e UX'],
          naVyro: { texto: '41 testes automatizados que rodam no navegador e no terminal.', rota: '#/laboratorio/testes' }
        },
        {
          codigo: 'III.8', nome: 'Desenvolvimento do TCC', horas: 48,
          aprende: ['Execução e gerenciamento do projeto', 'Coleta e análise de dados', 'Relatórios, gráficos e apresentação final'],
          naVyro: { texto: 'Todo o processo da VYRO: do Kanban ao repositório no GitHub.', rota: '#/laboratorio/agil' }
        },
      ],
    },
  ];

  // Índice rápido: "I.6" -> componente
  const componentes = {};
  modulos.forEach(function (m) {
    m.componentes.forEach(function (c) { c.modulo = m.id; componentes[c.codigo] = c; });
  });

  /*
   * Tópicos do "Modo Etec": cada elemento da página com data-etec="id"
   * ganha uma etiqueta clicável que abre a explicação abaixo.
   */
  const topicos = {
    'html-semantico': {
      comps: ['I.6'], titulo: 'HTML5 semântico',
      texto: 'O site é dividido com tags que têm significado: <header>, <nav>, <main>, <section>, <article> e <footer>. Isso ajuda leitores de tela (acessibilidade) e o Google a entender a página.',
      codigo: '<header class="site-header">\n  <nav aria-label="Principal">...</nav>\n</header>\n<main id="app"></main>\n<footer>...</footer>'
    },
    'identidade': {
      comps: ['I.5'], titulo: 'Identidade visual e logotipo',
      texto: 'Paleta de 3 cores em hexadecimal (preto #111111, branco #FFFFFF e verde-limão #C7FF3D), tipografia grossa e inclinada para passar velocidade, e um símbolo geométrico (duas setas) desenhado em SVG — princípios de Gestalt e sintaxe visual.',
      codigo: ':root {\n  --preto: #111111;\n  --branco: #FFFFFF;\n  --lima:  #C7FF3D;\n}'
    },
    'spa': {
      comps: ['III.5'], titulo: 'SPA — aplicação de página única',
      texto: 'Repare que, ao trocar de página, o navegador não recarrega. Um roteador em JavaScript lê o endereço depois do # e desenha só o conteúdo novo. É o mesmo conceito usado por React, Angular e Vue.',
      codigo: "window.addEventListener('hashchange', navegar);\n\nfunction navegar() {\n  const rota = location.hash.slice(1) || '/';\n  const view = encontrarRota(rota);\n  app.innerHTML = view.html;\n}"
    },
    'banner': {
      comps: ['I.6', 'I.5'], titulo: 'Carrossel de banners',
      texto: 'Os banners trocam sozinhos com setInterval (JavaScript) e a transição é feita com CSS (transform + transition). As setas e bolinhas são botões acessíveis pelo teclado.',
      codigo: "this.timer = setInterval(() => this.ir(this.atual + 1), 6000);\n\n.slides { transition: transform .6s ease; }"
    },
    'grid': {
      comps: ['I.6'], titulo: 'CSS Grid responsivo',
      texto: 'A vitrine usa CSS Grid com auto-fill: o próprio navegador decide quantos produtos cabem por linha. No celular ficam 2, no notebook 4 — sem nenhuma linha de JavaScript.',
      codigo: '.grade-produtos {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fill, minmax(220px, 1fr));\n  gap: 20px;\n}'
    },
    'svg-produto': {
      comps: ['I.5', 'I.6'], titulo: 'Fotos (bitmap) com plano B em vetor (SVG)',
      texto: 'As fotos dos produtos são imagens bitmap (JPG, PNG ou WebP): cada pixel guarda uma cor. Se uma foto não carregar, o JavaScript troca a imagem por um desenho em SVG, que é vetorial e não perde qualidade ao ampliar. Bitmap x vetor é conteúdo de Design Digital; o evento de erro da imagem é Programação Web.',
      codigo: "<img src=\"img/produtos/air-max-95-og-neon.jpg\">\n\n// se a foto falhar, entra o plano B:\ndocument.addEventListener('error', (e) => {\n  const img = e.target;\n  img.outerHTML = VyroArt.produto(produto); // SVG\n}, true);"
    },
    'banco-produto': {
      comps: ['I.3', 'II.3', 'III.2'], titulo: 'De onde vêm os produtos?',
      texto: 'Cada produto é um registro com id, nome, preço e estoque por tamanho. No banco relacional isso vira as tabelas produto e estoque (relação 1:N). No MongoDB, o estoque fica embutido no documento.',
      codigo: "SELECT p.nome, e.tamanho, e.quantidade\n  FROM produto p\n  JOIN estoque e ON e.produto_id = p.id\n WHERE p.sku = 'VY-0001';"
    },
    'busca': {
      comps: ['I.2', 'III.1'], titulo: 'Busca, filtros e ordenação',
      texto: 'A busca remove acentos (tênis = tenis), divide em palavras e filtra o catálogo. O termo digitado passa por escapeHTML antes de aparecer na tela, impedindo ataques XSS.',
      codigo: "const termo = normalizar(busca); // 'TÊNIS' -> 'tenis'\nlista.filter(p => alvo(p).includes(termo));\n\ntitulo.innerHTML = 'Resultados para ' + escapeHTML(busca);"
    },
    'countdown': {
      comps: ['I.2', 'I.6'], titulo: 'Contagem regressiva',
      texto: 'O cronômetro das ofertas usa o objeto Date para calcular quanto falta até a meia-noite e atualiza a tela a cada segundo com setInterval.',
      codigo: "const fim = new Date();\nfim.setHours(23, 59, 59, 999);\nconst resta = fim - Date.now(); // em ms\nconst h = Math.floor(resta / 3600000);"
    },
    'tamanhos': {
      comps: ['I.6', 'II.3'], titulo: 'Seleção de tamanho com estoque',
      texto: 'Cada botão de tamanho consulta o estoque. Tamanhos com quantidade 0 aparecem riscados e desabilitados. No banco, isso é a tabela estoque (produto_id, tamanho, quantidade).',
      codigo: "produto.tamanhos.map(t => `\n  <button ${produto.estoque[t] === 0 ? 'disabled' : ''}>\n    ${t}\n  </button>`)"
    },
    'frete': {
      comps: ['I.6', 'III.3'], titulo: 'Cálculo de frete com API de CEP',
      texto: 'O CEP é enviado para a API pública ViaCEP com fetch + async/await. A resposta vem em JSON com cidade e UF. Se não houver internet, o site usa um "plano B": descobre a região pelos 2 primeiros dígitos do CEP.',
      codigo: "const resp = await fetch(\n  `https://viacep.com.br/ws/${cep}/json/`\n);\nconst dados = await resp.json();\n// { localidade: 'Sorocaba', uf: 'SP', ... }"
    },
    'carrinho': {
      comps: ['II.2', 'I.6'], titulo: 'Carrinho orientado a objetos',
      texto: 'O carrinho é uma classe com atributo privado (#itens) — ninguém de fora consegue alterar o preço. Ele é salvo no LocalStorage do navegador, então continua lá mesmo se você fechar a aba.',
      codigo: "class Carrinho {\n  #itens = []; // encapsulamento\n\n  adicionar(produto, tamanho, qtd) { ... }\n  get subtotal() { ... }\n}\n\nlocalStorage.setItem('vyro:carrinho',\n  JSON.stringify(carrinho));"
    },
    'cupom': {
      comps: ['I.2'], titulo: 'Cupom de desconto',
      texto: 'Estrutura de decisão: o código digitado é procurado numa tabela de cupons, que pode ser percentual ou valor fixo, com ou sem compra mínima. Teste o cupom VISITAETEC!',
      codigo: "if (!cupom) return 'Cupom inválido';\nif (subtotal < cupom.minimo) return 'Valor mínimo...';\ndesconto = cupom.tipo === 'percentual'\n  ? subtotal * cupom.valor / 100\n  : cupom.valor;"
    },
    'csv': {
      comps: ['I.8'], titulo: 'Exportar para planilha',
      texto: 'O carrinho pode ser baixado como arquivo CSV, que abre direto no Excel ou no Planilhas Google para montar um orçamento — integração entre sistemas e software aplicativo.',
      codigo: "const csv = carrinhoParaCSV(itens);\nconst blob = new Blob(['\\ufeff' + csv], { type: 'text/csv' });\nlink.href = URL.createObjectURL(blob);"
    },
    'checkout': {
      comps: ['I.6', 'I.2', 'III.1'], titulo: 'Formulário com validação',
      texto: 'Cada campo é validado antes do envio: o CPF tem os dígitos verificadores calculados, o cartão passa pelo algoritmo de Luhn, o e-mail por expressão regular e o CEP preenche o endereço sozinho.',
      codigo: "if (!validarCPF(cpf)) erro('CPF inválido');\nif (!validarCartao(numero)) erro('Cartão inválido');\n\n// Luhn: dobra um dígito sim, um não,\n// soma tudo e verifica se é múltiplo de 10"
    },
    'pedido': {
      comps: ['II.3', 'II.6'], titulo: 'O que acontece no servidor',
      texto: 'Num sistema real, o pedido é enviado para uma API REST (POST /api/pedidos), que grava tudo no banco dentro de uma transação: se algo falhar, nada é salvo (ROLLBACK).',
      codigo: "POST /api/pedidos  HTTP/1.1\nContent-Type: application/json\n\nBEGIN;\nINSERT INTO pedido (...) VALUES (...);\nINSERT INTO item_pedido (...) VALUES (...);\nUPDATE estoque SET quantidade = quantidade - 1 ...;\nCOMMIT;"
    },
    'lgpd': {
      comps: ['I.4', 'III.1'], titulo: 'LGPD e cookies',
      texto: 'A Lei Geral de Proteção de Dados exige transparência sobre os dados guardados. A VYRO pede consentimento e mostra, no Laboratório, tudo o que salvou no seu navegador — com botão para apagar.',
      codigo: "if (!consentimento) mostrarAvisoCookies();\n\n// Direito de exclusão (LGPD, art. 18)\nlocalStorage.removeItem('vyro:carrinho');"
    },
    'cdc': {
      comps: ['I.4'], titulo: 'Código de Defesa do Consumidor',
      texto: 'Compras on-line têm direito de arrependimento de 7 dias (CDC, art. 49). Também deixamos claro que esta é uma loja fictícia e que não é um site oficial da Nike — ética e transparência.',
      codigo: '<p>Troca ou devolução em até 7 dias\n   (CDC, art. 49).</p>'
    },
    'responsivo': {
      comps: ['I.6', 'II.5', 'III.4'], titulo: 'Mobile-first',
      texto: 'O CSS foi escrito pensando primeiro no celular e depois ampliado com media queries. Abra no seu celular: o menu vira um botão e a vitrine fica em 2 colunas.',
      codigo: '/* celular primeiro */\n.menu { display: none; }\n\n@media (min-width: 960px) {\n  .menu { display: flex; }\n}'
    },
    'newsletter': {
      comps: ['I.6', 'I.2'], titulo: 'Formulário de newsletter',
      texto: 'Evento submit + preventDefault para não recarregar a página, validação do e-mail com expressão regular e mensagem de retorno para o usuário.',
      codigo: "form.addEventListener('submit', (e) => {\n  e.preventDefault();\n  if (!validarEmail(email.value)) ...\n});"
    },
    'favoritos': {
      comps: ['I.6'], titulo: 'Favoritos no navegador',
      texto: 'O coração salva o produto numa lista guardada no LocalStorage. É um "banco de dados" chave-valor dentro do próprio navegador.',
      codigo: "favoritos.has(id) ? favoritos.delete(id) : favoritos.add(id);\nlocalStorage.setItem('vyro:favoritos',\n  JSON.stringify([...favoritos]));"
    },
  };

  root.VYRO_CURSO = {
    nome: 'Técnico em Desenvolvimento de Sistemas',
    escola: 'Etec Fernando Prestes',
    cidade: 'Sorocaba/SP',
    eixo: 'Informação e Comunicação',
    horas: 1200,
    planoNumero: 560,
    modulos: modulos,
    componentes: componentes,
    topicos: topicos,
    perfil: 'O Técnico em Desenvolvimento de Sistemas desenvolve sistemas computacionais utilizando ambientes de desenvolvimento e linguagens de programação. Auxilia no levantamento de requisitos, realiza testes, faz manutenção de programas e modela, implementa e mantém bancos de dados.',
    mercado: 'Empresas e departamentos de desenvolvimento de sistemas em organizações públicas e privadas — e também como profissional autônomo.',
  };
})(typeof self !== 'undefined' ? self : this);
