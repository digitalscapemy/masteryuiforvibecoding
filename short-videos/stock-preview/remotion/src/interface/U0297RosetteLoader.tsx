import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const wedge = (x: number, y: number, r0: number, r1: number, a: number, b: number) => arc(x, y, r1, a, b) + 'L' + arc(x, y, r0, b, a).slice(1) + 'Z';
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const cx = 640, cy = 520, N = 12, L = {stroke: '#15121a', strokeWidth: 11, strokeLinejoin: 'round'} as any, on = (i: number) => { const p = mod(t * 2 - i / N); return 0.16 + 0.84 * (p < 0.62 ? 1 - 0.1 * (p / 0.62) : 1 - es((p - 0.62) / 0.3)) * es(p / 0.05); }, C1 = ['#e0213f', '#2456e0', '#f2a516'], C2 = ['#2f7bff', '#ffc53a', '#ff5a6e'], C3 = ['#12a08a', '#8a3be0', '#1f8fd6'];
return <><defs><LG id="bg" c={['#2b2733', '#1b1822']} x2={1} /><RG id="gl" c={['rgba(255,220,150,.5)', 'rgba(140,110,255,.16)', 'rgba(60,40,120,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{Array.from({length: 12}, (_, r) => Array.from({length: 11}, (_, i) => <B key={r + '-' + i} x={i * 190 - (r % 2) * 95} y={r * 92} w={184} h={86} r={5} f={['#38333f', '#332e3a', '#3d3845'][(i * 3 + r) % 3]} />))}<circle cx={cx} cy={cy} r={700} fill="url(#gl)" />
{Array.from({length: N}, (_, i) => { const a = (i + 0.5) / N, k = on(i), sx = 1060 + 240 * (i % 4) + 40 * Math.sin(i), q = pol(cx, cy, 250, a); return <polygon key={i} points={pts([[q[0] - 20, q[1]], [q[0] + 20, q[1]], [q[0] + 1000, q[1] * 0.35 + 820], [q[0] + 800, q[1] * 0.35 + 820]])} fill={C1[i % 3]} opacity={0.07 * k} />; })}<circle cx={cx} cy={cy} r={462} fill="#57505f" /><circle cx={cx} cy={cy} r={462} fill="none" stroke="#6f6778" strokeWidth={8} /><circle cx={cx} cy={cy} r={424} fill="#15121a" />
{Array.from({length: N}, (_, i) => { const a = i / N, b = (i + 1) / N, m = a + 0.5 / N, k = on(i), c = (h: string, e = 0) => sh(mix('#1d1826', h, k), 0.18 * k * e), p = (r: number, q: number) => pol(cx, cy, r, q); return <g key={i}><path d={wedge(cx, cy, 340, 412, a, b)} fill={c(C2[i % 3], 1)} {...L} /><circle cx={p(376, m)[0]} cy={p(376, m)[1]} r={23} fill={c('#fff2c2', 1)} {...L} strokeWidth={8} /><path d={`M${p(120, m)}C${p(200, a + 0.004)} ${p(300, a + 0.004)} ${p(340, m)}C${p(300, b - 0.004)} ${p(200, b - 0.004)} ${p(120, m)}Z`} fill={c(C1[i % 3], 1)} {...L} /><path d={`M${p(340, a)}L${p(340, m)}C${p(300, a + 0.01)} ${p(230, a + 0.02)} ${p(214, a)}C${p(230, a - 0.02)} ${p(300, a - 0.01)} ${p(340, a - 0.5 / N)}Z`} fill={c(C3[i % 3], 0.6)} {...L} /><path d={`M${p(170, m)}L${p(300, m)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.35 * k} /></g>; })}
<circle cx={cx} cy={cy} r={120} fill="#f2a516" {...L} />{Array.from({length: 8}, (_, i) => <path key={i} d={wedge(cx, cy, 46, 114, i / 8, (i + 1) / 8)} fill={sh(['#ffc53a', '#ff7a4a'][i % 2], 0.15 * wave(t, 2, i / 8))} {...L} strokeWidth={8} />)}<circle cx={cx} cy={cy} r={46} fill="#fff2c2" {...L} strokeWidth={9} /></>;
};

export const U0297RosetteLoader = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
