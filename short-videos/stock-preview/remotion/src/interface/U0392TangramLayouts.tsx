import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const TRI = (a: number) => [[0, 0], [a, 0], [0, a]], R2 = Math.SQRT2, PC = [[TRI(2 * R2), '#d9503f', [2, 2, -135], [3.5, 4.5, 135]], [TRI(2 * R2), '#2f7fb8', [2, 2, 135], [3.5, 4.5, 45]], [TRI(2), '#3f9a6a', [4, 4, 180], [3.5, 2.5, 90]], [TRI(R2), '#f0b23a', [3, 1, -45], [1.5, 0.5, -45]], [TRI(R2), '#8a5fb0', [2, 2, 45], [1.5, 0.5, 135]], [[[0, 0], [R2, 0], [R2, R2], [0, R2]], '#ef8a3c', [3, 1, 45], [1.5, 0.5, 45]], [[[0, 0], [2, 0], [3, -1], [1, -1]], '#2fa5a5', [0, 4, 0], [5.5, 6.5, 0]]] as any[];
const art = (t: number) => {
const q = mod(t), U = 120, PT = PC.map(([p, c, a, b], i) => { const k = hold(q, 0.08 + i * 0.025, 0.24 + i * 0.025, 0.6 + i * 0.025, 0.76 + i * 0.025), cx = p.reduce((s: number, v: any) => s + v[0], 0) / p.length, cy = p.reduce((s: number, v: any) => s + v[1], 0) / p.length, ce = (o: number[], X: number, Y: number) => { const r = o[2] * Math.PI / 180; return [X + U * (o[0] + cx * Math.cos(r) - cy * Math.sin(r)), Y + U * (o[1] + cx * Math.sin(r) + cy * Math.cos(r))]; }, A = ce(a, 380, 300), B2 = ce(b, 90, 185), dr = mod(b[2] - a[2] + 180, 360) - 180, l = Math.sin(Math.PI * k); return {d: 'M' + p.map((v: any) => `${((v[0] - cx) * U).toFixed(1)} ${((v[1] - cy) * U).toFixed(1)}`).join('L') + 'Z', c, l, x: lerp(A[0], B2[0], k), y: lerp(A[1], B2[1], k) - 40 * l, r: a[2] + dr * k}; }).sort((a, b) => a.l - b.l);
return <><defs><LG id="bg" x2={1} c={['#e9dcc6', '#dccbae']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{Array.from({length: 130}, (_, i) => <path key={i} d={`M${(i * 397) % 1920} ${(i * 251) % 1080}l${10 + (i * 7) % 24} ${(i * 13) % 10 - 5}`} stroke={i % 2 ? '#c9b591' : '#f6ecd9'} strokeWidth={3} opacity={0.5} />)}
{[3, 2, 1, 0].map((z) => PT.map((p, i) => <g key={z + '-' + i} transform={`translate(${p.x + z * (3 + 6 * p.l)} ${p.y + z * (5 + 14 * p.l)}) rotate(${p.r}) scale(${1 + 0.05 * p.l})`}>{z ? <path d={p.d} fill="#5a4020" opacity={0.13} /> : <><path d={p.d} fill={p.c} stroke={sh(p.c, -0.22)} strokeWidth={3} strokeLinejoin="round" /><path d={p.d} fill="none" stroke="#fff" strokeWidth={3} opacity={0.4} transform="scale(.84)" strokeDasharray="9 8" /></>}</g>))}</>;
};

export const U0392TangramLayouts = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.45) % 1)}</svg>;
