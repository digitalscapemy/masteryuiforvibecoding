import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const Sp = ['....RRRR....', '...RRRRRR...', '..RRRRRRRR..', '.RRRRRRRRRR.', 'RRRRRRRRRRRR', '.WWWWWWWWWW.', '.WGGWWWWGGW.', '.WGGWDDWGGW.', '.WWWWDDWWWW.', '.WWWWDDWWWW.'];
const HC = [['#e4544b', '#fff0d2'], ['#3e7bd6', '#e5f1ff'], ['#f0a030', '#fff6dc'], ['#8a5bd0', '#f2e8ff'], ['#2fa37c', '#eafbef']];
const art = (t: number) => {
const u = 12, sn = (v: number) => Math.round(v / u) * u, m = Math.floor(mod(t) * 80) / 80;
const Px = ({x, y, f, w = 1, h = 1}: any) => <rect x={x} y={y} width={w * u} height={h * u} fill={f} shapeRendering="crispEdges" />;
const House = ({x, y, i}: any) => { const a = mod(m - 0.04 - i * 0.055), k = a < 0.05 ? a / 0.05 : a > 0.9 ? 1 - (a - 0.9) / 0.05 : 1, n = Math.round(cl(k) * 10), c = HC[i % 5], lit = Math.floor(m * 16 + i * 3) % 4 !== 0; return <g>{Sp.slice(0, n).map((r, j) => r.split('').map((q, z) => q !== '.' && <Px key={j + '_' + z} x={x + z * u} y={y - n * u + j * u} f={q === 'R' ? (z > 7 ? sh(c[0], -0.18) : c[0]) : q === 'G' ? (lit ? '#ffe36b' : '#5a7fa8') : q === 'D' ? '#7a4a2c' : z > 7 ? sh(c[1], -0.1) : c[1]} />))}</g>; };
return <><B x={0} y={0} w={W} h={H} f="#7fd0f5" />{[0, 1, 2, 3].map((i) => <Px key={i} x={0} y={i * 132} w={160} h={11} f={['#5bb8ea', '#6ec5f0', '#8ad6f7', '#a5e2f9'][i]} />)}<Px x={1608} y={96} w={9} h={9} f="#fff3a6" /><Px x={1620} y={84} w={7} h={11} f="#fff3a6" /><Px x={1596} y={108} w={11} h={7} f="#fff3a6" />
{[0, 1, 2, 3].map((i) => { const x = sn(mod(i * 620 + m * 2480, 2480) - 300), y = 72 + (i % 3) * 96; return <g key={i}><Px x={x} y={y + 24} w={18} h={3} f="#fff" /><Px x={x + 36} y={y} w={9} h={5} f="#fff" /><Px x={x + 84} y={y + 12} w={7} h={4} f="#fff" /></g>; })}
{Array.from({length: 27}, (_, i) => <Px key={i} x={i * 72} y={492 - Math.round(6 * Math.sin(i * 0.8) + 4 * Math.sin(i * 1.9)) * u} w={6} h={30} f="#7cc46a" />)}<Px x={0} y={600} w={160} h={40} f="#5fb257" /><Px x={0} y={600} w={160} h={1} f="#9ade82" /><Px x={0} y={816} w={160} h={1} f="#9ade82" />
{[0, 1, 2, 3, 4, 5, 6].map((i) => <House key={i} x={84 + i * 252} y={744} i={i} />)}<Px x={0} y={744} w={160} h={6} f="#d9c38c" /><Px x={0} y={744} w={160} h={1} f="#b89c60" />
{[0, 1, 2, 3, 4, 5].map((i) => <House key={i} x={204 + i * 264} y={960} i={i + 7} />)}<Px x={0} y={960} w={160} h={10} f="#56606e" />{Array.from({length: 14}, (_, i) => <Px key={i} x={i * 144} y={1008} w={6} h={1} f="#ffe36b" />)}
{[60, 348, 612, 864, 1128, 1392, 1656, 1860].map((x, i) => <g key={x}><Px x={sn(x - 24)} y={912} w={1} h={4} f="#7a4a2c" /><Px x={sn(x - 48)} y={852} w={5} h={5} f="#2f8a4a" /><Px x={sn(x - 36)} y={828} w={3} h={2} f="#3fa35a" /><Px x={sn(x - 36)} y={864} w={1} h={1} f={i % 2 ? '#ff7a6b' : '#9ade82'} /></g>)}
{(() => { const x = sn(mod(m * 1 + 0.1) * 2400 - 240); return <g><Px x={x} y={996} w={14} h={4} f="#e4544b" /><Px x={x + 36} y={960} w={8} h={3} f="#e4544b" /><Px x={x + 48} y={972} w={3} h={2} f="#cfeaff" /><Px x={x + 96} y={972} w={2} h={2} f="#cfeaff" /><Px x={x + 24} y={1032} w={3} h={3} f="#1d2330" /><Px x={x + 108} y={1032} w={3} h={3} f="#1d2330" /></g>; })()}</>;
};

export const U0229PropertyPixels = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
