import {H, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const T: any[] = []; const gr = (x: number, y: number, a: number, L: number, d: number, s: number, i: number) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; T.push([x, y, x2, y2, d, s, i, a]); if (d < 4) { const n = d === 0 ? 3 : 2; for (let k = 0; k < n; k++) gr(x2, y2, a + (k - (n - 1) / 2) * (d === 0 ? 0.72 : 0.62) + (i % 3 - 1) * 0.05, L * 0.74, d + 1, s + 1, i * 3 + k); } }; gr(1270, 900, -Math.PI / 2, 250, 0, 0, 1);
const art = (t: number) => {
const g = hold(t, 0.02, 0.42, 0.82, 0.98) * 5.6;
return <><defs><RG id="bg" c={['#fbf3dd', '#efe0ba', '#d9c391']} r={0.75} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><B x={44} y={44} w={1832} h={992} stroke="#6b5430" strokeWidth={4} /><B x={58} y={58} w={1804} h={964} stroke="#6b5430" strokeWidth={1.5} />
{Array.from({length: 46}, (_, i) => <path key={i} d={`M${800 + (i * 61) % 950} ${906 + (i * 17) % 70}h${40 + (i * 29) % 90}`} stroke="#6b5430" strokeWidth={2.4} opacity={0.6} />)}<path d="M720 902Q1000 880 1270 896T1800 900" fill="none" stroke="#6b5430" strokeWidth={4} />
{Array.from({length: 7}, (_, i) => <path key={i} d={`M1270 890Q${1270 + (i - 3) * 50} 930 ${1270 + (i - 3) * 110} ${950 + (i % 2) * 16}`} fill="none" stroke="#4a3a1e" strokeWidth={9 - Math.abs(i - 3)} strokeLinecap="round" />)}
{T.map(([x, y, x2, y2, d, s], i) => { const k = es(g - s + 0.2), sw = (v: number) => (900 - v) * 0.012 * wave(t, 1, v / 1400); return k > 0 && <g key={i}><path d={`M${x + sw(y)} ${y}L${lerp(x + sw(y), x2 + sw(y2), k)} ${lerp(y, y2, k)}`} stroke="#4a3a1e" strokeWidth={[46, 24, 13, 8, 5][d]} strokeLinecap="round" />{d < 2 && [0, 1, 2].map((h) => <path key={h} d={`M${x + sw(y) + (h - 1) * [11, 6][d]} ${y - 8}L${lerp(x + sw(y), x2 + sw(y2), k) + (h - 1) * [9, 5][d]} ${lerp(y, y2, k) + 8}`} stroke="#c9ad74" strokeWidth={2.5} strokeDasharray="22 9" />)}</g>; })}
{T.filter((q) => q[4] >= 2).map(([, , x, y, d, s, i, a], n) => { const k = back(cl((g - s - 0.3 - (n % 4) * 0.1) * 1.8)) * (g - s > 0.3 + (n % 4) * 0.1 ? 1 : 0), z = d === 2 ? 1.25 : d === 3 ? 1 : 0.9, sw = (900 - y) * 0.012 * wave(t, 1, y / 1400), c = ['#6f8f4a', '#8aa65c', '#56773a'][n % 3]; return (d !== 3 || n % 2 === 0) && k > 0.02 && <g key={n} transform={`translate(${x + sw} ${y}) rotate(${(a * 180 / Math.PI + 90) * 0.4 + 5 * wave(t, 2, n / 9)}) scale(${k * z})`}><B x={-30} y={-72} w={60} h={76} r={4} f="#fffaf0" stroke="#4a3a1e" strokeWidth={3} /><B x={-30} y={-72} w={60} h={14} f={c} stroke="#4a3a1e" strokeWidth={3} /><B x={-20} y={-50} w={40} h={20} f={c} opacity={0.55} /><path d="M-20 -20H20M-20 -10H8" stroke="#4a3a1e" strokeWidth={3} /></g>; })}</>;
};

export const U0214SitemapOak = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.55) % 1)}</svg>;
