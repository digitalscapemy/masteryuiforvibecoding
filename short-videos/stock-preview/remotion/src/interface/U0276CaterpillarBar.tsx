import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const g = hold(t, 0.03, 0.74, 0.88, 0.99), n = 3 + g * 9, hx = lerp(560, 1620, g), wv = (i: number) => Math.max(0, Math.sin(TAU * (t * 9 - i * 0.16))), Y = 700, C = ['#7fca4a', '#ffa53d'];
return <><B x={0} y={0} w={W} h={H} f="#e9f7d8" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={i * 330} cy={-60 + (i % 2) * 60} r={230} fill={['#d5efb8', '#c4e7a0'][i % 2]} />)}<path d="M-20 790C300 740 700 800 1100 768S1700 800 1940 760V816C1700 850 1400 812 1100 822S300 800 -20 846Z" fill="#9a6a42" /><path d="M-20 798C300 750 700 808 1100 778S1700 808 1940 768" stroke="#c08f62" strokeWidth={11} fill="none" />
{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => <circle key={i} cx={300 + i * 132} cy={812} r={13} fill={hx > 300 + i * 132 + 60 ? '#ffd24a' : '#6e4829'} />)}{[[190, 820, 1], [690, 840, -1], [1180, 830, 1], [1720, 820, -1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${4 * wave(t, 1, i / 4)})`}><path d={`M0 0Q${30 * s} 60 ${70 * s} 90`} stroke="#7a5232" strokeWidth={12} fill="none" /><path d={`M${60 * s} 80C${60 * s} 180 ${170 * s} 210 ${250 * s} 190C${240 * s} 100 ${150 * s} 60 ${60 * s} 80Z`} fill={i % 2 ? '#58ad4f' : '#6fc060'} /><path d={`M${66 * s} 86Q${150 * s} 110 ${236 * s} 184`} stroke="#d5f0b8" strokeWidth={6} fill="none" /></g>)}
{Array.from({length: 13}, (_, k) => 12 - k).map((i) => { const s = cl(n - i), x = hx - 62 - i * 84 - 0, y = Y - 44 * wv(i) + (1 - s) * 30; return s > 0.02 && i > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[-20, 20].map((q) => <path key={q} d={`M${q} 50v${30 + 44 * wv(i) * 0}`} stroke="#5d3b22" strokeWidth={13} strokeLinecap="round" />)}<circle r={63} fill={sh(C[i % 2], -0.16)} /><circle cy={-4} r={59} fill={C[i % 2]} /><circle cx={-16} cy={-26} r={15} fill="#fff" opacity={0.35} /><circle cy={6} r={17} fill={sh(C[(i + 1) % 2], 0.1)} /></g>; })}
<g transform={`translate(${hx} ${Y - 30 - 20 * wv(0)}) rotate(${4 * wave(t, 9)})`}><path d="M-26 -76Q-50 -130 -76 -146M30 -76Q46 -134 76 -150" stroke="#5d3b22" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={-78} cy={-150} r={17} fill="#ff6a4a" /><circle cx={78} cy={-154} r={17} fill="#ff6a4a" /><circle r={92} fill="#5fae34" /><circle cy={-5} r={87} fill="#8fd857" /><circle cx={-28} cy={-14} r={25} fill="#fff" /><circle cx={40} cy={-14} r={25} fill="#fff" /><circle cx={-20} cy={-12} r={13} fill="#3a2412" /><circle cx={48} cy={-12} r={13} fill="#3a2412" /><path d="M-10 32Q14 56 40 30" stroke="#3a2412" strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={-54} cy={24} r={14} fill="#ffb199" /><circle cx={72} cy={22} r={12} fill="#ffb199" /></g></>;
};

export const U0276CaterpillarBar = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
