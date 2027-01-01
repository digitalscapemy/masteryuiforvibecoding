import {H, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const BR: any[] = []; const gB = (x: number, y: number, a: number, L: number, d: number, i: number) => { const x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L; BR.push([x, y, x2, y2, d, a, i]); if (d < 3) for (let k = 0; k < 3; k++) gB(lerp(x, x2, 0.55 + k * 0.225), lerp(y, y2, 0.55 + k * 0.225), a + (k - 1) * 0.72 + ((i + k) % 2 ? 0.14 : -0.14), L * 0.62, d + 1, i * 3 + k); }; [-0.42, 0, 0.42].forEach((q, i) => gB(600, 930, -Math.PI / 2 + q, 300, 0, i + 1)); const TP = BR.filter((b) => b[4] === 3);
const art = (t: number) => {
return <><defs><RG id="bg" r={0.8} c={['#fdf8ea', '#f2e6c8', '#e2cf9f']} /><RG id="be" x={0.35} y={0.3} r={0.8} c={['#ff9a86', '#e2352a', '#9c130f']} /><LG id="lf" x2={1} c={['#7fa35a', '#3f6b3a']} /><LG id="lf2" x2={1} c={['#9dbb6b', '#5a8746']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{Array.from({length: 24}, (_, i) => <circle key={i} cx={(i * 419) % 1920} cy={(i * 277) % 1080} r={10 + (i * 13) % 34} fill="#b8914a" opacity={0.05} />)}<path d="M330 936Q600 912 880 936" stroke="#6b4a2a" strokeWidth={5} fill="none" />
<g transform={`translate(600 930) skewX(${1.1 * wave(t, 1)}) translate(-600 -930)`}>{BR.map(([x, y, x2, y2, d, a], i) => <path key={i} d={`M${x} ${y}Q${(x + x2) / 2 + 12 * Math.sin(i)} ${(y + y2) / 2} ${x2} ${y2}`} stroke={['#5a3d22', '#6b4a2a', '#6f6a35', '#6f7f3c'][d]} strokeWidth={[17, 9, 5, 3.5][d]} fill="none" strokeLinecap="round" />)}
{TP.map(([, , x, y, , a, i], n) => <g key={n} transform={`translate(${x} ${y}) rotate(${a * 57.3 + 90 + 5 * wave(t, 2, n / 13)})`}><path d="M0 0C-26 -22 -26 -66 0 -92C26 -66 26 -22 0 0Z" fill={n % 2 ? 'url(#lf)' : 'url(#lf2)'} stroke="#2f4f2a" strokeWidth={2} /><path d="M0 0V-80M0 -24L-14 -36M0 -24L14 -36M0 -46L-13 -58M0 -46L13 -58" stroke="#2f4f2a" strokeWidth={2} opacity={0.6} fill="none" /></g>)}
{TP.filter((_, n) => n % 3 === 1).map(([, , x, y], n) => { const m = mod(t + n * 0.137), g = m < 0.5 ? back(cl(m / 0.3)) * (m > 0 ? 1 : 0) : 1, pk = cl((m - 0.72) / 0.2), r = 22 * Math.max(0, g), X = x + 14 * pk * 0, Y = y + 26 - 420 * pk * pk, c = m < 0.3 ? mix('#a9bf5a', '#e2352a', m / 0.3) : '#e2352a', o = 1 - seg(pk, 0.5, 1); return r > 1 && <g key={n}><path d={`M${x} ${y}V${y + 10}`} stroke="#6f7f3c" strokeWidth={4} /><g transform={`translate(${X} ${Y}) scale(${1 + 0.9 * pk})`} opacity={o}><circle r={r} fill={m < 0.3 ? c : 'url(#be)'} stroke="#7a0f0c" strokeWidth={2} /><circle r={r * 0.3} fill="#fff" /><ellipse cx={-r * 0.35} cy={-r * 0.42} rx={r * 0.24} ry={r * 0.15} fill="#fff" opacity={0.75} /></g></g>; })}</g></>;
};

export const U0269BadgeBerryBush = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
