import {H, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const ST = [[260, 9, 0, 34], [420, 11, 0.05, 44], [590, 7, 0.1, 36], [760, 10, 0.02, 40]], Sg = 92;
return <><defs><LG id="bg" c={['#e9dfc2', '#cfdcc0', '#8fb5a5']} /><LG id="mi" c={['rgba(239,233,212,0)', 'rgba(239,233,212,.9)', 'rgba(239,233,212,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={1440} cy={270} r={120} fill="#d9583f" /><path d="M820 720L1060 420L1180 540L1400 330L1640 620L1780 520L1920 640V1080H820Z" fill="#5d8c94" /><path d="M1400 330L1330 400L1384 420L1420 396L1470 424Z" fill="#efe9d4" /><path d="M0 800Q300 640 640 740T1240 700T1920 780V1080H0Z" fill="#2f5f76" />{[0, 1, 2].map((i) => <ellipse key={i} cx={500 + i * 560 + 60 * wave(t, 1, i / 3)} cy={700 + i * 60} rx={760} ry={90} fill="url(#mi)" />)}<path d="M0 940Q480 880 960 930T1920 910V1080H0Z" fill="#1d3f5c" />
{Array.from({length: 9}, (_, i) => <path key={i} d={`M${1000 + (i * 97) % 900} ${870 + (i * 31) % 50}q50 -16 100 0t100 0`} stroke="#efe9d4" strokeWidth={4} fill="none" opacity={0.4} />)}
{ST.map(([x, N, d, w], s) => { const g = hold(t, 0.04 + d, 0.6 + d, 0.82, 0.98) * N, sw = (y: number) => (y / 900) ** 2 * 34 * wave(t, 1, s / 4); return <g key={s}>{Array.from({length: N}, (_, i) => { const k = cl(g - i), y0 = 960 - i * Sg, x1 = x + sw(i * Sg), x2 = x + sw((i + k) * Sg), h = Sg * k, W2 = w * (1 - i * 0.035); return k > 0 && <g key={i}><path d={`M${x1 - W2 / 2} ${y0}L${x2 - W2 / 2 * 0.96} ${y0 - h + 5}H${x2 + W2 / 2 * 0.96}L${x1 + W2 / 2} ${y0}Z`} fill={['#4f8f52', '#5f9f58', '#3f7d4c', '#6aa85c'][s]} stroke="#1d3f34" strokeWidth={4} /><path d={`M${x1 - W2 / 4} ${y0 - 8}L${x2 - W2 / 4} ${y0 - h + 12}`} stroke="#b9d79a" strokeWidth={5} opacity={0.8} /><B x={x1 - W2 / 2 - 4} y={y0 - 7} w={W2 + 8} h={11} r={5} f="#d9e3b0" stroke="#1d3f34" strokeWidth={3} />
{i > 1 && k >= 1 && g - i > 1 && [0, 1, 2].map((q) => { const sd = i % 2 ? 1 : -1, z = back(cl((g - i - 1) * 1.4)); return <path key={q} d="M0 0C40 -22 110 -18 150 14C100 20 40 22 0 0Z" fill={['#3f7d4c', '#5f9f58', '#2f6a45'][q]} stroke="#1d3f34" strokeWidth={2.5} transform={`translate(${x1 + sd * W2 / 2} ${y0 - 4}) scale(${sd * z} ${z}) rotate(${-34 + q * 34 + 5 * wave(t, 2, q / 3 + i / 7)})`} />; })}</g>; })}</g>; })}
<g>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M60 ${940 - i * 120}h${i % 2 ? 34 : 60}`} stroke="#1d3f5c" strokeWidth={6} strokeLinecap="round" />)}<path d="M60 940V220" stroke="#1d3f5c" strokeWidth={6} strokeLinecap="round" /></g></>;
};

export const U0277BambooMeter = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.45) % 1)}</svg>;
