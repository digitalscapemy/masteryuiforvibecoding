import {H, pulse, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const Q0 = [[-260, -260], [0, -260], [260, -260], [260, 0], [260, 260], [0, 260], [-260, 260], [-260, 0]], Q1 = [[-84, -236], [0, -292], [84, -236], [150, 20], [236, 190], [0, 190], [-236, 190], [-150, 20]];
const art = (t: number) => {
const k = hold(t, 0.06, 0.38, 0.66, 0.94), e1 = cl(k * 1.5), e2 = es(cl((k - 0.55) / 0.45)), P = Q0.map((p, i) => { const d = es(cl(k * 1.5 - (i % 4) * 0.12)), z = Math.sin(Math.PI * d) * 46; return [lerp(p[0], Q1[i][0], d), lerp(p[1], Q1[i][1], d) - z * (i % 2 ? 1 : -0.4)]; }), ctr = [0, lerp(0, -40, es(e1)) + 30 * Math.sin(Math.PI * e1)], sh0 = [0.1, -0.02, -0.16, -0.26, -0.12, 0.02, 0.14, 0.2], rg = 9 * e2 * wave(t, 8) * pulse(t, 0.52, 0.1), lift = 40 * Math.sin(Math.PI * k);
const T = (a: number[], b: number[], f: string, i: any) => <polygon key={i} points={pts([a, b, ctr])} fill={f} stroke={f} strokeWidth={1.5} strokeLinejoin="round" />;
return <><defs><LG id="bg" c={['#fbfaf8', '#ebe6e0']} x2={1} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><g transform={`translate(1250 560) rotate(${lerp(-12, 0, e1) + rg} ) scale(1.2)`}><g transform={`translate(${20 + lift * 0.6} ${34 + lift})`} opacity={0.5}>{[1.05, 1, 0.95].map((s) => <polygon key={s} points={pts(P)} fill="#5a2a22" opacity={0.14} transform={`scale(${s})`} />)}</g>
<g transform={`translate(0 ${190 + 26}) scale(${e2})`}><polygon points="-46,-30 46,-30 30,26 0,44 -30,26" fill="#b81f22" /><polygon points="-46,-30 0,-30 0,44 -30,26" fill="#e0393a" /></g>{P.map((a, i) => T(a, P[(i + 1) % 8], sh(mix('#ef4a46', '#e33a39', e1), sh0[i] * (0.25 + 0.75 * e1)), i))}{P.map((a, i) => <path key={i} d={`M${a}L${ctr}`} stroke="#fff" strokeWidth={2} opacity={0.28} />)}
<g opacity={e2}><polygon points={pts([[-30, -278], [0, -330], [30, -278], [0, -256]])} fill="#c92628" /><polygon points={pts([[-30, -278], [0, -330], [0, -256]])} fill="#f26a62" /><polygon points={pts([[-236, 190], [236, 190], [206, 146], [-206, 146]])} fill="#fff" opacity={0.92} /><polygon points={pts([[0, 190], [236, 190], [206, 146], [0, 146]])} fill="#e8dfd8" opacity={0.92} /></g></g>
{[0, 1].map((s) => [0, 1].map((i) => <path key={s + '' + i} d={arc(1250, 420, 330 + i * 60, s ? 0.42 : -0.08, s ? 0.58 : 0.08)} stroke="#e33a39" strokeWidth={13} strokeLinecap="round" fill="none" opacity={e2 * pulse(t, 0.52, 0.09) * (0.4 + 0.6 * pulse(t * 8, i * 0.3, 0.25))} />))}</>;
};

export const U0299FoldedAlert = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
