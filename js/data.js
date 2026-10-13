/*
 * VYRO Store — Catálogo de produtos
 * ---------------------------------------------------------------
 * Os dados ficam em um arquivo .js (e não em um .json buscado com fetch)
 * para que o site funcione até abrindo o index.html direto do computador,
 * sem servidor. A mesma estrutura é usada pela API em /server e pelo
 * script SQL em /database/vyro.sql.
 *
 * Projeto educacional fictício: preços, estoques e cores são ilustrativos.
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
    { id: 'streetwear', nome: 'Streetwear', descricao: 'Roupas para completar o fit' },
    { id: 'acessorios', nome: 'Acessórios', descricao: 'Os detalhes que fazem a diferença' },
  ];

  const p = [
    // ---------------- AIR MAX PLUS (TN) ----------------
    {
      id: 'air-max-plus-tn-preto-volt', nome: 'Nike Air Max Plus TN', cor: 'Preto/Volt',
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1299.99, precoAntigo: null,
      tags: ['lancamento', 'destaque'], avaliacao: 4.9, avaliacoes: 412,
      arte: { gradiente: ['#2a2a2a', '#0d0d0d'], ondas: '#C7FF3D', entressola: '#1a1a1a', solado: '#C7FF3D', bolhas: '#C7FF3D', cadarco: '#111', lingueta: '#C7FF3D' },
      descricao: 'O TN que dominou as ruas desde 1998. Cabedal com as linhas onduladas inspiradas em palmeiras ao pôr do sol e unidades Tuned Air para amortecimento em cada passo.'
    },
    {
      id: 'air-max-plus-tn-sunset', nome: 'Nike Air Max Plus TN', cor: 'Sunset',
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1299.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 988,
      arte: { gradiente: ['#FFC21A', '#FF5A1F', '#6A1B9A'], ondas: '#111111', entressola: '#ffffff', solado: '#111', bolhas: '#FF5A1F', cadarco: '#111', lingueta: '#111' },
      descricao: 'A colorway que virou lenda: degradê do amarelo ao roxo, como o céu no fim da tarde. Um dos modelos mais procurados da VYRO.'
    },
    {
      id: 'air-max-plus-tn-hyper-blue', nome: 'Nike Air Max Plus TN', cor: 'Hyper Blue',
      categoria: 'tenis', linha: 'air-max', modelo: 'tn', preco: 1039.99, precoAntigo: 1299.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 233,
      arte: { gradiente: ['#5EC8FF', '#1565C0', '#0A2A66'], ondas: '#ffffff', entressola: '#ffffff', solado: '#0A2A66', bolhas: '#5EC8FF', cadarco: '#fff', lingueta: '#0A2A66' },
      descricao: 'Degradê em tons de azul com ondas brancas que se destacam em qualquer look. Unidades Tuned Air no calcanhar e no antepé.'
    },
    // ---------------- AIR MAX 95 ----------------
    {
      id: 'air-max-95-neon', nome: 'Nike Air Max 95', cor: 'Neon',
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 1199.99, precoAntigo: null,
      tags: ['mais-vendido', 'destaque'], avaliacao: 4.9, avaliacoes: 754,
      arte: { camadas: ['#2b2b2b', '#4d4d4d', '#8c8c8c', '#d6d6d6'], destaque: '#C7FF3D', entressola: '#f2f2f2', solado: '#2b2b2b', cadarco: '#2b2b2b' },
      descricao: 'Inspirado na anatomia humana: as camadas laterais lembram músculos e a coluna vertebral. Detalhes em verde neon e Air visível no calcanhar e no antepé.'
    },
    {
      id: 'air-max-95-triple-black', nome: 'Nike Air Max 95', cor: 'Triple Black',
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 959.99, precoAntigo: 1199.99,
      tags: ['oferta'], avaliacao: 4.8, avaliacoes: 521,
      arte: { camadas: ['#0d0d0d', '#1a1a1a', '#262626', '#333333'], destaque: '#3d3d3d', entressola: '#1a1a1a', solado: '#0d0d0d', cadarco: '#111' },
      descricao: 'Todo preto, do cadarço ao solado. O 95 mais versátil para usar todos os dias.'
    },
    {
      id: 'air-max-95-crimson', nome: 'Nike Air Max 95', cor: 'Crimson',
      categoria: 'tenis', linha: 'air-max', modelo: 'am95', preco: 1249.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.6, avaliacoes: 87,
      arte: { camadas: ['#3b0a0a', '#7a1414', '#b3261e', '#ececec'], destaque: '#ff4d4d', entressola: '#ffffff', solado: '#3b0a0a', cadarco: '#ececec' },
      descricao: 'Camadas em degradê vermelho com o clássico solado do 95. Lançamento com estoque limitado.'
    },
    {
      id: 'air-max-90-infravermelho', nome: 'Nike Air Max 90', cor: 'Infravermelho',
      categoria: 'tenis', linha: 'air-max', modelo: 'am90', preco: 899.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 640,
      arte: { cabedal: '#f4f4f4', painel: '#9e9e9e', destaque: '#FF3B30', entressola: '#ffffff', solado: '#3a3a3a', cadarco: '#fff' },
      descricao: 'A janela de Air no calcanhar, os painéis em camurça cinza e os detalhes em vermelho infravermelho: um clássico de 1990.'
    },
    {
      id: 'air-max-97-prata', nome: 'Nike Air Max 97', cor: 'Prata Metálico',
      categoria: 'tenis', linha: 'air-max', modelo: 'am97', preco: 1199.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.7, avaliacoes: 198,
      arte: { cabedal: '#cfd3d6', linhas: '#8a9096', destaque: '#E53935', entressola: '#e9ecee', solado: '#9aa0a6', cadarco: '#cfd3d6' },
      descricao: 'Inspirado nos trens-bala japoneses, com linhas que parecem ondas na água e Air visível de ponta a ponta.'
    },
    // ---------------- SHOX ----------------
    {
      id: 'shox-tl-preto', nome: 'Nike Shox TL', cor: 'Preto Metálico',
      categoria: 'tenis', linha: 'shox', modelo: 'shox-tl', preco: 1399.99, precoAntigo: null,
      tags: ['lancamento', 'destaque'], avaliacao: 4.9, avaliacoes: 305,
      arte: { cabedal: '#161616', painel: '#2c2c2c', colunas: ['#e0e0e0', '#7d7d7d'], placa: '#2c2c2c', solado: '#111', cadarco: '#111', destaque: '#9e9e9e' },
      descricao: 'Colunas Shox de ponta a ponta para um passo com efeito mola. O retorno do ícone dos anos 2000.'
    },
    {
      id: 'shox-tl-branco-prata', nome: 'Nike Shox TL', cor: 'Branco/Prata',
      categoria: 'tenis', linha: 'shox', modelo: 'shox-tl', preco: 1399.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 276,
      arte: { cabedal: '#f5f5f5', painel: '#dcdcdc', colunas: ['#ffffff', '#a7a7a7'], placa: '#bdbdbd', solado: '#9e9e9e', cadarco: '#f5f5f5', destaque: '#a7a7a7' },
      descricao: 'Branco com colunas prateadas: o Shox TL na versão mais limpa e combinável.'
    },
    {
      id: 'shox-r4-preto-vermelho', nome: 'Nike Shox R4', cor: 'Preto/Vermelho',
      categoria: 'tenis', linha: 'shox', modelo: 'shox-r4', preco: 1049.99, precoAntigo: 1299.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 154,
      arte: { cabedal: '#141414', painel: '#262626', colunas: ['#ff5a4f', '#b3261e'], placa: '#262626', solado: '#111', cadarco: '#111', destaque: '#E53935', entressola: '#1c1c1c' },
      descricao: 'Quatro colunas no calcanhar e visual agressivo. O R4 que marcou época, agora com preço de oferta.'
    },
    // ---------------- AIR FORCE 1 ----------------
    {
      id: 'air-force-1-07-branco', nome: "Nike Air Force 1 '07", cor: 'Triple White',
      categoria: 'tenis', linha: 'air-force-1', modelo: 'af1', preco: 799.99, precoAntigo: null,
      tags: ['mais-vendido', 'destaque'], avaliacao: 4.9, avaliacoes: 1520,
      arte: { cabedal: '#ffffff', sobreposicao: '#ffffff', entressola: '#ffffff', solado: '#f0f0f0', cadarco: '#ffffff', destaque: '#e6e6e6' },
      descricao: 'O tênis mais vendido da VYRO. Couro branco, solado espesso e um visual que combina com absolutamente tudo.'
    },
    {
      id: 'air-force-1-07-preto', nome: "Nike Air Force 1 '07", cor: 'Triple Black',
      categoria: 'tenis', linha: 'air-force-1', modelo: 'af1', preco: 799.99, precoAntigo: null,
      tags: [], avaliacao: 4.7, avaliacoes: 610,
      arte: { cabedal: '#161616', sobreposicao: '#161616', entressola: '#161616', solado: '#0c0c0c', cadarco: '#161616', destaque: '#2a2a2a' },
      descricao: 'Todo preto e cheio de atitude. O AF1 para quem não quer se preocupar com sujeira.'
    },
    {
      id: 'air-force-1-low-vyro-lime', nome: 'Nike Air Force 1 Low', cor: 'Branco/Verde-Limão',
      categoria: 'tenis', linha: 'air-force-1', modelo: 'af1', preco: 849.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.8, avaliacoes: 64,
      arte: { cabedal: '#ffffff', sobreposicao: '#C7FF3D', entressola: '#ffffff', solado: '#111111', cadarco: '#ffffff', destaque: '#C7FF3D' },
      descricao: 'Colorway branco com detalhes em verde-limão, a cor da VYRO. Edição de lançamento.'
    },
    // ---------------- DUNK ----------------
    {
      id: 'dunk-low-panda', nome: 'Nike Dunk Low Retro', cor: 'Preto/Branco "Panda"',
      categoria: 'tenis', linha: 'dunk', modelo: 'dunk', preco: 899.99, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 1302,
      arte: { cabedal: '#ffffff', sobreposicao: '#141414', entressola: '#ffffff', solado: '#141414', cadarco: '#ffffff' },
      descricao: 'O Dunk preto e branco que virou febre. Couro com sobreposições contrastantes e solado de borracha.'
    },
    {
      id: 'dunk-low-verde', nome: 'Nike Dunk Low Retro', cor: 'Verde/Branco',
      categoria: 'tenis', linha: 'dunk', modelo: 'dunk', preco: 719.99, precoAntigo: 899.99,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 377,
      arte: { cabedal: '#ffffff', sobreposicao: '#1B7A3E', entressola: '#ffffff', solado: '#1B7A3E', cadarco: '#ffffff' },
      descricao: 'Verde escuro e branco, inspirado nas cores dos times universitários dos anos 80.'
    },
    {
      id: 'dunk-low-cinza', nome: 'Nike Dunk Low', cor: 'Cinza/Branco',
      categoria: 'tenis', linha: 'dunk', modelo: 'dunk', preco: 949.99, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.6, avaliacoes: 52,
      arte: { cabedal: '#f2f2f2', sobreposicao: '#8f9499', entressola: '#ffffff', solado: '#5f6368', cadarco: '#ffffff' },
      descricao: 'Tons de cinza e branco para um Dunk discreto e fácil de combinar.'
    },
    // ---------------- ROUPAS ----------------
    {
      id: 'camiseta-oversized-vyro-preta', nome: 'Camiseta Oversized VYRO', cor: 'Preta',
      categoria: 'roupas', linha: 'streetwear', modelo: 'camiseta', preco: 149.90, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 289,
      arte: { base: '#141414', estampa: '#C7FF3D' },
      descricao: 'Algodão 100% fio 30.1 penteado, modelagem oversized e estampa VYRO em silk.'
    },
    {
      id: 'moletom-canguru-vyro-motion', nome: 'Moletom Canguru VYRO Motion', cor: 'Cinza Mescla',
      categoria: 'roupas', linha: 'streetwear', modelo: 'moletom', preco: 299.90, precoAntigo: null,
      tags: ['lancamento'], avaliacao: 4.9, avaliacoes: 73,
      arte: { base: '#9ea3a8', estampa: '#111111', detalhe: '#C7FF3D' },
      descricao: 'Moletom flanelado com capuz, bolso canguru e o símbolo VYRO bordado.'
    },
    {
      id: 'jaqueta-corta-vento-vyro', nome: 'Jaqueta Corta-Vento VYRO Tech', cor: 'Preto/Limão',
      categoria: 'roupas', linha: 'streetwear', modelo: 'jaqueta', preco: 279.90, precoAntigo: 349.90,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 118,
      arte: { base: '#141414', recorte: '#C7FF3D', detalhe: '#ffffff' },
      descricao: 'Nylon leve e resistente à água, recortes em verde-limão e capuz embutido na gola.'
    },
    {
      id: 'bermuda-nylon-vyro', nome: 'Bermuda Nylon VYRO', cor: 'Preta',
      categoria: 'roupas', linha: 'streetwear', modelo: 'bermuda', preco: 179.90, precoAntigo: null,
      tags: [], avaliacao: 4.6, avaliacoes: 45,
      arte: { base: '#1a1a1a', detalhe: '#C7FF3D' },
      descricao: 'Bermuda de nylon com cordão, bolsos laterais e forro em tela.'
    },
    // ---------------- ACESSÓRIOS ----------------
    {
      id: 'bone-dad-hat-vyro', nome: 'Boné Dad Hat VYRO', cor: 'Preto',
      categoria: 'acessorios', linha: 'acessorios', modelo: 'bone', preco: 129.90, precoAntigo: null,
      tags: ['mais-vendido'], avaliacao: 4.8, avaliacoes: 201,
      arte: { base: '#141414', detalhe: '#C7FF3D' },
      descricao: 'Aba curva, regulagem traseira com fivela de metal e símbolo VYRO bordado.'
    },
    {
      id: 'shoulder-bag-vyro-street', nome: 'Shoulder Bag VYRO Street', cor: 'Preto/Limão',
      categoria: 'acessorios', linha: 'acessorios', modelo: 'bolsa', preco: 127.90, precoAntigo: 159.90,
      tags: ['oferta'], avaliacao: 4.7, avaliacoes: 96,
      arte: { base: '#1a1a1a', detalhe: '#C7FF3D' },
      descricao: 'Bolsa transversal compacta com dois compartimentos e alça ajustável.'
    },
    {
      id: 'kit-meias-cano-alto-vyro', nome: 'Kit 3 Meias Cano Alto VYRO', cor: 'Branco/Preto/Cinza',
      categoria: 'acessorios', linha: 'acessorios', modelo: 'meias', preco: 79.90, precoAntigo: null,
      tags: [], avaliacao: 4.9, avaliacoes: 340,
      arte: { base: '#ffffff', detalhe: '#111111' },
      descricao: 'Três pares de meias cano alto em algodão com punho canelado.'
    },
  ];

  // Completa cada produto com SKU, tamanhos e estoque.
  p.forEach(function (prod, i) {
    prod.sku = 'VY-' + String(i + 1).padStart(4, '0');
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
