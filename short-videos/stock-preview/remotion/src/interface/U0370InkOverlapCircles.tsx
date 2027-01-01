import {H, mulberry32, TAU, useT, W} from '../lib';
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const arc = (x: number, y: number, r: number, a: number, b: number) => { const n = Math.max(2, Math.ceil(Math.abs(b - a) * 90)); return 'M' + Array.from({length: n + 1}, (_, i) => pol(x, y, r, lerp(a, b, i / n)).map((v) => v.toFixed(1)).join(' ')).join('L'); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const r0 = mulberry32(6), GR = Array.from({length: 1300}, () => [r0() * 1920, r0() * 1080, 0.8 + r0() * 1.9]);
const art = (t: number) => {
const R = 265, cx = 690, cy = 540, d = 150 + 120 * Math.cos(TAU * t * 2) * 0.9, C = [0, 1, 2].map((i) => pol(cx, cy, d * 0.9 + 36, t + i / 3 - 0.25)), ci = (p: number[], r = R) => `M${p[0] - r} ${p[1]}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`, K = ['#00aee0', '#f0308f', '#ffd91a'], M2 = [['#3a4bb5', 0, 1], ['#f0502a', 1, 2], ['#3fae52', 2, 0]] as any[];
return <><defs>{C.map((p, i) => <clipPath key={i} id={'c' + i}><path d={ci(p)} /></clipPath>)}<clipPath id="c01" clipPath="url(#c0)"><path d={ci(C[1])} /></clipPath></defs><B x={0} y={0} w={W} h={H} f="#f8f4e9" />{[[120, 110], [1800, 110], [120, 970], [1800, 970]].map(([x, y]) => <g key={x + '-' + y} stroke="#2b2a33" strokeWidth={3.5} fill="none"><circle cx={x} cy={y} r={21} /><path d={`M${x - 38} ${y}h76m-38 -38v76`} /></g>)}
{C.map((p, i) => <path key={i} d={ci(p)} fill={K[i]} />)}{M2.map(([c, a, b]) => <g key={c} clipPath={`url(#c${a})`}><path d={ci(C[b])} fill={c} /></g>)}<g clipPath="url(#c01)"><path d={ci(C[2])} fill="#3b2a35" /></g>{C.map((p, i) => <path key={i} d={arc(p[0], p[1], R - 26, 0.55, 0.72)} stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.35} />)}
<g fill="#f8f4e9" opacity={0.5}>{GR.map((g, i) => <circle key={i} cx={g[0]} cy={g[1]} r={g[2]} />)}</g>{['#00aee0', '#f0308f', '#ffd91a', '#2b2a33', '#3a4bb5', '#f0502a', '#3fae52'].map((c, i) => <B key={c} x={1330 + (i % 4) * 88} y={i < 4 ? 850 : 938} w={76} h={76} f={c} />)}</>;
};

export const U0370InkOverlapCircles = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
