import {H, pulse, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const art = (t: number) => {
const F = Array.from({length: 7}, (_, i) => ({i, p: mod(t * 2 + i / 7), x: 960 + [-250, 190, -90, 330, 40, -340, 120][i]})), hit = F.reduce((a, f) => a + pulse(f.p, 0.7, 0.05), 0), FI = ({i}: any) => { const c = ['#2f6bff', '#8c9bb5', '#14b8c4', '#2f6bff', '#8c9bb5', '#14b8c4', '#2f6bff'][i]; return <g><path d="M-62 -84H26L62 -48V74Q62 84 52 84H-52Q-62 84 -62 74Z" fill="#fff" stroke={c} strokeWidth={6} strokeLinejoin="round" /><path d="M26 -84V-48H62" fill={mix(c, '#ffffff', 0.7)} stroke={c} strokeWidth={6} strokeLinejoin="round" />{i % 3 === 0 && <Ln x={-38} y={-20} w={76} n={4} g={22} h={8} f={c} />}{i % 3 === 1 && <><path d="M-40 52L-12 0L8 30L20 14L42 52Z" fill={c} /><circle cx={22} cy={-14} r={10} fill={c} /></>}{i % 3 === 2 && <path d="M-18 -18L32 14L-18 46Z" fill={c} />}</g>; };
return <><B x={0} y={0} w={W} h={H} f="#eef2f8" /><g stroke="#d6deea" strokeWidth={2}>{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V${H}`} />)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80 + 20}H${W}`} />)}</g>
<g transform={`translate(960 740) scale(${1 + 0.012 * hit}) translate(-960 -740)`}><Sf x={470} y={520} w={980} h={440} r={44} d={40} dy={24} o={0.16} c="#1b3a7a" /><B x={470} y={520} w={980} h={440} r={44} f={mix('#ffffff', '#dfe9ff', cl(hit))} /><rect x={500} y={550} width={920} height={380} rx={28} fill="none" stroke="#2f6bff" strokeWidth={6} strokeDasharray="28 20" strokeDashoffset={-t * 48 * 10} strokeLinecap="round" /></g>
<g transform={`translate(960 ${724 + 8 * hit})`}><path d="M-120 74A66 66 0 0 1 -110 -58A96 96 0 0 1 74 -84A80 80 0 0 1 116 74Z" fill="#2f6bff" /><path d="M0 58V-18M-34 14L0 -22L34 14" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" transform={`translate(0 ${-6 * hit})`} /></g><B x={850} y={846} w={220} h={16} r={8} f="#9fb0cc" /><B x={890} y={876} w={140} h={12} r={6} f="#c9d4e6" />
{F.map(({i, p, x}) => { const q = cl(p / 0.72), y = lerp(-160, 690, q * q * 0.6 + q * 0.4), s = 1 - 0.75 * es((p - 0.6) / 0.14); return p < 0.74 && <g key={i} transform={`translate(${lerp(x, 960, es((p - 0.45) / 0.27))} ${y}) rotate(${(i % 2 ? 1 : -1) * (26 - 40 * q)}) scale(${s})`}><FI i={i} /></g>; })}
<B x={510} y={990} w={900} h={16} r={8} f="#d3dceb" /><B x={510} y={990} w={900 * mod(t * 1) * (mod(t) > 0.94 ? 1 : 1)} h={16} r={8} f="#14b8c4" opacity={1 - seg(mod(t), 0.93, 0.995)} /></>;
};

export const U0236DropZonePage = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
