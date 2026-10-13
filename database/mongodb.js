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
    "slug": "air-max-plus-deadpool",
    "nome": "Nike Air Max Plus TN",
    "cor": "\"Deadpool\" Preto/Vermelho",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1299.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido",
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
      "total": 1204
    }
  },
  {
    "sku": "VY-0002",
    "slug": "air-max-plus-patta-barcelona",
    "nome": "Nike Air Max Plus TN x Patta",
    "cor": "\"FC Barcelona — Culers del Món\"",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1899.99,
    "precoAntigo": null,
    "tags": [
      "lancamento",
      "destaque"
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
      "media": 4.9,
      "total": 318
    }
  },
  {
    "sku": "VY-0003",
    "slug": "air-max-plus-sunset",
    "nome": "Nike Air Max Plus TN",
    "cor": "\"Sunset\"",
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
      "media": 4.8,
      "total": 988
    }
  },
  {
    "sku": "VY-0004",
    "slug": "air-max-plus-hyper-blue",
    "nome": "Nike Air Max Plus TN",
    "cor": "\"Hyper Blue\"",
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
      "media": 4.7,
      "total": 433
    }
  },
  {
    "sku": "VY-0005",
    "slug": "air-max-plus-triple-black",
    "nome": "Nike Air Max Plus TN",
    "cor": "\"Triple Black\"",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1199.99,
    "precoAntigo": null,
    "tags": [],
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
      "total": 702
    }
  },
  {
    "sku": "VY-0006",
    "slug": "air-max-95-og-neon",
    "nome": "Nike Air Max 95 OG",
    "cor": "\"Neon\"",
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
      "media": 4.9,
      "total": 954
    }
  },
  {
    "sku": "VY-0007",
    "slug": "air-max-95-triple-white",
    "nome": "Nike Air Max 95 Essential",
    "cor": "\"Triple White\"",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 1099.99,
    "precoAntigo": null,
    "tags": [],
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
      "media": 4.7,
      "total": 377
    }
  },
  {
    "sku": "VY-0008",
    "slug": "air-max-95-corteiz-honey-black",
    "nome": "Nike Air Max 95 SP x Corteiz",
    "cor": "\"Honey Black\"",
    "categoria": "tenis",
    "linha": "air-max",
    "preco": 2299.99,
    "precoAntigo": null,
    "tags": [
      "lancamento",
      "destaque"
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
      "media": 5,
      "total": 211
    }
  },
  {
    "sku": "VY-0009",
    "slug": "air-max-95-triple-black",
    "nome": "Nike Air Max 95 Essential",
    "cor": "\"Triple Black\"",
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
      "media": 4.8,
      "total": 521
    }
  },
  {
    "sku": "VY-0010",
    "slug": "air-max-90-infrared",
    "nome": "Nike Air Max 90",
    "cor": "\"Infrared\"",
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
      "total": 640
    }
  },
  {
    "sku": "VY-0011",
    "slug": "air-max-97-silver-bullet",
    "nome": "Nike Air Max 97",
    "cor": "\"Silver Bullet\"",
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
      "total": 198
    }
  },
  {
    "sku": "VY-0012",
    "slug": "shox-tl-black",
    "nome": "Nike Shox TL",
    "cor": "\"Black/Metallic Hematite\"",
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
      "total": 305
    }
  },
  {
    "sku": "VY-0013",
    "slug": "shox-tl-white-silver",
    "nome": "Nike Shox TL",
    "cor": "\"White/Metallic Silver\"",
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
      "media": 4.8,
      "total": 276
    }
  },
  {
    "sku": "VY-0014",
    "slug": "shox-r4-black",
    "nome": "Nike Shox R4",
    "cor": "\"Triple Black\"",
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
      "media": 4.7,
      "total": 154
    }
  },
  {
    "sku": "VY-0015",
    "slug": "air-force-1-07-white",
    "nome": "Nike Air Force 1 '07",
    "cor": "\"Triple White\"",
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
      "media": 4.9,
      "total": 1520
    }
  },
  {
    "sku": "VY-0016",
    "slug": "air-force-1-07-black",
    "nome": "Nike Air Force 1 '07",
    "cor": "\"Triple Black\"",
    "categoria": "tenis",
    "linha": "air-force-1",
    "preco": 799.99,
    "precoAntigo": null,
    "tags": [],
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
      "total": 610
    }
  },
  {
    "sku": "VY-0017",
    "slug": "air-force-1-nocta-certified-lover-boy",
    "nome": "Nike Air Force 1 Low x NOCTA",
    "cor": "\"Certified Lover Boy\"",
    "categoria": "tenis",
    "linha": "air-force-1",
    "preco": 1499.99,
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
      "media": 4.8,
      "total": 142
    }
  },
  {
    "sku": "VY-0018",
    "slug": "dunk-low-panda",
    "nome": "Nike Dunk Low Retro",
    "cor": "\"Panda\" Preto/Branco",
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
        "qtd": 4
      },
      {
        "tamanho": "35",
        "qtd": 7
      },
      {
        "tamanho": "36",
        "qtd": 5
      },
      {
        "tamanho": "37",
        "qtd": 6
      },
      {
        "tamanho": "38",
        "qtd": 7
      },
      {
        "tamanho": "39",
        "qtd": 0
      },
      {
        "tamanho": "40",
        "qtd": 6
      },
      {
        "tamanho": "41",
        "qtd": 3
      },
      {
        "tamanho": "42",
        "qtd": 2
      },
      {
        "tamanho": "43",
        "qtd": 8
      },
      {
        "tamanho": "44",
        "qtd": 0
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 1302
    }
  },
  {
    "sku": "VY-0019",
    "slug": "dunk-low-grey-fog",
    "nome": "Nike Dunk Low Retro",
    "cor": "\"Grey Fog\"",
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
        "qtd": 6
      },
      {
        "tamanho": "35",
        "qtd": 2
      },
      {
        "tamanho": "36",
        "qtd": 8
      },
      {
        "tamanho": "37",
        "qtd": 8
      },
      {
        "tamanho": "38",
        "qtd": 6
      },
      {
        "tamanho": "39",
        "qtd": 1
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
        "qtd": 4
      },
      {
        "tamanho": "43",
        "qtd": 4
      },
      {
        "tamanho": "44",
        "qtd": 3
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 377
    }
  },
  {
    "sku": "VY-0020",
    "slug": "dunk-low-university-blue",
    "nome": "Nike Dunk Low Retro",
    "cor": "\"University Blue\"",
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
        "qtd": 0
      },
      {
        "tamanho": "35",
        "qtd": 7
      },
      {
        "tamanho": "36",
        "qtd": 0
      },
      {
        "tamanho": "37",
        "qtd": 0
      },
      {
        "tamanho": "38",
        "qtd": 6
      },
      {
        "tamanho": "39",
        "qtd": 4
      },
      {
        "tamanho": "40",
        "qtd": 2
      },
      {
        "tamanho": "41",
        "qtd": 2
      },
      {
        "tamanho": "42",
        "qtd": 7
      },
      {
        "tamanho": "43",
        "qtd": 1
      },
      {
        "tamanho": "44",
        "qtd": 8
      }
    ],
    "avaliacao": {
      "media": 4.6,
      "total": 89
    }
  },
  {
    "sku": "VY-0021",
    "slug": "camiseta-nike-sportswear-club",
    "nome": "Camiseta Nike Sportswear Club",
    "cor": "Preta",
    "categoria": "roupas",
    "linha": "nike-club",
    "preco": 179.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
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
      "media": 4.8,
      "total": 889
    }
  },
  {
    "sku": "VY-0022",
    "slug": "camiseta-nocta-big-body-cs",
    "nome": "Camiseta NOCTA Big Body CS",
    "cor": "Cinza Mescla",
    "categoria": "roupas",
    "linha": "nocta",
    "preco": 399.99,
    "precoAntigo": null,
    "tags": [
      "lancamento"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 3
      },
      {
        "tamanho": "M",
        "qtd": 7
      },
      {
        "tamanho": "G",
        "qtd": 4
      },
      {
        "tamanho": "GG",
        "qtd": 3
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 173
    }
  },
  {
    "sku": "VY-0023",
    "slug": "camiseta-nike-dri-fit-legend",
    "nome": "Camiseta Nike Dri-FIT Legend",
    "cor": "Preta",
    "categoria": "roupas",
    "linha": "dri-fit",
    "preco": 129.99,
    "precoAntigo": 169.99,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 5
      },
      {
        "tamanho": "M",
        "qtd": 2
      },
      {
        "tamanho": "G",
        "qtd": 6
      },
      {
        "tamanho": "GG",
        "qtd": 5
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 512
    }
  },
  {
    "sku": "VY-0024",
    "slug": "moletom-nike-club-fleece",
    "nome": "Moletom Nike Sportswear Club Fleece",
    "cor": "Preto",
    "categoria": "roupas",
    "linha": "nike-club",
    "preco": 449.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 8
      },
      {
        "tamanho": "M",
        "qtd": 7
      },
      {
        "tamanho": "G",
        "qtd": 8
      },
      {
        "tamanho": "GG",
        "qtd": 6
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 1033
    }
  },
  {
    "sku": "VY-0025",
    "slug": "moletom-nike-dri-fit-standard-issue",
    "nome": "Moletom Nike Dri-FIT Standard Issue",
    "cor": "Dark Grey Heather",
    "categoria": "roupas",
    "linha": "dri-fit",
    "preco": 549.99,
    "precoAntigo": null,
    "tags": [],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 0
      },
      {
        "tamanho": "M",
        "qtd": 2
      },
      {
        "tamanho": "G",
        "qtd": 0
      },
      {
        "tamanho": "GG",
        "qtd": 8
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 166
    }
  },
  {
    "sku": "VY-0026",
    "slug": "jaqueta-nike-tech-fleece-windrunner",
    "nome": "Jaqueta Nike Tech Fleece Windrunner",
    "cor": "Preta",
    "categoria": "roupas",
    "linha": "nike-tech",
    "preco": 899.99,
    "precoAntigo": null,
    "tags": [
      "lancamento",
      "destaque"
    ],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 2
      },
      {
        "tamanho": "M",
        "qtd": 7
      },
      {
        "tamanho": "G",
        "qtd": 3
      },
      {
        "tamanho": "GG",
        "qtd": 0
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 742
    }
  },
  {
    "sku": "VY-0027",
    "slug": "calca-nike-tech-fleece-jogger",
    "nome": "Calça Nike Tech Fleece Jogger",
    "cor": "Preta",
    "categoria": "roupas",
    "linha": "nike-tech",
    "preco": 799.99,
    "precoAntigo": null,
    "tags": [],
    "estoque": [
      {
        "tamanho": "P",
        "qtd": 4
      },
      {
        "tamanho": "M",
        "qtd": 2
      },
      {
        "tamanho": "G",
        "qtd": 5
      },
      {
        "tamanho": "GG",
        "qtd": 1
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 488
    }
  },
  {
    "sku": "VY-0028",
    "slug": "bone-nike-club",
    "nome": "Boné Nike Club",
    "cor": "Preto/Branco",
    "categoria": "acessorios",
    "linha": "acessorios",
    "preco": 149.99,
    "precoAntigo": null,
    "tags": [
      "mais-vendido"
    ],
    "estoque": [
      {
        "tamanho": "Único",
        "qtd": 6
      }
    ],
    "avaliacao": {
      "media": 4.8,
      "total": 401
    }
  },
  {
    "sku": "VY-0029",
    "slug": "bolsa-nike-heritage-crossbody",
    "nome": "Bolsa Transversal Nike Heritage",
    "cor": "Preta",
    "categoria": "acessorios",
    "linha": "acessorios",
    "preco": 159.99,
    "precoAntigo": 199.99,
    "tags": [
      "oferta"
    ],
    "estoque": [
      {
        "tamanho": "Único",
        "qtd": 3
      }
    ],
    "avaliacao": {
      "media": 4.7,
      "total": 296
    }
  },
  {
    "sku": "VY-0030",
    "slug": "meias-nike-everyday-cushioned",
    "nome": "Meias Nike Everyday Cushioned (3 pares)",
    "cor": "Branco",
    "categoria": "acessorios",
    "linha": "acessorios",
    "preco": 99.99,
    "precoAntigo": null,
    "tags": [],
    "estoque": [
      {
        "tamanho": "34-38",
        "qtd": 1
      },
      {
        "tamanho": "39-44",
        "qtd": 7
      }
    ],
    "avaliacao": {
      "media": 4.9,
      "total": 640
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

// UPDATE: vendeu um par do tamanho 34 do VY-0002 (operador posicional $)
db.produtos.updateOne(
  { sku: 'VY-0002', estoque: { $elemMatch: { tamanho: '34', qtd: { $gt: 0 } } } },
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
