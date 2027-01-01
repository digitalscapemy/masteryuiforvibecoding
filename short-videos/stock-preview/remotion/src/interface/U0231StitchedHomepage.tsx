import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const box = (x: number, y: number, w: number, h: number, s = 26) => { const p: number[][] = []; const sd = (a: number[], b: number[]) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / s); for (let i = 0; i < n; i++) p.push([lerp(a[0], b[0], (i + 0.12) / n), lerp(a[1], b[1], (i + 0.12) / n), lerp(a[0], b[0], (i + 0.82) / n), lerp(a[1], b[1], (i + 0.82) / n)]); }; sd([x, y], [x + w, y]); sd([x + w, y], [x + w, y + h]); sd([x + w, y + h], [x, y + h]); sd([x, y + h], [x, y]); return p; };
const fil = (x: number, y: number, w: number, h: number) => { const p: number[][] = []; for (let i = 0; i < w / 11; i++) p.push(i % 2 ? [x + i * 11, y + h, x + i * 11 + 5, y] : [x + i * 11, y, x + i * 11 + 5, y + h]); return p; };
const R = [[box(260, 380, 1160, 590, 30), '#fff3dc'], [box(260, 380, 1160, 70, 30), '#fff3dc'], [fil(300, 402, 110, 26), '#e8503f'], [fil(1210, 402, 170, 26), '#f2b84b'], [fil(310, 510, 380, 34), '#fff3dc'], [fil(310, 570, 260, 34), '#fff3dc'], [fil(310, 650, 170, 54), '#e8503f'], [box(800, 500, 560, 210), '#f2b84b'], [[...Array(20)].map((_, i) => i < 10 ? [830 + i * 26, 690 - i * 15, 850 + i * 26, 679 - i * 15] : [830 + i * 26, 555 + (i - 10) * 14, 850 + i * 26, 565 + (i - 10) * 14]), '#9fd3c7'], [box(310, 770, 310, 150), '#9fd3c7'], [box(690, 770, 310, 150), '#e8503f'], [box(1060, 770, 310, 150), '#9fd3c7'], [fil(350, 810, 220, 24), '#fff3dc'], [fil(730, 810, 220, 24), '#fff3dc'], [fil(1100, 810, 220, 24), '#fff3dc']] as any[];
const ST = R.flatMap(([p, c]: any) => p.map((q: number[]) => [...q, c])), N = ST.length;
const art = (t: number) => {
const m = mod(t), g = m < 0.72 ? m / 0.72 * N : N, un = seg(m, 0.9, 0.99), i = Math.min(N - 1, Math.floor(g)), q = ST[i], Av = (v: number) => { let X = 0, Y = 0, n = 0; for (let j = -7; j <= 7; j++) { const z = cl(v + j, 0, N - 1.001), a = Math.floor(z), b = z - a, A = ST[a], E = ST[a + 1]; X += lerp((A[0] + A[2]) / 2, (E[0] + E[2]) / 2, b); Y += lerp((A[1] + A[3]) / 2, (E[1] + E[3]) / 2, b); n++; } return [X / n, Y / n]; }, rt = seg(m, 0.76, 0.99), P0 = Av(m < 0.72 ? g : N), P1 = Av(0), up = Math.max(0.5 - 0.5 * Math.cos(TAU * t * 50), Math.sin(Math.PI * rt)), nx = lerp(P0[0], P1[0], rt), ny = lerp(P0[1], P1[1], rt) - up * 40;
return <><defs><pattern id="dn" width={8} height={8} patternUnits="userSpaceOnUse"><rect width={8} height={8} fill="#274a7a" /><path d="M0 8L8 0M-2 2L2 -2M6 10L10 6" stroke="#4a73a8" strokeWidth={2} /></pattern><RG id="v" r={0.75} c={['rgba(255,255,255,.12)', 'rgba(0,0,0,0)', 'rgba(5,15,40,.55)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#dn)" /><B x={0} y={0} w={W} h={H} f="url(#v)" />
{[150, 172].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#e0963a" strokeWidth={7} strokeDasharray="30 12" strokeLinecap="round" />)}<path d="M0 161H1920" stroke="#16305a" strokeWidth={4} opacity={0.6} />
<g strokeLinecap="round" opacity={1 - un}>{ST.slice(0, Math.floor(g)).map((s: any, j: number) => <g key={j}><path d={`M${s[0] + 2} ${s[1] + 4}L${s[2] + 2} ${s[3] + 4}`} stroke="#0c1f40" strokeWidth={8} opacity={0.5} /><path d={`M${s[0]} ${s[1]}L${s[2]} ${s[3]}`} stroke={s[4]} strokeWidth={8} /></g>)}</g>
{m < 0.74 && <path d={`M${q[2]} ${q[3]}Q${nx + 120} ${ny - 200} ${nx + 92} ${ny - 166}`} fill="none" stroke={q[4]} strokeWidth={6} strokeLinecap="round" />}
<g transform={`translate(${nx} ${ny}) rotate(-28)`}><path d={`M${4 + up * 20} ${10 + up * 20}L${34 + up * 20} ${-180 + up * 10}`} stroke="#0c1f40" strokeWidth={12} opacity={0.3} strokeLinecap="round" /><path d="M0 0L-8 -40V-196Q0 -214 8 -196V-40Z" fill="#dfe6ee" stroke="#8796a8" strokeWidth={2} /><path d="M0 -196V-172" stroke="#274a7a" strokeWidth={5} strokeLinecap="round" /></g></>;
};

export const U0231StitchedHomepage = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.7) % 1)}</svg>;
