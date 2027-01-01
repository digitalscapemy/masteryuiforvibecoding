import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;

const art = (t: number) => {
const C = [['#7c6cf0', '#ffb199'], ['#31b6a5', '#fff0a8'], ['#f0748f', '#c9d4ff'], ['#f2a53c', '#d6f0ea'], ['#4f8df0', '#ffd3e2'], ['#8a63d8', '#cdeccb']], sw = mod(t * 3) * 3600 - 800;
return <><defs><LG id="bg" c={['#eceaf7', '#dcd8ef']} x2={1} /><linearGradient id="sh" gradientUnits="userSpaceOnUse" x1={sw} y1={0} x2={sw + 500} y2={160}><stop offset={0} stopColor="#dedbe9" /><stop offset={0.5} stopColor="#f7f5fd" /><stop offset={1} stopColor="#dedbe9" /></linearGradient></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><g transform="translate(-40 250) skewY(-9)">{C.map(([a, b], i) => { const c = i % 3, r = Math.floor(i / 3), x = 120 + c * 400, y = 40 + r * 490 - 90, k = hold(t, 0.1 + i * 0.07, 0.17 + i * 0.07, 0.7 + i * 0.035, 0.76 + i * 0.035), o = 1 - k; return <g key={i} transform={`translate(0 ${-14 * k})`}><Sf x={x} y={y} w={360} h={450} r={30} d={22 + 14 * k} dy={16 + 12 * k} o={0.18} c="#3b2f7a" /><B x={x} y={y} w={360} h={450} r={30} f="#fff" /><B x={x + 24} y={y + 24} w={312} h={210} r={18} f="url(#sh)" /><circle cx={x + 56} cy={y + 282} r={30} fill="url(#sh)" /><B x={x + 104} y={y + 260} w={180} h={16} r={8} f="url(#sh)" /><B x={x + 104} y={y + 288} w={120} h={14} r={7} f="url(#sh)" />{[0, 1, 2].map((j) => <B key={j} x={x + 26} y={y + 338 + j * 30} w={[300, 260, 180][j]} h={14} r={7} f="url(#sh)" />)}
{k > 0.01 && <g opacity={k}><clipPath id={'c' + i}><rect x={x + 24} y={y + 24} width={312} height={210} rx={18} /></clipPath><g clipPath={`url(#c${i})`}><B x={x + 24} y={y + 24} w={312} h={210} f={a} /><circle cx={x + 250} cy={y + 90 + 30 * o} r={44} fill={b} /><path d={`M${x + 24} ${y + 234}L${x + 110} ${y + 120 + 40 * o}L${x + 180} ${y + 190}L${x + 240} ${y + 140 + 40 * o}L${x + 336} ${y + 234}Z`} fill={sh(a, -0.3)} /></g><circle cx={x + 56} cy={y + 282} r={30} fill={b} /><circle cx={x + 56} cy={y + 282} r={14} fill={a} /><B x={x + 104} y={y + 260} w={180} h={16} r={8} f="#2c2650" /><B x={x + 104} y={y + 288} w={120} h={14} r={7} f={a} />{[0, 1, 2].map((j) => <B key={j} x={x + 26} y={y + 338 + j * 30} w={[300, 260, 180][j]} h={14} r={7} f="#a9a3c6" />)}</g>}</g>; })}</g></>;
};

export const U0253SkeletonShimmer = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
