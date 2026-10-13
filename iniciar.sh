#!/usr/bin/env sh
# ==============================================================
#  VYRO Store - inicia o site em http://localhost:3000 (Mac/Linux)
#  Uso:  sh iniciar.sh
# ==============================================================
cd "$(dirname "$0")" || exit 1

if command -v node >/dev/null 2>&1; then
  exec node server/server.js --abrir
fi

if command -v python3 >/dev/null 2>&1; then
  echo "Node.js não encontrado. Usando o servidor do Python..."
  echo "  Abra no navegador: http://localhost:3000"
  exec python3 -m http.server 3000
fi

echo "Node.js e Python não encontrados. Abra o arquivo index.html no navegador."
