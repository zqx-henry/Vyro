// =====================================================================
// VYRO Store — Banco de dados NoSQL de documentos (MongoDB)
// Componente: III.2 Banco de Dados III
// Como usar:  mongosh < database/mongodb.js
// Arquivo gerado por database/gerar.js a partir de js/data.js
// =====================================================================

use('vyro');
db.produtos.drop();

// Cada produto é UM documento, com o estoque embutido (modelo "embedded").
db.produtos.insertMany([
  {
    "sku": "VY-0001",
    "slug": "air-max-plus-tn-preto-volt",
    "nome": "Nike Air Max Plus TN",
    "cor": "Preto/Volt",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1299.99,
    "precoAntigo": null,
    "tags": [
      "lancamento",
      "destaque"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 6
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 0
      },
      {
        "tamanho": "37",
        "qtd": 8
      },
      {
        "tamanho": "38",
        "qtd": 4
      },
      {
        "tamanho": "39",
        "qtd": 0
      },
      {
        "tamanho": "40",
        "qtd": 4
      },
      {
        "tamanho": "41",
        "qtd": 3
      },
      {
        "tamanho": "42",
        "qtd": 4
      },
      {
        "tamanho": "43",
        "qtd": 0
      },
      {
        "tamanho": "44",
        "qtd": 2
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 412
    }
  },
  {
    "sku": "VY-0002",
    "slug": "air-max-plus-tn-sunset",
    "nome": "Nike Air Max Plus TN",
    "cor": "Sunset",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1299.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 8
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 1
      },
      {
        "tamanho": "37",
        "qtd": 0
      },
      {
        "tamanho": "38",
        "qtd": 3
      },
      {
        "tamanho": "39",
        "qtd": 2
      },
      {
        "tamanho": "40",
        "qtd": 7
      },
      {
        "tamanho": "41",
        "qtd": 2
      },
      {
        "tamanho": "42",
        "qtd": 6
      },
      {
        "tamanho": "43",
        "qtd": 5
      },
      {
        "tamanho": "44",
        "qtd": 7
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 988
    }
  },
  {
    "sku": "VY-0003",
    "slug": "air-max-plus-tn-hyper-blue",
    "nome": "Nike Air Max Plus TN",
    "cor": "Hyper Blue",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1039.99,
    "precoAntigo": 1299.99,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 1
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 3
      },
      {
        "tamanho": "37",
        "qtd": 1
      },
      {
        "tamanho": "38",
        "qtd": 3
      },
      {
        "tamanho": "39",
        "qtd": 5
      },
      {
        "tamanho": "40",
        "qtd": 0
      },
      {
        "tamanho": "41",
        "qtd": 2
      },
      {
        "tamanho": "42",
        "qtd": 8
      },
      {
        "tamanho": "43",
        "qtd": 2
      },
      {
        "tamanho": "44",
        "qtd": 1
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 233
    }
  },
  {
    "sku": "VY-0004",
    "slug": "air-max-95-neon",
    "nome": "Nike Air Max 95",
    "cor": "Neon",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1199.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido",
      "destaque"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 3
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 5
      },
      {
        "tamanho": "37",
        "qtd": 3
      },
      {
        "tamanho": "38",
        "qtd": 3
      },
      {
        "tamanho": "39",
        "qtd": 8
      },
      {
        "tamanho": "40",
        "qtd": 3
      },
      {
        "tamanho": "41",
        "qtd": 1
      },
      {
        "tamanho": "42",
        "qtd": 1
      },
      {
        "tamanho": "43",
        "qtd": 8
      },
      {
        "tamanho": "44",
        "qtd": 6
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 754
    }
  },
  {
    "sku": "VY-0005",
    "slug": "air-max-95-triple-black",
    "nome": "Nike Air Max 95",
    "cor": "Triple Black",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 959.99,
    "precoAntigo": 1199.99,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 5
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 8
      },
      {
        "tamanho": "37",
        "qtd": 4
      },
      {
        "tamanho": "38",
        "qtd": 2
      },
      {
        "tamanho": "39",
        "qtd": 1
      },
      {
        "tamanho": "40",
        "qtd": 6
      },
      {
        "tamanho": "41",
        "qtd": 0
      },
      {
        "tamanho": "42",
        "qtd": 3
      },
      {
        "tamanho": "43",
        "qtd": 4
      },
      {
        "tamanho": "44",
        "qtd": 0
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 521
    }
  },
  {
    "sku": "VY-0006",
    "slug": "air-max-95-crimson",
    "nome": "Nike Air Max 95",
    "cor": "Crimson",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1249.99,
    "precoAntigo": null,
    "tags": [
      "lancamento"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 7
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 0
      },
      {
        "tamanho": "37",
        "qtd": 6
      },
      {
        "tamanho": "38",
        "qtd": 2
      },
      {
        "tamanho": "39",
        "qtd": 4
      },
      {
        "tamanho": "40",
        "qtd": 0
      },
      {
        "tamanho": "41",
        "qtd": 0
      },
      {
        "tamanho": "42",
        "qtd": 5
      },
      {
        "tamanho": "43",
        "qtd": 1
      },
      {
        "tamanho": "44",
        "qtd": 5
      }
    ],
    "avaliacao": {
      "media": 4.6,
      "total": 87
    }
  },
  {
    "sku": "VY-0007",
    "slug": "air-max-90-infravermelho",
    "nome": "Nike Air Max 90",
    "cor": "Infravermelho",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 899.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 0
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 2
      },
      {
        "tamanho": "37",
        "qtd": 8
      },
      {
        "tamanho": "38",
        "qtd": 1
      },
      {
        "tamanho": "39",
        "qtd": 7
      },
      {
        "tamanho": "40",
        "qtd": 2
      },
      {
        "tamanho": "41",
        "qtd": 0
      },
      {
        "tamanho": "42",
        "qtd": 7
      },
      {
        "tamanho": "43",
        "qtd": 7
      },
      {
        "tamanho": "44",
        "qtd": 0
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 640
    }
  },
  {
    "sku": "VY-0008",
    "slug": "air-max-97-prata",
    "nome": "Nike Air Max 97",
    "cor": "Prata Metálico",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1199.99,
    "precoAntigo": null,
    "tags": [
      "lancamento"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 2
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 4
      },
      {
        "tamanho": "37",
        "qtd": 0
      },
      {
        "tamanho": "38",
        "qtd": 1
      },
      {
        "tamanho": "39",
        "qtd": 0
      },
      {
        "tamanho": "40",
        "qtd": 5
      },
      {
        "tamanho": "41",
        "qtd": 0
      },
      {
        "tamanho": "42",
        "qtd": 0
      },
      {
        "tamanho": "43",
        "qtd": 4
      },
      {
        "tamanho": "44",
        "qtd": 4
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 198
    }
  },
  {
    "sku": "VY-0009",
    "slug": "shox-tl-preto",
    "nome": "Nike Shox TL",
    "cor": "Preto Metálico",
    "categoria": "tenis",
    "linha": "shox",
    "preco": 1399.99,
    "precoAntigo": null,
    "tags": [
      "lancamento",
      "destaque"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 4
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 6
      },
      {
        "tamanho": "37",
        "qtd": 1
      },
      {
        "tamanho": "38",
        "qtd": 0
      },
      {
        "tamanho": "39",
        "qtd": 3
      },
      {
        "tamanho": "40",
        "qtd": 8
      },
      {
        "tamanho": "41",
        "qtd": 8
      },
      {
        "tamanho": "42",
        "qtd": 2
      },
      {
        "tamanho": "43",
        "qtd": 0
      },
      {
        "tamanho": "44",
        "qtd": 8
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 305
    }
  },
  {
    "sku": "VY-0010",
    "slug": "shox-tl-branco-prata",
    "nome": "Nike Shox TL",
    "cor": "Branco/Prata",
    "categoria": "tenis",
    "linha": "shox",
    "preco": 1399.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 6
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 8
      },
      {
        "tamanho": "37",
        "qtd": 3
      },
      {
        "tamanho": "38",
        "qtd": 0
      },
      {
        "tamanho": "39",
        "qtd": 5
      },
      {
        "tamanho": "40",
        "qtd": 2
      },
      {
        "tamanho": "41",
        "qtd": 7
      },
      {
        "tamanho": "42",
        "qtd": 4
      },
      {
        "tamanho": "43",
        "qtd": 7
      },
      {
        "tamanho": "44",
        "qtd": 3
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 276
    }
  },
  {
    "sku": "VY-0011",
    "slug": "shox-r4-preto-vermelho",
    "nome": "Nike Shox R4",
    "cor": "Preto/Vermelho",
    "categoria": "tenis",
    "linha": "shox",
    "preco": 1049.99,
    "precoAntigo": 1299.99,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 0
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 0
      },
      {
        "tamanho": "37",
        "qtd": 4
      },
      {
        "tamanho": "38",
        "qtd": 0
      },
      {
        "tamanho": "39",
        "qtd": 8
      },
      {
        "tamanho": "40",
        "qtd": 5
      },
      {
        "tamanho": "41",
        "qtd": 7
      },
      {
        "tamanho": "42",
        "qtd": 6
      },
      {
        "tamanho": "43",
        "qtd": 3
      },
      {
        "tamanho": "44",
        "qtd": 7
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 154
    }
  },
  {
    "sku": "VY-0012",
    "slug": "air-force-1-07-branco",
    "nome": "Nike Air Force 1 '07",
    "cor": "Triple White",
    "categoria": "tenis",
    "linha": "air-force-1",
    "preco": 799.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido",
      "destaque"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 1
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 3
      },
      {
        "tamanho": "37",
        "qtd": 6
      },
      {
        "tamanho": "38",
        "qtd": 0
      },
      {
        "tamanho": "39",
        "qtd": 1
      },
      {
        "tamanho": "40",
        "qtd": 8
      },
      {
        "tamanho": "41",
        "qtd": 6
      },
      {
        "tamanho": "42",
        "qtd": 0
      },
      {
        "tamanho": "43",
        "qtd": 0
      },
      {
        "tamanho": "44",
        "qtd": 2
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 1520
    }
  },
  {
    "sku": "VY-0013",
    "slug": "air-force-1-07-preto",
    "nome": "Nike Air Force 1 '07",
    "cor": "Triple Black",
    "categoria": "tenis",
    "linha": "air-force-1",
    "preco": 799.99,
    "precoAntigo": null,
    "tags": [],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 3
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 5
      },
      {
        "tamanho": "37",
        "qtd": 8
      },
      {
        "tamanho": "38",
        "qtd": 0
      },
      {
        "tamanho": "39",
        "qtd": 4
      },
      {
        "tamanho": "40",
        "qtd": 1
      },
      {
        "tamanho": "41",
        "qtd": 6
      },
      {
        "tamanho": "42",
        "qtd": 1
      },
      {
        "tamanho": "43",
        "qtd": 6
      },
      {
        "tamanho": "44",
        "qtd": 6
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 610
    }
  },
  {
    "sku": "VY-0014",
    "slug": "air-force-1-low-vyro-lime",
    "nome": "Nike Air Force 1 Low",
    "cor": "Branco/Verde-Limão",
    "categoria": "tenis",
    "linha": "air-force-1",
    "preco": 849.99,
    "precoAntigo": null,
    "tags": [
      "lancamento"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 5
      },
      {
        "tamanho": "35",
        "qtd": 6
      },
      {
        "tamanho": "36",
        "qtd": 7
      },
      {
        "tamanho": "37",
        "qtd": 0
      },
      {
        "tamanho": "38",
        "qtd": 8
      },
      {
        "tamanho": "39",
        "qtd": 7
      },
      {
        "tamanho": "40",
        "qtd": 4
      },
      {
        "tamanho": "41",
        "qtd": 5
      },
      {
        "tamanho": "42",
        "qtd": 3
      },
      {
        "tamanho": "43",
        "qtd": 2
      },
      {
        "tamanho": "44",
        "qtd": 1
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 64
    }
  },
  {
    "sku": "VY-0015",
    "slug": "dunk-low-panda",
    "nome": "Nike Dunk Low Retro",
    "cor": "Preto/Branco \"Panda\"",
    "categoria": "tenis",
    "linha": "dunk",
    "preco": 899.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 7
      },
      {
        "tamanho": "35",
        "qtd": 1
      },
      {
        "tamanho": "36",
        "qtd": 0
      },
      {
        "tamanho": "37",
        "qtd": 1
      },
      {
        "tamanho": "38",
        "qtd": 8
      },
      {
        "tamanho": "39",
        "qtd": 0
      },
      {
        "tamanho": "40",
        "qtd": 7
      },
      {
        "tamanho": "41",
        "qtd": 5
      },
      {
        "tamanho": "42",
        "qtd": 5
      },
      {
        "tamanho": "43",
        "qtd": 0
      },
      {
        "tamanho": "44",
        "qtd": 5
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 1302
    }
  },
  {
    "sku": "VY-0016",
    "slug": "dunk-low-verde",
    "nome": "Nike Dunk Low Retro",
    "cor": "Verde/Branco",
    "categoria": "tenis",
    "linha": "dunk",
    "preco": 719.99,
    "precoAntigo": 899.99,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 0
      },
      {
        "tamanho": "35",
        "qtd": 7
      },
      {
        "tamanho": "36",
        "qtd": 1
      },
      {
        "tamanho": "37",
        "qtd": 3
      },
      {
        "tamanho": "38",
        "qtd": 8
      },
      {
        "tamanho": "39",
        "qtd": 3
      },
      {
        "tamanho": "40",
        "qtd": 0
      },
      {
        "tamanho": "41",
        "qtd": 4
      },
      {
        "tamanho": "42",
        "qtd": 8
      },
      {
        "tamanho": "43",
        "qtd": 5
      },
      {
        "tamanho": "44",
        "qtd": 0
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 377
    }
  },
  {
    "sku": "VY-0017",
    "slug": "dunk-low-cinza",
    "nome": "Nike Dunk Low",
    "cor": "Cinza/Branco",
    "categoria": "tenis",
    "linha": "dunk",
    "preco": 949.99,
    "precoAntigo": null,
    "tags": [
      "lancamento"
    ],
    "estoque": [
      {
        "tamanho": "34",
        "qtd": 2
      },
      {
        "tamanho": "35",
        "qtd": 2
      },
      {
        "tamanho": "36",
        "qtd": 3
      },
      {
        "tamanho": "37",
        "qtd": 5
      },
      {
        "tamanho": "38",
        "qtd": 7
      },
      {
        "tamanho": "39",
        "qtd": 6
      },
      {
        "tamanho": "40",
        "qtd": 3
      },
      {
        "tamanho": "41",
        "qtd": 3
      },
      {
        "tamanho": "42",
        "qtd": 0
      },
      {
        "tamanho": "43",
        "qtd": 2
      },
      {
        "tamanho": "44",
        "qtd": 4
      }
    ],
    "avaliacao": {
      "media": 4.6,
      "total": 52
    }
  },
  {
    "sku": "VY-0018",
    "slug": "camiseta-oversized-vyro-preta",
    "nome": "Camiseta Oversized VYRO",
    "cor": "Preta",
    "categoria": "roupas",
    "linha": "streetwear",
    "preco": 149.9,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 4
      },
      {
        "tamanho": "M",
        "qtd": 7
      },
      {
        "tamanho": "G",
        "qtd": 5
      },
      {
        "tamanho": "GG",
        "qtd": 6
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 289
    }
  },
  {
    "sku": "VY-0019",
    "slug": "moletom-canguru-vyro-motion",
    "nome": "Moletom Canguru VYRO Motion",
    "cor": "Cinza Mescla",
    "categoria": "roupas",
    "linha": "streetwear",
    "preco": 299.9,
    "precoAntigo": null,
    "tags": [
      "lancamento"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 6
      },
      {
        "tamanho": "M",
        "qtd": 2
      },
      {
        "tamanho": "G",
        "qtd": 8
      },
      {
        "tamanho": "GG",
        "qtd": 8
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 73
    }
  },
  {
    "sku": "VY-0020",
    "slug": "jaqueta-corta-vento-vyro",
    "nome": "Jaqueta Corta-Vento VYRO Tech",
    "cor": "Preto/Limão",
    "categoria": "roupas",
    "linha": "streetwear",
    "preco": 279.9,
    "precoAntigo": 349.9,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 0
      },
      {
        "tamanho": "M",
        "qtd": 7
      },
      {
        "tamanho": "G",
        "qtd": 0
      },
      {
        "tamanho": "GG",
        "qtd": 0
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 118
    }
  },
  {
    "sku": "VY-0021",
    "slug": "bermuda-nylon-vyro",
    "nome": "Bermuda Nylon VYRO",
    "cor": "Preta",
    "categoria": "roupas",
    "linha": "streetwear",
    "preco": 179.9,
    "precoAntigo": null,
    "tags": [],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 1
      },
      {
        "tamanho": "M",
        "qtd": 2
      },
      {
        "tamanho": "G",
        "qtd": 2
      },
      {
        "tamanho": "GG",
        "qtd": 1
      }
    ],
    "avaliacao": {
      "media": 4.6,
      "total": 45
    }
  },
  {
    "sku": "VY-0022",
    "slug": "bone-dad-hat-vyro",
    "nome": "Boné Dad Hat VYRO",
    "cor": "Preto",
    "categoria": "acessorios",
    "linha": "acessorios",
    "preco": 129.9,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "Único",
        "qtd": 3
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 201
    }
  },
  {
    "sku": "VY-0023",
    "slug": "shoulder-bag-vyro-street",
    "nome": "Shoulder Bag VYRO Street",
    "cor": "Preto/Limão",
    "categoria": "acessorios",
    "linha": "acessorios",
    "preco": 127.9,
    "precoAntigo": 159.9,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "Único",
        "qtd": 5
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 96
    }
  },
  {
    "sku": "VY-0024",
    "slug": "kit-meias-cano-alto-vyro",
    "nome": "Kit 3 Meias Cano Alto VYRO",
    "cor": "Branco/Preto/Cinza",
    "categoria": "acessorios",
    "linha": "acessorios",
    "preco": 79.9,
    "precoAntigo": null,
    "tags": [],
    "estoque": [
      {
        "tamanho": "34-38",
        "qtd": 8
      },
      {
        "tamanho": "39-44",
        "qtd": 7
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 340
    }
  }
]);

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

// UPDATE: vendeu um par do tamanho 40 do VY-0002 (operador posicional $)
db.produtos.updateOne(
  { sku: 'VY-0002', estoque: { $elemMatch: { tamanho: '40', qtd: { $gt: 0 } } } },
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
