# node-pnpm-basic — Node.js + pnpm test

Minimal Express sunucusu, **pnpm** ile kuruluyor.
- Paket yöneticisi sinyali: `pnpm-lock.yaml` + `package.json` `"packageManager": "pnpm@9.15.0"`.
- Port: `process.env.PORT || 3000` (komuta PORT enjekte etmeli).
- Kök endpoint: `node-pnpm-basic (Node.js + Express, pnpm ile kuruldu)`.

Beklenen: komuta Node.js tespit edip **pnpm ile** (npm değil) `install` yapmalı, sonra `pnpm start` / `node server.js` ile çalıştırmalı.
