import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const ramp = (c: string[], k: number) => { const u = cl(k) * (c.length - 1), i = Math.min(c.length - 2, Math.floor(u)); return mix(c[i], c[i + 1], u - i); };
const loopc = (c: string[], k: number) => ramp([...c, c[0]], mod(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const pts = (a: number[][]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const wedge = (x: number, y: number, r0: number, r1: number, a: number, b: number) => arc(x, y, r1, a, b) + 'L' + arc(x, y, r0, b, a).slice(1) + 'Z';
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const hs = ['#f2453d', '#f5762e', '#f9a825', '#f7d842', '#b5d33d', '#5cb85c', '#2aa79b', '#2f8fd0', '#3f5fd0', '#7048c8', '#a63fb5', '#dc3f7f'], n = 12, p = mod(t) * 12, st = (Math.floor(p) + es((p - Math.floor(p) - 0.35) / 0.5)) / 12, cx = 660, cy = 540, H2 = (q: number) => loopc(hs, q), T = [0, 1, 2].map((i) => st + i / 3);
return <><B x={0} y={0} w={W} h={H} f="#fbf5e9" /><circle cx={cx} cy={cy} r={500} fill="#f3e9d6" /><Sh x={cx} y={cy + 40} rx={460} ry={450} o={0.25} c="#6b4a1a" /><circle cx={cx} cy={cy} r={440} fill="#fff" />{Array.from({length: n}, (_, i) => [0, 1, 2].map((r) => { const on = Math.max(...T.map((q) => 1 - cl(Math.abs(mod(q - i / n + 0.5) - 0.5) * n * 1.4))), e = 14 * on; return <path key={i + '-' + r} d={wedge(cx, cy, 180 + r * 78 + (r === 2 ? e : 0) * 0, 256 + r * 78 + (r === 2 ? e : 0), i / n - 0.5 / n - 0.25, i / n + 0.5 / n - 0.25)} fill={sh(hs[i], [0.45, 0.2, 0][r])} stroke="#fff" strokeWidth={6} />; }))}
<circle cx={cx} cy={cy} r={172} fill="#fff" /><polygon points={pts(T.map((q) => pol(cx, cy, 374, q - 0.25)))} fill="#2b2435" opacity={0.1} /><polygon points={pts(T.map((q) => pol(cx, cy, 374, q - 0.25)))} fill="none" stroke="#2b2435" strokeWidth={9} strokeLinejoin="round" />{T.map((q, i) => { const c = pol(cx, cy, 374, q - 0.25); return <g key={i}><circle cx={c[0] + 3} cy={c[1] + 8} r={42} fill="#2b2435" opacity={0.25} /><circle cx={c[0]} cy={c[1]} r={41} fill="#fff" /><circle cx={c[0]} cy={c[1]} r={29} fill={H2(q)} /></g>; })}<circle cx={cx} cy={cy} r={52} fill="#2b2435" /><circle cx={cx} cy={cy} r={18} fill="#fff" />
{T.map((q, i) => <g key={i}><Sf x={1230} y={200 + i * 240} w={250} h={200} r={28} d={20} dy={14} o={0.2} c="#6b4a1a" /><B x={1230} y={200 + i * 240} w={250} h={200} r={28} f="#fff" /><path d={`M1230 ${228 + i * 240}Q1230 ${200 + i * 240} 1258 ${200 + i * 240}H1452Q1480 ${200 + i * 240} 1480 ${228 + i * 240}V${330 + i * 240}H1230Z`} fill={H2(q)} /><B x={1256} y={350 + i * 240} w={110} h={15} r={7} f="#2b2435" /><B x={1256} y={374 + i * 240} w={70} h={11} r={5} f="#cbbfae" /></g>)}</>;
};

export const U0351HarmonyWheel = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
