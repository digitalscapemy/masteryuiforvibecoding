import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;

const art = (t: number) => {
const L = [[560, 90, '#f2b9a0', 0, 1], [660, 110, '#8fc4a0', 0.3, 2], [780, 120, '#4f9f7c', 0.6, 1], [910, 90, '#276a58', 0.85, 2]] as any[], K = (j: number) => { const [y, a, , p, f] = L[j]; return [0, 1, 2, 3, 4].map((i) => [i * 480, y + a * 0.9 * Math.sin(i * 1.9 + j * 2.1 + 0) + a * 0.75 * Math.sin(TAU * (t * f + p + i * 0.21)), 170 + 50 * Math.sin(TAU * (t + i * 0.3 + p)), (i % 2 ? -1 : 1) * 60 * Math.sin(TAU * (t * f + p + i * 0.17))]); }, D = (P: number[][]) => `M${P[0][0]} ${P[0][1]}` + P.slice(1).map((b, i) => `C${P[i][0] + P[i][2]} ${P[i][1] + P[i][3]} ${b[0] - b[2]} ${b[1] - b[3]} ${b[0]} ${b[1]}`).join('');
return <><defs><LG id="bg" c={['#fde6d3', '#ffd0b8', '#ffc0a6']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={1380} cy={430} r={120} fill="#fff3e0" /><circle cx={1380} cy={430} r={180} fill="#fff3e0" opacity={0.3} />
{L.map(([, , c], j) => { const P = K(j), d = D(P), ed = j === 2; return <g key={j}><path d={d + 'V1090H0Z'} fill={c} /><path d={d} fill="none" stroke={sh(c, 0.25)} strokeWidth={7} opacity={0.6} />{j === 1 && [1, 3].map((i) => <g key={i} transform={`translate(${P[i][0]} ${P[i][1] + 10}) rotate(${Math.atan2(P[i][3], P[i][2]) * 57.3 * 0.4})`}><B x={-6} y={-70} w={12} h={72} f="#6b4a30" /><path d="M0 -180L44 -56H-44Z" fill="#3f8a68" /><path d="M0 -180L44 -56H0Z" fill="#2f7356" /></g>)}{ed && <><path d={d} fill="none" stroke="#fff" strokeWidth={8} />{P.map(([x, y, a, b], i) => i > 0 && i < 4 && <g key={i}><path d={`M${x - a} ${y - b}L${x + a} ${y + b}`} stroke="#ff5a4a" strokeWidth={6} />{[-1, 1].map((q) => <circle key={q} cx={x + q * a} cy={y + q * b} r={17} fill="#fff" stroke="#ff5a4a" strokeWidth={8} />)}<B x={x - 18} y={y - 18} w={36} h={36} r={6} f="#fff" stroke="#1d5f8a" strokeWidth={8} /></g>)}<Cur x={P[2][0] + P[2][2] + 4} y={P[2][1] + P[2][3] + 6} s={1.1} k="#1d2b3a" f="#fff" /></>}</g>; })}</>;
};

export const U0383HandleTheHills = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
