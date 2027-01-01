import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;
const iso = (o: number[], s: number, x: number, y: number, z = 0): [number, number] => [o[0] + (x - y) * 0.866 * s, o[1] + (x + y) * 0.5 * s - z * s];
const mt = (o: number[], s: number, x: number, y: number, z = 0) => { const p = iso(o, s, x, y, z); return `matrix(${0.866 * s} ${0.5 * s} ${-0.866 * s} ${0.5 * s} ${p[0]} ${p[1]})`; };
const Bx = ({o, s = 1, x, y, z = 0, w, d, h, f, l, r, ...p}: any) => { const q = (a: number, b: number, c: number) => iso(o, s, a, b, c); return <g {...p}><polygon points={pts([q(x, y + d, z + h), q(x + w, y + d, z + h), q(x + w, y + d, z), q(x, y + d, z)])} fill={l ?? sh(f, -0.16)} /><polygon points={pts([q(x + w, y + d, z + h), q(x + w, y, z + h), q(x + w, y, z), q(x + w, y + d, z)])} fill={r ?? sh(f, -0.34)} /><polygon points={pts([q(x, y, z + h), q(x + w, y, z + h), q(x + w, y + d, z + h), q(x, y + d, z + h)])} fill={f} /></g>; };

const art = (t: number) => {
const o = [1540, 590], s = 1.5, q = (x: number, y: number, z = 0) => iso(o, s, x, y, z), m = mod(t), k = m < 0.55 ? 1 - Math.pow(1 - m / 0.55, 1.7) : 1, y0 = lerp(-330, 250, k), z = Math.max(0, 190 * Math.pow(1 - cl(m / 0.34), 1.5)), out = es((m - 0.7) / 0.2), gone = out >= 1, y = y0 + 0, a = m < 0.08 ? m / 0.08 : 1;
const pl = (L: number[][], f: string, O = 1) => <polygon points={pts(L.map((p) => q(-out * 260 + p[0], y + p[1], z + 12 + (p[2] ?? 0))))} fill={f} opacity={O} />;
return <><defs><LG id="bg" c={['#0b1437', '#152454', '#0c1538']} x2={1} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 263) % 1920} cy={(i * 149) % 1080} r={1 + i % 3} fill="#8fa5ff" opacity={0.18 + 0.15 * wave(t, 2, i / 11)} />)}
<Bx o={o} s={s} x={-360} y={-230} z={-14} w={470} d={620} h={14} f="#1b2f69" /><g transform={mt(o, s, -360, -230, 0)}><B x={10} y={10} w={450} h={600} r={8} f="#22397c" />
<B x={290} y={30} w={150} h={560} r={6} f="#3a4a86" /><B x={296} y={36} w={138} h={548} r={4} stroke="#fff" strokeWidth={3} />{Array.from({length: 9}, (_, i) => <B key={i} x={361} y={60 + i * 56} w={8} h={32} f="#fff" />)}{[0, 1, 2, 3, 4].map((i) => <B key={i} x={308 + i * 24} y={548} w={14} h={30} f="#fff" />)}
<B x={30} y={40} w={170} h={20} r={10} f="#ffd257" /><Ln x={30} y={76} w={200} n={3} g={20} h={8} f="#7f95dc" /><B x={30} y={144} w={90} h={30} r={15} f="#ffd257" />{[0, 1].map((i) => <B key={i} x={30 + i * 116} y={206} w={104} h={100} r={8} f="#3a4f98" />)}<path d="M30 306L76 246L104 276L134 306Z" fill="#7f95dc" /><circle cx={200} cy={256} r={28} fill="#7f95dc" /><Ln x={30} y={336} w={210} n={5} g={22} h={8} f="#5269b5" /><B x={30} y={466} w={220} h={120} r={8} f="#2c4489" /></g>
{Array.from({length: 11}, (_, i) => [-76, 86].map((x, j) => { const p = q(x, -196 + i * 54, 0), b = pulse(t * 4, i / 11, 0.09); return <g key={i + '-' + j}><circle cx={p[0]} cy={p[1]} r={20} fill="#ffd257" opacity={0.1 + 0.3 * b} /><circle cx={p[0]} cy={p[1]} r={5 + 4 * b} fill={mix('#c99a2b', '#fff6cf', b)} /></g>; }))}
<Bx o={o} s={s} x={-350} y={240} z={0} w={90} d={90} h={46} f="#4e63b4" /><Bx o={o} s={s} x={-326} y={264} z={46} w={42} d={42} h={92} f="#6479c9" /><Bx o={o} s={s} x={-340} y={250} z={138} w={70} d={70} h={34} f="#ffd257" l="#ffe79a" r="#d9a93a" /><Bx o={o} s={s} x={-344} y={246} z={172} w={78} d={78} h={8} f="#e7edff" />
{!gone && <g opacity={a * (1 - seg(m, 0.84, 0.9))}><polygon points={pts([[-70, 0], [-6, -34], [6, -34], [80, 0], [6, 24], [0, 74], [-6, 24]].map((p) => q(-out * 260 + p[0] + z * 0.3, y + p[1], 0)))} fill="#050a1f" opacity={0.4 * (1 - z / 260)} />
{pl([[-84, -22], [-8, 24], [-8, -18], [-84, -40]], '#c9d5ff')}{pl([[84, -22], [8, 24], [8, -18], [84, -40]], '#eef2ff')}{pl([[-30, -78], [0, -58], [30, -78], [30, -88], [0, -76], [-30, -88]], '#c9d5ff')}{pl([[-9, 62], [0, 84], [9, 62], [9, -70], [0, -90], [-9, -70]], '#ffffff')}{pl([[9, 62], [0, 84, -4], [0, 60, -12], [0, -70, -8], [9, -70]], '#9fb0e6')}{pl([[0, -60, 4], [0, -88, 46], [0, -74, 46], [0, -36, 6]], '#ffd257')}{[0, 1, 2, 3].map((i) => <g key={i}>{pl([[9, 40 - i * 22, 1], [9, 32 - i * 22, 1], [9, 32 - i * 22, -5], [9, 40 - i * 22, -5]], '#22397c')}</g>)}{pl([[-5, 70, 1], [5, 70, 1], [6, 60, 2], [-6, 60, 2]], '#22397c')}</g>}
{[0, 1, 2, 3].map((i) => { const e = (m - 0.33) / 0.2 - i * 0.12, p = q([-16, 16, -22, 20][i], 20 - i * 14, 4); return e > 0 && e < 1 && <circle key={i} cx={p[0]} cy={p[1] - e * 24} r={8 + e * 34} fill="#dfe7ff" opacity={0.5 * (1 - e)} />; })}</>;
};

export const U0223LandingRunway = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
