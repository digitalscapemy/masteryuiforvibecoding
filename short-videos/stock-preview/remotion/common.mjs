import {bundle} from '@remotion/bundler';
import fs from 'node:fs';
import path from 'node:path';

export const THEME = {F: ['agrofarm', 'Agrofarm'], M: ['ramadan', 'Ramadan'], D: ['medical', 'Medical'], K: ['aidiladha', 'Aidiladha'], W: ['finance', 'Finance'], Y: ['cyber', 'Cyber'],
  P: ['sport', 'Sport'], C: ['party', 'Party'], X: ['festive', 'Festive'], N: ['newyear', 'NewYear'], Z: ['superai', 'SuperAI'], G: ['agro', 'Agrofarm'], U: ['interface', 'Interface']};
/** Batch pertama - 1 setiap tema (100 video setiap batch). F/M berkongsi Batch 1-10. */
export const BASE = {D: 10, K: 15, W: 20, Y: 25, P: 30, C: 40, X: 50, N: 60, Z: 70, G: 80, U: 90};
export const root = path.dirname(new URL(import.meta.url).pathname);
export const nameOf = (id) => `${THEME[id[0]][1]}-${id}`;
export const compOf = (id) => id.replace('-', '');
const linux = '/opt/pw-browsers/chromium';
export const browser = fs.existsSync(linux) ? {browserExecutable: linux, chromeMode: 'chrome-for-testing'} : {};
/** Bundle hanya scene yang diminta: src/<tema>/<ID><Nama>.tsx mesti export komponen nama sama. Tiada daftar manual. */
export async function serve(ids) {
  const gen = path.join(root, 'src/gen', `${process.pid}`);
  fs.mkdirSync(gen, {recursive: true});
  const src = `import {Composition, registerRoot} from 'remotion';\n${ids.map((i) => `import {${compOf(i)}} from '../../${THEME[i[0]][0]}/${compOf(i)}';`).join('\n')}
registerRoot(() => <>${ids.map((i) => `<Composition id="${i}" component={${compOf(i)}} width={1920} height={1080} fps={60} durationInFrames={600} />`).join('')}</>);\n`;
  const entryPoint = path.join(gen, 'index.tsx');
  fs.writeFileSync(entryPoint, src);
  try { return await bundle({entryPoint, enableCaching: false}); } finally { fs.rmSync(gen, {recursive: true}); }
}
