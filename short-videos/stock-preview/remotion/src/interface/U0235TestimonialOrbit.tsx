import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const pop = (t: number, a: number, b: number, w = 0.05) => { const m = mod(t); return m < b ? back((m - a) / w) * (m > a ? 1 : 0) : 1 - es((m - b) / w); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const heart = (x: number, y: number, s: number) => `M${x} ${y + s * 0.9}C${x - s * 1.5} ${y - s * 0.1} ${x - s * 0.9} ${y - s * 1.1} ${x} ${y - s * 0.35}C${x + s * 0.9} ${y - s * 1.1} ${x + s * 1.5} ${y - s * 0.1} ${x} ${y + s * 0.9}Z`;
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const art = (t: number) => {
const it = Array.from({length: 7}, (_, i) => { const a = i / 7 + t, z = Math.sin(TAU * a); return {i, z, x: 960 + 690 * Math.cos(TAU * a), y: 560 + 190 * z, s: 0.78 + 0.3 * z}; }).sort((a, b) => a.z - b.z), Bub = ({x, y, s, i, z}: any) => <g transform={`translate(${x} ${y + 12 * wave(t, 2, i / 7)}) scale(${s})`}><path d="M-170 -80Q-170 -120 -130 -120H130Q170 -120 170 -80V40Q170 80 130 80H-60L-110 128L-106 80H-130Q-170 80 -170 40Z" fill={mix('#6a4bd0', '#ffffff', 0.55 + 0.4 * z)} /><circle cx={-112} cy={-58} r={32} fill={['#ffce5a', '#ff8fb8', '#7be0d2', '#a98bff'][i % 4]} /><path d={i % 2 ? heart(-112, -58, 13) : star(-112, -58, 17, 8)} fill="#fff" />{[0, 1, 2, 3, 4].map((j) => <path key={j} d={star(-52 + j * 38, -60, 16, 7)} fill="#f7b32b" />)}<Ln x={-144} y={-4} w={280} n={3} g={25} h={11} f={mix('#8f78dd', '#c9bdf2', 0.5 + 0.5 * z)} k={i} /></g>;
return <><defs><LG id="bg" c={['#150a3d', '#2d1266', '#4b1a7a']} /><RG id="a" c={['rgba(70,230,200,.6)', 'rgba(70,200,220,0)']} /><RG id="b" c={['rgba(255,90,190,.6)', 'rgba(255,90,190,0)']} /><RG id="c" c={['rgba(255,214,110,.75)', 'rgba(255,190,80,.2)', 'rgba(255,190,80,0)']} /><LG id="g" c={['#fff3b8', '#ffc83d', '#f29a1f']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />
<ellipse cx={480 + 120 * wave(t, 1)} cy={260} rx={700} ry={330} fill="url(#a)" /><ellipse cx={1500 - 120 * wave(t, 1, 0.2)} cy={820} rx={760} ry={380} fill="url(#b)" /><ellipse cx={1300} cy={160 + 50 * wave(t, 1, 0.5)} rx={560} ry={200} fill="url(#a)" opacity={0.6} /><ellipse cx={960} cy={560} rx={690} ry={190} fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={3} />
{it.filter((q) => q.z < 0).map((q) => <Bub key={q.i} {...q} />)}<circle cx={960} cy={540} r={430} fill="url(#c)" opacity={0.8 + 0.2 * wave(t, 2)} />{[0, 1, 2, 3, 4].map((i) => { const k = pop(t, 0.06 + i * 0.09, 0.9, 0.06), x = 660 + i * 150, y = 560 - 46 * Math.sin(Math.PI * i / 4); return <g key={i}><path d={star(x, y, 74, 36)} fill="#3a1f78" stroke="#8d6be0" strokeWidth={5} strokeLinejoin="round" /><g transform={`translate(${x} ${y}) rotate(${(1 - k) * 90}) scale(${k})`}><path d={star(0, 0, 78, 38)} fill="url(#g)" stroke="#ffe89a" strokeWidth={6} strokeLinejoin="round" /><path d="M-30 -14L0 -62L8 -24Z" fill="#fff" opacity={0.6} /></g></g>; })}{it.filter((q) => q.z >= 0).map((q) => <Bub key={q.i} {...q} />)}</>;
};

export const U0235TestimonialOrbit = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
