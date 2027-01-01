import {H, pulse, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const back = (x: number) => { x = cl(x); return 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2; };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;

const art = (t: number) => {
const K = [[140, 130, 760, 300, '#ff90e8', 0], [940, 130, 380, 300, '#fff', 1], [140, 470, 360, 340, '#23c4f8', 2], [540, 470, 360, 340, '#fff', 3], [940, 470, 380, 340, '#ff6b4a', 4], [140, 850, 1180, 110, '#b8f04a', 5]] as any[], s = (i: number) => { const a = 0.04 + i * 0.05, m = mod(t); return m < 0.7 ? back(cl((m - a) / 0.07)) * (m > a ? 1 : 0) : 1 - es((m - 0.84 - i * 0.015) / 0.06); };
return <><B x={0} y={0} w={W} h={H} f="#ffdd2d" />{Array.from({length: 24}, (_, i) => Array.from({length: 14}, (_, j) => <path key={i + '-' + j} d={`M${i * 84 + 36} ${j * 84 + 42}h12m-6 -6v12`} stroke="#000" strokeWidth={3} opacity={0.18} />))}
{K.map(([x, y, w, h, c, i]) => { const k = s(i), pr = i === 5 ? 0 : 0, sd = 18 + 10 * pulse(t, 0.45 + i * 0.05, 0.02); return k > 0.01 && <g key={i} transform={`translate(${x + w / 2 - (sd - 18)} ${y + h / 2 - (sd - 18)}) scale(${k}) rotate(${(1 - Math.min(1, k)) * (i % 2 ? 20 : -20)}) translate(${-w / 2} ${-h / 2})`}><B x={sd} y={sd} w={w} h={h} r={18} f="#000" /><B x={0} y={0} w={w} h={h} r={18} f={c} stroke="#000" strokeWidth={9} />
{i === 0 && <><B x={44} y={54} w={430} h={46} f="#000" /><B x={44} y={120} w={300} h={46} f="#000" /><B x={52} y={212} w={190} h={60} r={12} f="#000" /><B x={44} y={204} w={190} h={60} r={12} f="#ffdd2d" stroke="#000" strokeWidth={7} /><B x={84} y={228} w={110} h={12} f="#000" /><g transform={`translate(610 150) rotate(${t * 360})`}><path d={star(0, 0, 104, 66, 12)} fill="#fff" stroke="#000" strokeWidth={9} strokeLinejoin="round" /></g><path d={`M576 152l24 26l46 -52`} stroke="#000" strokeWidth={15} fill="none" /></>}
{i === 1 && <><circle cx={120} cy={120} r={56} fill="#ffdd2d" stroke="#000" strokeWidth={8} /><circle cx={102} cy={108} r={8} fill="#000" /><circle cx={138} cy={108} r={8} fill="#000" /><path d="M94 134q26 26 52 0" stroke="#000" strokeWidth={8} fill="none" /><B x={204} y={90} w={130} h={22} f="#000" /><B x={204} y={126} w={90} h={14} f="#000" opacity={0.4} /><Ln x={44} y={212} w={290} n={2} g={30} h={13} f="#000" /></>}
{i === 2 && [0, 1, 2, 3].map((j) => { const q = 60 + 130 * (0.5 + 0.5 * wave(t, 2, j * 0.22)); return <B key={j} x={44 + j * 72} y={290 - q} w={50} h={q} f={['#fff', '#ffdd2d', '#ff90e8', '#fff'][j]} stroke="#000" strokeWidth={7} />; })}
{i === 3 && <><B x={40} y={40} w={280} h={160} f="#b8f04a" stroke="#000" strokeWidth={7} /><path d="M44 196L130 96L190 160L232 118L316 196Z" fill="#000" /><circle cx={260} cy={84} r={22} fill="#ff6b4a" stroke="#000" strokeWidth={6} /><B x={40} y={230} w={200} h={22} f="#000" /><B x={40} y={268} w={140} h={14} f="#000" opacity={0.4} /></>}
{i === 4 && [0, 1, 2].map((j) => { const on = hold(t, 0.3 + j * 0.08, 0.33 + j * 0.08, 0.65 + j * 0.05, 0.68 + j * 0.05); return <g key={j}><B x={48} y={54 + j * 88} w={110} h={58} r={29} f={mix('#ffffff', '#b8f04a', on)} stroke="#000" strokeWidth={7} /><circle cx={78 + 50 * on} cy={83 + j * 88} r={18} fill="#000" /><B x={190} y={74 + j * 88} w={[130, 100, 120][j]} h={18} f="#000" /></g>; })}
{i === 5 && <><circle cx={62} cy={55} r={22} fill="#000" />{[0, 1, 2, 3].map((j) => <B key={j} x={130 + j * 170} y={46} w={120} h={18} f="#000" />)}<B x={980} y={26} w={160} h={58} r={12} f="#000" /><B x={1016} y={48} w={88} h={13} f="#fff" /></>}</g>; })}
<g transform={`translate(${1520 + 20 * wave(t, 1)} ${600 + 30 * wave(t, 1, 0.2)})`}><Cur x={12} y={12} s={2.1} f="#000" k="#000" /><Cur x={0} y={0} s={2.1} f="#fff" k="#000" w={5} /></g></>;
};

export const U0303BrutalSlabs = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
