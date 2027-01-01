import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const art = (t: number) => {
const Up = ({x, y, w, h, r, k = 1}: any) => <><Sf x={x} y={y} w={w} h={h} r={r} d={34 * k} dy={26 * k} o={0.3} c="#8a9ab0" /><Sf x={x} y={y} w={w} h={h} r={r} d={24 * k} dy={-20 * k} o={1} c="#ffffff" /><B x={x} y={y} w={w} h={h} r={r} f="url(#u)" /></>, In = ({x, y, w, h, r}: any) => <><B x={x} y={y} w={w} h={h} r={r} f="url(#d)" /><B x={x + 4} y={y + 5} w={w - 7} h={h - 8} r={r} f="#e7ebf1" /></>, A = '#3cc9a2';
const Kn = ({x, y, r, k}: any) => { const a = -0.6 + 0.7 * k; return <g><path d={arc(x, y, r + 40, -0.6, 0.1)} stroke="#d5dbe5" strokeWidth={13} strokeLinecap="round" fill="none" /><path d={arc(x, y, r + 40, -0.6, a)} stroke={A} strokeWidth={13} strokeLinecap="round" fill="none" /><Up x={x - r} y={y - r} w={2 * r} h={2 * r} r={r} /><circle cx={x} cy={y} r={r * 0.8} fill="url(#d)" /><circle cx={x} cy={y} r={r * 0.77} fill="url(#u)" /><g transform={`rotate(${a * 360} ${x} ${y})`}><B x={x + r * 0.42} y={y - 6} w={r * 0.28} h={12} r={6} f={A} /></g></g>; };
return <><defs><LG id="u" x2={1} c={['#fdfeff', '#e2e7ef']} /><LG id="d" x2={1} c={['#c9d1dd', '#ffffff']} /><LG id="bg" x2={1} c={['#f1f4f8', '#e1e6ee']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><g transform="translate(0 250) skewY(-4)"><Up x={250} y={200} w={1420} h={600} r={70} k={1.5} />
<Kn x={490} y={480} r={130} k={0.5 + 0.45 * wave(t, 1)} /><Kn x={860} y={400} r={74} k={0.5 + 0.45 * wave(t, 2, 0.2)} /><Kn x={860} y={650} r={74} k={0.5 + 0.45 * wave(t, 1, 0.55)} />
{[0, 1, 2, 3].map((i) => { const k = 0.5 + 0.42 * wave(t, 1 + i % 2, i * 0.27), x = 1060 + i * 100; return <g key={i}><In x={x} y={290} w={30} h={430} r={15} /><B x={x + 6} y={714 - 410 * k} w={18} h={410 * k} r={9} f={A} opacity={0.85} /><Up x={x - 20} y={300 + 400 * (1 - k) - 22} w={70} h={44} r={20} k={0.5} /><B x={x + 2} y={300 + 400 * (1 - k) - 3} w={26} h={6} r={3} f="#b8c2d0" /></g>; })}
{[0, 1, 2].map((i) => { const on = hold(t, 0.1 + i * 0.2, 0.15 + i * 0.2, 0.55 + i * 0.13, 0.6 + i * 0.13), y = 310 + i * 150; return <g key={i}><B x={1478} y={y} w={140} h={74} r={37} f={mix('#d5dbe5', A, on)} /><Up x={1484 + 66 * on} y={y + 6} w={62} h={62} r={31} k={0.35} /></g>; })}<B x={330} y={690} w={320} h={16} r={8} f="#c3ccd9" /><B x={390} y={724} w={200} h={12} r={6} f="#d5dbe5" /></g></>;
};

export const U0302SoftKnobPanel = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
