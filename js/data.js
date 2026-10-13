/*
 * VYRO Store — Catálogo de produtos
 * ---------------------------------------------------------------
 * Os dados ficam em um arquivo .js (e não em um .json buscado com fetch)
 * para que o site funcione até abrindo o index.html direto do computador,
 * sem servidor. A mesma estrutura é usada pela API em /server e pelo
 * script SQL em /database/vyro.sql.
 *
 * Fotos: cada produto procura a foto em img/produtos/<id>.jpg (ou .png/.webp).
 * Se não houver foto, o site desenha uma ilustração SVG com as cores de "arte".
 * Veja a página #/fotos para buscar e salvar as fotos.
 *
 * Projeto educacional para apresentação escolar: preços e estoques são ilustrativos.
 */
(function (root, factory) {
  const dados = factory();
  if (typeof module === 'object' && module.exports) module.exports = dados;
  else root.VYRO_DATA = dados;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TAMANHOS_TENIS = [34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44];
  const TAMANHOS_ROUPA = ['P', 'M', 'G', 'GG'];

  // Gera um estoque "aleatório", mas sempre igual (pseudoaleatório com semente).
  // Assim os testes automatizados e o banco de dados sempre batem.
  function gerarEstoque(tamanhos, semente) {
    let s = semente;
    const estoque = {};
    tamanhos.forEach(function (t) {
      s = (s * 9301 + 49297) % 233280;
      const n = Math.floor((s / 233280) * 10);
      estoque[t] = n < 2 ? 0 : n - 1; // ~20% dos tamanhos esgotados
    });
    return estoque;
  }

  const categorias = [
    { id: 'tenis', nome: 'Tênis' },
    { id: 'roupas', nome: 'Roupas' },
    { id: 'acessorios', nome: 'Acessórios' },
  ];

  const linhas = [
    { id: 'air-max', nome: 'Air Max', descricao: 'Amortecimento visível desde 1987' },
    { id: 'shox', nome: 'Shox', descricao: 'As colunas que viraram ícone' },
    { id: 'air-force-1', nome: 'Air Force 1', descricao: 'O clássico das quadras às ruas' },
    { id: 'dunk', nome: 'Dunk', descricao: 'Do basquete ao skate' },
    { id: 'nike-tech', nome: 'Nike Tech', descricao: 'Tech Fleece: leve, quente e estruturado' },
    { id: 'nocta', nome: 'NOCTA', descricao: 'A linha de Drake com a Nike' },
    { id: 'nike-club', nome: 'Nike Club', descricao: 'Os básicos da Nike Sportswear' },
    { id: 'dri-fit', nome: 'Dri-FIT', descricao: 'Tecido que afasta o suor' },
    { id: 'acessorios', nome: 'Acessórios', descricao: 'Bonés, bolsas e meias' },
  ];

  /*
   * codigo: código de estilo da Nike (style code), quando confirmado.
 * fotoCheia: foto de catálogo com modelo; ocupa o card inteiro (sem recorte do fundo).
   * busca:  termo usado no botão "Buscar foto" da página #/fotos.
   * arte:   cores da ilustração SVG usada quando a foto não estiver disponível.
   */
  const p = [
    // ---------------- AIR MAX PLUS (TN) ----------------
    {
      id: 'air-max-plus-deadpool', nome: 'Nike Air Max Plus TN', cor: '"Deadpool" Preto/Vermelho', codigo: 'DC1936-001',
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1299.99, precoAntigo: null,
      tags: ['mais-vendido', 'destaque'], avaliacao: 4.9, avaliacoes: 1204,
      arte: { gradiente: ['#E10600', '#8E0000', '#1a1a1a'], ondas: '#111111', entressola: '#1a1a1a', solado: '#111', bolhas: '#E10600', cadarco: '#111', lingueta: '#E10600' },
      descricao: 'O TN que ganhou o apelido de "Deadpool" pelo vermelho intenso com detalhes em preto. As linhas onduladas do cabedal e as unidades Tuned Air fazem dele um dos modelos mais desejados das ruas.'
    },
    {
      id: 'air-max-plus-patta-barcelona', nome: 'Nike Air Max Plus TN x Patta', cor: '"FC Barcelona — Culers del Món"', codigo: 'FN8260-001',
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1899.99, precoAntigo: null,
      tags: ['lancamento', 'destaque'], avaliacao: 4.9, avaliacoes: 318,
      arte: { gradiente: ['#A50044', '#5B1B6B', '#004D98'], ondas: '#EDBB00', entressola: '#111111', solado: '#111', bolhas: '#004D98', cadarco: '#111', lingueta: '#A50044' },
      descricao: 'Collab da Patta com o FC Barcelona: degradê azul-grená nas cores do clube, escudo no cadarço e a inscrição "Culers del Món" na palmilha.'
    },
    {
      id: 'air-max-plus-sunset', nome: 'Nike Air Max Plus TN', cor: '"Sunset"', codigo: null,
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1299.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 988,
      arte: { gradiente: ['#FFC21A', '#FF5A1F', '#6A1B9A'], ondas: '#111111', entressola: '#ffffff', solado: '#111', bolhas: '#FF5A1F', cadarco: '#111', lingueta: '#111' },
      descricao: 'A colorway original de 1998: degradê do amarelo ao roxo, como o céu no fim da tarde.'
    },
    {
      id: 'air-max-plus-hyper-blue', nome: 'Nike Air Max Plus TN', cor: '"Hyper Blue"', codigo: null,
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1039.99, precoAntigo: 1299.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 433,
      arte: { gradiente: ['#5EC8FF', '#1565C0', '#0A2A66'], ondas: '#ffffff', entressola: '#ffffff', solado: '#0A2A66', bolhas: '#5EC8FF', cadarco: '#fff', lingueta: '#0A2A66' },
      descricao: 'Degradê azul com ondas que se destacam em qualquer look. Unidades Tuned Air no calcanhar e no antepé.'
    },
    {
      id: 'air-max-plus-triple-black', nome: 'Nike Air Max Plus TN', cor: '"Triple Black"', codigo: '604133-050',
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1199.99, precoAntigo: null,
      tags: [], avaliacao: 4.8, avaliacoes: 702,
      arte: { gradiente: ['#2a2a2a', '#0d0d0d'], ondas: '#3a3a3a', entressola: '#1a1a1a', solado: '#111', bolhas: '#555', cadarco: '#111', lingueta: '#222' },
      descricao: 'Todo preto, do cadarço às bolhas de Air. O TN mais versátil para usar todos os dias.'
    },
    // ---------------- AIR MAX 95 ----------------
    {
      id: 'air-max-95-og-neon', nome: 'Nike Air Max 95 OG', cor: '"Neon"', codigo: 'CT1689-001',
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 1199.99, precoAntigo: null,
      tags: ['mais-vendido', 'destaque'], avaliacao: 4.9, avaliacoes: 954,
      arte: { camadas: ['#2b2b2b', '#4d4d4d', '#8c8c8c', '#d6d6d6'], destaque: '#C7FF3D', entressola: '#f2f2f2', solado: '#2b2b2b', cadarco: '#2b2b2b' },
      descricao: 'A colorway original de 1995, inspirada na anatomia humana: camadas que lembram músculos, ilhoses que lembram costelas e o verde neon que virou lenda.'
    },
    {
      id: 'air-max-95-triple-white', nome: 'Nike Air Max 95 Essential', cor: '"Triple White"', codigo: 'CT1268-100',
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 1099.99, precoAntigo: null,
      tags: [], avaliacao: 4.7, avaliacoes: 377,
      arte: { camadas: ['#e6e6e6', '#eeeeee', '#f5f5f5', '#ffffff'], destaque: '#d9d9d9', entressola: '#ffffff', solado: '#d0d0d0', cadarco: '#ffffff' },
      descricao: 'Branco com detalhes em Grey Fog. As camadas onduladas de couro ganham destaque no 95 todo branco.'
    },
    {
      id: 'air-max-95-corteiz-honey-black', nome: 'Nike Air Max 95 SP x Corteiz', cor: '"Honey Black"', codigo: 'FB2709-003',
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 2299.99, precoAntigo: null,
      tags: ['lancamento', 'destaque'], avaliacao: 5.0, avaliacoes: 211,
      arte: { camadas: ['#0d0d0d', '#1a1a1a', '#262626', '#303030'], destaque: '#F2B705', entressola: '#1a1a1a', solado: '#0d0d0d', cadarco: '#111' },
      descricao: 'Collab da Corteiz em Black/Tour Yellow: cabedal todo preto com detalhes em amarelo-mel. Um dos 95 mais disputados dos últimos anos.'
    },
    {
      id: 'air-max-95-triple-black', nome: 'Nike Air Max 95 Essential', cor: '"Triple Black"', codigo: null,
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 959.99, precoAntigo: 1199.99,
      tags: ['oferta'], avaliacao: 4.8, avaliacoes: 521,
      arte: { camadas: ['#0d0d0d', '#1a1a1a', '#262626', '#333333'], destaque: '#3d3d3d', entressola: '#1a1a1a', solado: '#0d0d0d', cadarco: '#111' },
      descricao: 'Todo preto, do cadarço ao solado. O 95 para quem não quer se preocupar com sujeira.'
    },
    {
      id: 'air-max-90-infrared', nome: 'Nike Air Max 90', cor: '"Infrared"', codigo: 'CT1685-100',
      categoria: 'tenis', linha: 'air-max', modelo: 'am90', preco: 899.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 640,
      arte: { cabedal: '#f4f4f4', painel: '#9e9e9e', destaque: '#FF3B30', entressola: '#ffffff', solado: '#3a3a3a', cadarco: '#fff' },
      descricao: 'A janela de Air no calcanhar, os painéis cinza e os detalhes em vermelho Infrared: o clássico de 1990. Na Nike, esta versão também aparece com o nome Air Max III.'
    },
    {
      id: 'air-max-97-silver-bullet', nome: 'Nike Air Max 97', cor: '"Silver Bullet"', codigo: null,
      categoria: 'tenis', linha: 'air-max', modelo: 'am97', preco: 1199.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.7, avaliacoes: 198,
      arte: { cabedal: '#cfd3d6', linhas: '#8a9096', destaque: '#E53935', entressola: '#e9ecee', solado: '#9aa0a6', cadarco: '#cfd3d6' },
      descricao: 'Inspirado nos trens-bala japoneses: linhas que parecem ondas na água e Air visível de ponta a ponta.'
    },
    // ---------------- SHOX ----------------
    {
      id: 'shox-tl-black', nome: 'Nike Shox TL', cor: '"Black/Metallic Hematite"', codigo: 'AR3566-002',
      categoria: 'tenis', linha: 'shox', modelo: 'shox-tl', preco: 1399.99, precoAntigo: null,
      tags: ['lancamento', 'destaque'], avaliacao: 4.9, avaliacoes: 305,
      arte: { cabedal: '#161616', painel: '#2c2c2c', colunas: ['#e0e0e0', '#7d7d7d'], placa: '#2c2c2c', solado: '#111', cadarco: '#111', destaque: '#9e9e9e' },
      descricao: 'Colunas Shox de ponta a ponta para um passo com efeito mola. O retorno do ícone dos anos 2000.'
    },
    {
      id: 'shox-tl-white-silver', nome: 'Nike Shox TL', cor: '"White/Metallic Silver"', codigo: 'AR3566-100',
      categoria: 'tenis', linha: 'shox', modelo: 'shox-tl', preco: 1399.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 276,
      arte: { cabedal: '#f5f5f5', painel: '#dcdcdc', colunas: ['#ffffff', '#a7a7a7'], placa: '#bdbdbd', solado: '#9e9e9e', cadarco: '#f5f5f5', destaque: '#a7a7a7' },
      descricao: 'Branco com colunas prateadas: o Shox TL na versão mais limpa e combinável.'
    },
    {
      id: 'shox-r4-black', nome: 'Nike Shox R4', cor: '"Triple Black"', codigo: null,
      categoria: 'tenis', linha: 'shox', modelo: 'shox-r4', preco: 1049.99, precoAntigo: 1299.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 154,
      arte: { cabedal: '#141414', painel: '#262626', colunas: ['#bdbdbd', '#6e6e6e'], placa: '#262626', solado: '#111', cadarco: '#111', destaque: '#8a8a8a', entressola: '#1c1c1c' },
      descricao: 'Quatro colunas no calcanhar e visual agressivo. O R4 que marcou época, agora com preço de oferta.'
    },
    // ---------------- AIR FORCE 1 ----------------
    {
      id: 'air-force-1-07-white', nome: "Nike Air Force 1 '07", cor: '"Triple White"', codigo: 'CW2288-111',
      categoria: 'tenis', linha: 'air-force-1', modelo: 'af1', preco: 799.99, precoAntigo: null,
      tags: ['mais-vendido', 'destaque'], avaliacao: 4.9, avaliacoes: 1520,
      arte: { cabedal: '#ffffff', sobreposicao: '#ffffff', entressola: '#ffffff', solado: '#f0f0f0', cadarco: '#ffffff', destaque: '#e6e6e6' },
      descricao: 'O tênis mais vendido da VYRO. Couro branco, solado espesso e um visual que combina com absolutamente tudo.'
    },
    {
      id: 'air-force-1-07-black', nome: "Nike Air Force 1 '07", cor: '"Triple Black"', codigo: 'CW2288-001',
      categoria: 'tenis', linha: 'air-force-1', modelo: 'af1', preco: 799.99, precoAntigo: null,
      tags: [], avaliacao: 4.7, avaliacoes: 610,
      arte: { cabedal: '#161616', sobreposicao: '#161616', entressola: '#161616', solado: '#0c0c0c', cadarco: '#161616', destaque: '#2a2a2a' },
      descricao: 'Todo preto e cheio de atitude. O AF1 para usar sem medo.'
    },
    {
      id: 'air-force-1-nocta-certified-lover-boy', nome: 'Nike Air Force 1 Low x NOCTA', cor: '"Certified Lover Boy"', codigo: 'CZ8065-100',
      categoria: 'tenis', linha: 'air-force-1', modelo: 'af1', preco: 1499.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.8, avaliacoes: 142,
      arte: { cabedal: '#ffffff', sobreposicao: '#f3f3f3', entressola: '#ffffff', solado: '#f0f0f0', cadarco: '#ffffff', destaque: '#9ad3ff' },
      descricao: 'Parceria da Nike com a NOCTA, de Drake: AF1 branco com detalhes em azul claro e o coração "Love You Forever" no calcanhar.'
    },
    // ---------------- DUNK ----------------
    {
      id: 'dunk-low-panda', nome: 'Nike Dunk Low Retro', cor: '"Panda" Preto/Branco', codigo: 'DD1391-100',
      categoria: 'tenis', linha: 'dunk', modelo: 'dunk', preco: 899.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 1302,
      arte: { cabedal: '#ffffff', sobreposicao: '#141414', entressola: '#ffffff', solado: '#141414', cadarco: '#ffffff' },
      descricao: 'O Dunk preto e branco que virou febre. Couro com sobreposições contrastantes e solado de borracha.'
    },
    {
      id: 'dunk-low-grey-fog', nome: 'Nike Dunk Low Retro', cor: '"Grey Fog"', codigo: 'DD1391-103',
      categoria: 'tenis', linha: 'dunk', modelo: 'dunk', preco: 719.99, precoAntigo: 899.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 377,
      arte: { cabedal: '#ffffff', sobreposicao: '#c9cbcd', entressola: '#ffffff', solado: '#c9cbcd', cadarco: '#ffffff' },
      descricao: 'Cinza claro e branco: o Dunk discreto que combina com qualquer roupa.'
    },
    {
      id: 'dunk-low-university-blue', nome: 'Nike Dunk Low Retro', cor: '"University Blue"', codigo: null,
      categoria: 'tenis', linha: 'dunk', modelo: 'dunk', preco: 949.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.6, avaliacoes: 89,
      arte: { cabedal: '#ffffff', sobreposicao: '#8EC1F0', entressola: '#ffffff', solado: '#8EC1F0', cadarco: '#ffffff' },
      descricao: 'Azul universitário e branco, inspirado nos times de basquete dos anos 80.'
    },
    // ---------------- ROUPAS ----------------
    {
      id: 'camiseta-nike-sportswear-club', nome: 'Camiseta Nike Sportswear Club', cor: 'Preta', codigo: 'AR4997-013', fotoCheia: true,
      categoria: 'roupas', linha: 'nike-club', modelo: 'camiseta', preco: 179.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 889,
      arte: { base: '#141414', estampa: '#ffffff', texto: 'NIKE' },
      descricao: 'O básico da Nike: algodão macio, modelagem regular e o Swoosh bordado no peito.'
    },
    {
      id: 'camiseta-nocta-big-body-cs', nome: 'Camiseta NOCTA Big Body CS', cor: 'Cinza Mescla', codigo: 'FN7663-063', fotoCheia: true,
      categoria: 'roupas', linha: 'nocta', modelo: 'camiseta', preco: 399.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.9, avaliacoes: 173,
      arte: { base: '#6f7378', estampa: '#e6e6e6', texto: 'NOCTA' },
      descricao: 'Linha NOCTA, de Drake com a Nike: ombros caídos, corte amplo e algodão de gramatura média.'
    },
    {
      id: 'camiseta-nike-dri-fit-legend', nome: 'Camiseta Nike Dri-FIT Legend', cor: 'Preta', codigo: '718833-010', fotoCheia: true,
      categoria: 'roupas', linha: 'dri-fit', modelo: 'camiseta', preco: 129.99, precoAntigo: 169.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 512,
      arte: { base: '#1a1a1a', estampa: '#C7FF3D', texto: 'DRI-FIT' },
      descricao: 'Tecido Dri-FIT que afasta o suor da pele. Para treinar ou para o dia a dia.'
    },
    {
      id: 'moletom-nike-club-fleece', nome: 'Moletom Nike Sportswear Club Fleece', cor: 'Preto', codigo: 'BV2654-010', fotoCheia: true,
      categoria: 'roupas', linha: 'nike-club', modelo: 'moletom', preco: 449.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 1033,
      arte: { base: '#141414', estampa: '#ffffff', detalhe: '#ffffff', texto: 'NIKE' },
      descricao: 'Moletom com capuz em fleece macio por dentro, bolso canguru e punhos canelados.'
    },
    {
      id: 'moletom-nike-dri-fit-standard-issue', nome: 'Moletom Nike Dri-FIT Standard Issue', cor: 'Dark Grey Heather', codigo: 'DQ5818-063', fotoCheia: true,
      categoria: 'roupas', linha: 'dri-fit', modelo: 'moletom', preco: 549.99, precoAntigo: null,
      tags: [], avaliacao: 4.7, avaliacoes: 166,
      arte: { base: '#8f949a', estampa: '#111111', detalhe: '#111111', texto: 'NIKE' },
      descricao: 'Moletom de basquete com tecido Dri-FIT: quente no aquecimento e seco durante o jogo.'
    },
    {
      id: 'jaqueta-nike-tech-fleece-windrunner', nome: 'Jaqueta Nike Tech Fleece Windrunner', cor: 'Preta', codigo: 'FB7921-010', fotoCheia: true,
      categoria: 'roupas', linha: 'nike-tech', modelo: 'jaqueta', preco: 899.99, precoAntigo: null,
      tags: ['lancamento', 'destaque'], avaliacao: 4.9, avaliacoes: 742,
      arte: { base: '#141414', recorte: '#262626', detalhe: '#ffffff' },
      descricao: 'O Tech Fleece que virou uniforme do streetwear: zíper inteiro, capuz e recortes Windrunner.'
    },
    {
      id: 'calca-nike-tech-fleece-jogger', nome: 'Calça Nike Tech Fleece Jogger', cor: 'Preta', codigo: 'FB8002-010', fotoCheia: true,
      categoria: 'roupas', linha: 'nike-tech', modelo: 'calca', preco: 799.99, precoAntigo: null,
      tags: [], avaliacao: 4.8, avaliacoes: 488,
      arte: { base: '#141414', detalhe: '#ffffff' },
      descricao: 'Jogger Tech Fleece com punho no tornozelo e bolso com zíper. Combina com a jaqueta Windrunner.'
    },
    // ---------------- ACESSÓRIOS ----------------
    {
      id: 'bone-nike-club', nome: 'Boné Nike Club', cor: 'Preto/Branco', codigo: 'FB5368-011',
      categoria: 'acessorios', linha: 'acessorios', modelo: 'bone', preco: 149.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 401,
      arte: { base: '#141414', detalhe: '#ffffff' },
      descricao: 'Aba curva, regulagem traseira e Swoosh bordado na frente.'
    },
    {
      id: 'bolsa-nike-heritage-crossbody', nome: 'Bolsa Transversal Nike Heritage', cor: 'Preta', codigo: 'DB0456-010', fotoCheia: true,
      categoria: 'acessorios', linha: 'acessorios', modelo: 'bolsa', preco: 159.99, precoAntigo: 199.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 296,
      arte: { base: '#1a1a1a', detalhe: '#ffffff', texto: 'NIKE' },
      descricao: 'Shoulder bag compacta com bolso principal, bolso frontal com zíper e alça ajustável.'
    },
    {
      id: 'meias-nike-everyday-cushioned', nome: 'Meias Nike Everyday Cushioned (3 pares)', cor: 'Branco', codigo: 'SX7664-100',
      categoria: 'acessorios', linha: 'acessorios', modelo: 'meias', preco: 99.99, precoAntigo: null,
      tags: [], avaliacao: 4.9, avaliacoes: 640,
      arte: { base: '#ffffff', detalhe: '#111111' },
      descricao: 'Três pares de meias cano alto com amortecimento na sola e tecido Dri-FIT.'
    },
  ];

  // Completa cada produto com SKU, termo de busca da foto, tamanhos e estoque.
  p.forEach(function (prod, i) {
    prod.sku = 'VY-' + String(i + 1).padStart(4, '0');
    prod.busca = [prod.nome, prod.cor.replace(/"/g, ''), prod.codigo || ''].join(' ').trim();
    if (prod.categoria === 'tenis') prod.tamanhos = TAMANHOS_TENIS;
    else if (prod.categoria === 'roupas') prod.tamanhos = TAMANHOS_ROUPA;
    else prod.tamanhos = prod.modelo === 'meias' ? ['34-38', '39-44'] : ['Único'];
    prod.estoque = gerarEstoque(prod.tamanhos, (i + 7) * 131);
    // Nenhum produto da vitrine fica totalmente esgotado.
    if (!Object.values(prod.estoque).some(function (q) { return q > 0; })) {
      prod.estoque[prod.tamanhos[Math.floor(prod.tamanhos.length / 2)]] = 3;
    }
  });

  return {
    categorias: categorias,
    linhas: linhas,
    produtos: p,
    TAMANHOS_TENIS: TAMANHOS_TENIS,
    TAMANHOS_ROUPA: TAMANHOS_ROUPA,
  };
});
