import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const sp = (k: number, a: number) => { const n = [0, 4, 3][k]; if (!n) return 150; const s = 1 / n, f = mod(a + (n === 3 ? 0.25 : 0.125), s) - s / 2; return (n === 4 ? 168 : 118) * Math.cos(Math.PI / n) / Math.cos(TAU * f) * (n === 4 ? 1.19 : 2); };
const art = (t: number) => {
const p = mod(t) * 3, i = Math.floor(p), k = es((p - i - 0.45) / 0.4), rot = (i + es((p - i - 0.3) / 0.65)) / 3, C = ['#e0342b', '#f2b91d', '#1f4fa8'], col = mix(C[i], C[(i + 1) % 3], k), P = Array.from({length: 180}, (_, j) => { const a = j / 180, r = lerp(sp(i, a), sp((i + 1) % 3, a), k); return [r * Math.cos(TAU * (a + rot)), r * Math.sin(TAU * (a + rot))]; }), low = Math.max(...P.map((q) => q[1])), x = 620, y = 660 - low;
return <><B x={0} y={0} w={W} h={H} f="#f1e8d6" /><B x={0} y={690} w={W} h={390} f="#1a1a1a" /><circle cx={280} cy={220} r={110} fill="none" stroke="#1a1a1a" strokeWidth={10} /><path d={arc(280, 220, 110, t, t + 0.25)} stroke="#e0342b" strokeWidth={26} fill="none" /><B x={1230} y={0} w={40} h={690} f="#1f4fa8" /><B x={1270} y={0} w={650} h={210} f="#f2b91d" /><path d="M1270 690A420 420 0 0 1 1690 270V690Z" fill="#e0342b" /><B x={1690} y={210} w={230} h={480} f="#f1e8d6" /><B x={1690} y={270} w={230} h={14} f="#1a1a1a" />{[0, 1, 2, 3, 4].map((j) => <B key={j} x={1690} y={320 + j * 72} w={230 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + j * 0.16))) } h={30} f="#1a1a1a" />)}
<B x={0} y={660} w={1230} h={30} f="#1a1a1a" />{Array.from({length: 15}, (_, j) => <B key={j} x={mod(j * 90 - t * 90 * 12, 1350) - 90} y={672} w={40} h={8} f="#f2b91d" clipPath="url(#l)" />)}<clipPath id="l"><rect x={0} y={660} width={1230} height={30} /></clipPath><g transform={`translate(${x} ${y})`}><polygon points={pts(P)} fill={col} /><circle r={34} fill="#f1e8d6" /><circle r={12} fill="#1a1a1a" /></g>{[0, 1, 2].map((j) => <B key={j} x={250 - j * 50} y={500 + j * 46} w={120 - j * 20} h={12} f="#1a1a1a" opacity={0.25 + 0.7 * Math.sin(Math.PI * k)} />)}
<g transform="translate(160 860)"><circle cx={40} cy={40} r={40} fill={i === 0 ? C[0] : '#4a4a4a'} /><B x={130} y={0} w={80} h={80} f={i === 1 ? C[1] : '#4a4a4a'} /><path d="M300 0L348 80H252Z" fill={i === 2 ? '#4f82e0' : '#4a4a4a'} /></g></>;
};

export const U0273BauhausMorphLoader = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
