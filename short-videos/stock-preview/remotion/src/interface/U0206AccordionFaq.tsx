import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const pop = (t: number, a: number, b: number, w = 0.05) => { const m = mod(t); return m < b ? back((m - a) / w) * (m > a ? 1 : 0) : 1 - es((m - b) / w); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };
const loopc = (c: string[], k: number) => ramp([...c, c[0]], mod(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const art = (t: number) => {
const N = 5, op = (i: number) => pop(mod(t - i / N + 0.02), 0.02, 0.19, 0.07), hs = Array.from({length: N}, (_, i) => 96 + 190 * cl(op(i), 0, 1.06)); let y = 108 + (1080 - 216 - (hs.reduce((a, b) => a + b, 0) + 4 * 30)) / 2; const ac = ['#3f8cff', '#7a6bff', '#26b7a6', '#ff8a5c', '#e85f9a'];
return <><defs><LG id="bg" c={['#edf1f7', '#dde3ec']} x2={1} /><LG id="p" c={['#f4f7fb', '#e2e7ef']} x2={1} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={300} cy={540} r={170} fill="url(#p)" /><Sf x={130} y={370} w={340} h={340} r={170} d={60} dy={30} o={0.16} c="#7d8da8" /><Sf x={130} y={370} w={340} h={340} r={170} d={40} dy={-26} o={0.9} c="#ffffff" /><circle cx={300} cy={540} r={170} fill="url(#p)" /><circle cx={300} cy={540} r={120} fill="none" stroke="#d3dae5" strokeWidth={16} />{hs.map((h, i) => <path key={i} d={arc(300, 540, 120, i / N - 0.25 + 0.02, i / N - 0.25 + 0.02 + 0.16 * cl((h - 96) / 190) + 0.0001)} fill="none" stroke={ac[i]} strokeWidth={16} strokeLinecap="round" />)}<path d="M262 516Q300 470 338 516Q352 552 300 572V590" fill="none" stroke="#9aa8be" strokeWidth={0} /><circle cx={300} cy={540} r={34} fill={loopc(ac, t - 0.05)} />
{hs.map((h, i) => { const Y = y; y += h + 30; const k = cl((h - 96) / 190); return <g key={i}><Sf x={760} y={Y} w={1000} h={h} r={38} d={34} dy={20} o={0.2} c="#7d8da8" /><Sf x={760} y={Y} w={1000} h={h} r={38} d={22} dy={-18} o={0.95} c="#ffffff" /><B x={760} y={Y} w={1000} h={h} r={38} f="url(#p)" /><circle cx={816} cy={Y + 48} r={15} fill={mix('#c5cedb', ac[i], k)} /><B x={856} y={Y + 40} w={[420, 350, 470, 380, 440][i]} h={16} r={8} f={mix('#a9b5c8', '#4a5670', k)} /><g transform={`translate(1700 ${Y + 48}) rotate(${180 * k})`}><circle r={26} fill="#e6ebf2" /><path d="M-10 -5L0 6L10 -5" fill="none" stroke={mix('#8a98b0', ac[i], k)} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>{k > 0.02 && <g opacity={seg(k, 0.5, 0.95)}><Ln x={856} y={Y + 104} w={700} n={4} g={38} h={12} f="#c3ccd9" k={i} /></g>}</g>; })}</>;
};

export const U0206AccordionFaq = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
