import {H, pulse, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;

const hill = (y: number, a: number, k: number, ph: number) => { let d = `M560 900`; for (let x = 560; x <= 1800; x += 20) d += `L${x} ${(y + a * Math.sin((x - 560) / 1240 * TAU * k + ph) + a * 0.4 * Math.sin((x - 560) / 1240 * TAU * k * 2.3 + ph * 2)).toFixed(1)}`; return d + 'L1800 900Z'; };
const art = (t: number) => {
const s = 0.5 - 0.5 * Math.cos(TAU * t), sy = lerp(690, 400, s), b = pulse(t, 0.55, 0.05), sky = [mix('#3a3a7c', '#8fa7e8', s), mix('#e58a86', '#ffd9b0', s)];
return <><defs><LG id="bg" c={['#f7dccb', '#efc2b4']} x2={1} /><LG id="sk" c={[sky[0], mix(sky[0], sky[1], 0.55), sky[1]]} /><RG id="gl" c={['rgba(255,240,200,.9)', 'rgba(255,214,160,.35)', 'rgba(255,200,150,0)']} /><clipPath id="w"><path d="M560 262H1800V864Q1800 888 1776 888H584Q560 888 560 864Z" /></clipPath></defs>
<B x={0} y={0} w={W} h={H} f="url(#bg)" /><circle cx={180} cy={960} r={330} fill="#f9e7da" /><circle cx={1800} cy={90} r={210} fill="#e9ad9f" opacity={0.5} />
<Sf x={560} y={190} w={1240} h={698} r={28} d={70} dy={40} o={0.34} c="#5b2c4a" />
<g clipPath="url(#w)"><B x={560} y={262} w={1240} h={640} f="url(#sk)" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={600 + (i * 283) % 1160} cy={280 + (i * 97) % 210} r={1.5 + i % 3} fill="#fff" opacity={(1 - s) * (0.5 + 0.5 * wave(t, 3, i / 7))} />)}
<circle cx={1390} cy={sy} r={330} fill="url(#gl)" /><circle cx={1390} cy={sy} r={78} fill="#fff1cf" />
{[0, 1, 2].map((i) => { const x = 460 + mod(i / 3 + t * 1) * 1500; return <g key={i} fill="#fff" opacity={0.55} transform={`translate(${x} ${340 + i * 52})`}><rect x={-90} y={0} width={180} height={26} rx={13} /><rect x={-40} y={-20} width={90} height={40} rx={20} /></g>; })}
<path d={hill(640, 46, 1, 0.6)} fill={mix('#6b5a98', '#a99ad0', s)} /><path d={hill(710, 40, 2, 1.9)} fill={mix('#4b4585', '#7e78b8', s)} /><path d={hill(780, 30, 1.5, 3.4)} fill={mix('#322f68', '#565399', s)} />
{Array.from({length: 17}, (_, i) => { const x = 1080 + i * 44, y = 830 + 18 * Math.sin(i * 1.7), k = 46 + (i * 37) % 40; return <path key={i} d={`M${x} ${y - k}L${x + 20} ${y}H${x - 20}Z`} fill="#24224e" transform={`rotate(${1.2 * wave(t, 2, i / 9)} ${x} ${y})`} />; })}<B x={560} y={826} w={1240} h={80} f="#24224e" />
<B x={630} y={420} w={430} h={40} r={20} f="#fff" /><B x={630} y={480} w={330} h={40} r={20} f="#fff" /><Ln x={630} y={556} w={360} n={2} h={12} g={30} f="#ffffffb0" />
<rect x={630 - b * 14} y={636 - b * 14} width={210 + b * 28} height={66 + b * 28} rx={33 + b * 14} fill="#ffb37a" opacity={0.35 * b} /><B x={630} y={636} w={210} h={66} r={33} f="#ff8d5c" /><B x={682} y={663} w={106} h={12} r={6} f="#fff" /><B x={862} y={636} w={150} h={66} r={33} stroke="#fff" strokeWidth={3} /></g>
<path d="M560 262V218Q560 190 588 190H1772Q1800 190 1800 218V262Z" fill="#fff8f2" />{['#3a3a7c', '#e58a86', '#f3c6a5'].map((c, i) => <circle key={c} cx={600 + i * 32} cy={226} r={9} fill={c} />)}<B x={740} y={206} w={640} h={40} r={20} f="#f3e0d6" /><B x={766} y={221} w={190} h={10} r={5} f="#cfa79b" />{[0, 1, 2].map((i) => <B key={i} x={1480 + i * 96} y={220} w={66} h={12} r={6} f="#b9a0b4" />)}
<Cur x={lerp(1150, 790, hold(t, 0.3, 0.52, 0.62, 0.9))} y={lerp(930, 676, hold(t, 0.3, 0.52, 0.62, 0.9))} s={0.85 - 0.1 * pulse(t, 0.55, 0.02)} k="#24224e" f="#fff" /></>;
};

export const U0201HeroDawn = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
