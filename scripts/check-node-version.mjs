#!/usr/bin/env node
/**
 * Next.js 16 requires Node >= 20.9.0. Fails fast with actionable hints (Windows nvm4w, Volta).
 */
const version = process.version;
const match = /^v(\d+)\.(\d+)\./.exec(version);
const major = match ? Number(match[1]) : 0;
const minor = match ? Number(match[2]) : 0;
const ok = major > 20 || (major === 20 && minor >= 9);

if (ok) {
  process.exit(0);
}

console.error(`
  Node.js is too old for this project (Next.js 16).

  Current:  ${version}
  Required: >= 20.9.0 (this repo pins Node via Volta — see package.json "volta")

  Solo Volta (recomendado):
    1) Instala Volta: https://volta.sh
    2) En la carpeta del proyecto:
         volta install node@22.22.2
         volta install pnpm@10.28.2
    3) Cierra el terminal integrado y abre uno nuevo (Cursor usa .vscode/settings.json
       para poner Volta primero en el PATH en Windows).

  Luego:  node -v   (debería ser v22.x)   y   pnpm run dev

  Alternativa sin Volta: nvm-windows (nvm use 22.x) o Node desde https://nodejs.org/

  Cursor: si sigues en v18, ejecuta  where.exe node  y revisa el orden del PATH.
`);
process.exit(1);
