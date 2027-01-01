import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const iso = (o: number[], s: number, x: number, y: number, z = 0): [number, number] => [o[0] + (x - y) * 0.866 * s, o[1] + (x + y) * 0.5 * s - z * s];
const mt = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} ${-0.866 * s} ${0.5 * s} ${p[0]} ${p[1]})`; };
const ml = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} 0 ${s} ${p[0]} ${p[1]})`; };
const Bx = ({o, s = 1, x, y, z = 0, w, d, h, f, l, r, ...p}: any) => { const q = (a: number, b: number, c: number) => iso(o, s, a, b, c); return <g {...p}><polygon points={pts([q(x, y + d, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x, y + d, z)])} fill={l ?? sh(f, -0.16)} /><polygon points={pts([q(x + w, y + d, z + h), q(x + w, y, z + h), q(x + w, y, z), q(x + w, y + d, z)])} fill={r ?? sh(f, -0.34)} /><polygon points={pts([q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)])} fill={f} /></g>; };

const art = (t: number) => {
const o = [470, 760], s = 1.5, N = 6, hs = [300, 236, 180, 132, 90, 54], ds = [92, 80, 70, 60, 52, 46], xs = ds.reduce((a, d) => [...a, a[a.length - 1] + d], [-130]), u = mod(t) * 7, j = Math.floor(u), f = u - j, cx = (i: number) => i < 0 ? xs[0] - 120 : i >= N ? xs[6] + 90 : xs[i] + ds[i] / 2, ht = (i: number) => i < 0 ? 560 : i >= N ? 0 : hs[i], i0 = j - 1, bx = lerp(cx(i0), cx(i0 + 1), f), bz = lerp(ht(i0), ht(i0 + 1), i0 < 0 ? f * f : f) + (i0 < 0 ? 0 : 100 * Math.sin(Math.PI * f) * (1 - f * 0.35)), al = i0 < 0 ? cl(f * 4) : i0 + 1 >= N ? 1 - es((f - 0.72) / 0.28) : 1, b = iso(o, s, bx, 0, bz + 24), hit = (i: number) => (i === i0 ? 1 - es(f / 0.45) : 0), C = ['#6a3be8', '#7a4cf0', '#8a5ff5', '#9a74f8', '#ab8bfa', '#bda3fc'];
return <><defs><LG id="bg" x2={1} c={['#ffd84a', '#ffc21f']} /><RG id="ba" x={0.35} y={0.28} r={0.8} c={['#ffffff', '#ff8a6b', '#e0442f']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={740} cy={640} r={120 + i * 110} fill="none" stroke="#fff" strokeWidth={5} opacity={0.18} />)}<Bx o={o} s={s} x={-170} y={-130} z={-26} w={620} d={260} h={26} f="#fff1b8" l="#f0b81f" r="#d99a0c" />
{[0, 1, 2, 3, 4, 5].map((i) => { const k = hit(i), h = hs[i] - 7 * k, L = 190; return <g key={i}><Bx o={o} s={s} x={xs[i]} y={-95} z={0} w={ds[i] + 0.5} d={L} h={h} f={mix(C[i], '#ffffff', 0.45 * k)} l={sh(C[i], -0.15)} r={sh(C[i], -0.38)} /><g transform={mt(o, s, xs[i], -95, h + 0.5)}><B x={ds[i] * 0.3} y={18} w={ds[i] * 0.4} h={L - 36} r={5} f="#fff" opacity={0.92} /></g><g transform={ml(o, s, xs[i], 95, h)}><B x={10} y={12} w={ds[i] - 20} h={Math.max(6, ds[i] * 0.16)} r={4} f="#fff" opacity={0.8} /><B x={10} y={18 + ds[i] * 0.2} w={(ds[i] - 20) * 0.6} h={5} r={2} f="#fff" opacity={0.45} /></g></g>; })}
{(() => { const g = iso(o, s, bx, 0, i0 < 0 ? hs[0] : lerp(ht(i0), ht(i0 + 1), f > 0.5 ? 1 : 0)); return <ellipse cx={g[0]} cy={g[1]} rx={24} ry={12} fill="#2a0f7a" opacity={0.35 * al} />; })()}<g opacity={al} transform={`translate(${b[0]} ${b[1]}) scale(${1 + 0.16 * hit(i0)} ${1 - 0.2 * hit(i0)})`}><circle r={37} fill="url(#ba)" /><ellipse cx={-12} cy={-15} rx={11} ry={7} fill="#fff" opacity={0.9} /></g></>;
};

export const U0368TypeScaleStairs = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
