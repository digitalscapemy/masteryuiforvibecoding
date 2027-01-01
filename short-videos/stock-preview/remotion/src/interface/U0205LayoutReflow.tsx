import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;
const Cur = ({x, y, s = 1, f = '#fff', k = '#111', w = 5}: any) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0L0 74L18 58L31 88L46 81L33 52L58 50Z" fill={f} stroke={k} strokeWidth={w} strokeLinejoin="round" />;

const S: any = {3: [[0, 0, 3, 210], [0, 230, 1, 190], [1, 230, 1, 190], [2, 230, 1, 190], [0, 440, 2, 250], [2, 440, 1, 250]], 2: [[0, 0, 2, 190], [0, 210, 1, 160], [1, 210, 1, 160], [0, 390, 1, 140], [1, 390, 1, 300], [0, 550, 1, 140]], 1: [[0, 0, 1, 130], [0, 150, 1, 90], [0, 260, 1, 90], [0, 370, 1, 90], [0, 480, 1, 110], [0, 610, 1, 80]]};
const C = ['#111111', '#e5261f', '#d9d6cf', '#111111', '#d9d6cf', '#e5261f'];
const art = (t: number) => {
const k = hold(t, 0.14, 0.3, 0.84, 0.97), q = hold(t, 0.42, 0.56, 0.64, 0.78), w = lerp(lerp(1060, 680, k), 360, q), pos = (n: number, i: number, cw: number) => { const [c, y, sp, h] = S[n][i], u = (cw - (n - 1) * 20) / n; return [c * (u + 20), y, sp * u + (sp - 1) * 20, h]; };
return <><B x={0} y={0} w={W} h={H} f="#f4f2ec" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${120 + i * 140} 0V${H}`} stroke="#111" strokeOpacity={0.06} strokeWidth={2} />)}
<B x={120} y={120} w={120} h={12} f="#e5261f" /><Sf x={110} y={190} w={w + 60} h={750} r={6} d={40} dy={24} o={0.2} /><B x={110} y={190} w={w + 60} h={750} r={6} f="#fff" />
{C.map((c, i) => { const a = pos(3, i, w), b = pos(2, i, w), d = pos(1, i, w), r = a.map((v, j) => lerp(lerp(v, b[j], k), d[j], q)), x = 140 + r[0], y = 220 + r[1], dk = c !== '#d9d6cf'; return <g key={i}><B x={x} y={y} w={r[2]} h={r[3]} f={c} />{i === 0 ? <><B x={x + 24} y={y + 30} w={r[2] * 0.5} h={22} f="#fff" /><B x={x + 24} y={y + 66} w={r[2] * 0.32} h={10} f="#ffffff99" /><circle cx={x + r[2] - 64} cy={y + r[3] / 2} r={Math.min(44, r[3] * 0.32)} fill="#e5261f" /></> : <Ln x={x + 18} y={y + r[3] - 54} w={Math.min(r[2] - 40, 230)} n={2} g={20} h={8} f={dk ? '#ffffffcc' : '#11111188'} k={i} />}{i === 4 && r[3] > 130 && <path d={`M${x + 20} ${y + r[3] - 74}L${x + r[2] * 0.35} ${y + 34}L${x + r[2] * 0.58} ${y + r[3] - 74}Z`} fill="#111" opacity={cl((r[3] - 130) / 60)} />}</g>; })}
<B x={170 + w + 14} y={480} w={12} h={170} r={6} f="#e5261f" /><path d={`M110 980H${w + 170}M110 968V992M${w + 170} 968V992`} stroke="#111" strokeWidth={3} /><Cur x={170 + w + 18} y={566} s={1} k="#fff" f="#111" />
<g transform="translate(1500 300)">{[3, 2, 1].map((n, i) => { const on = [1 - k, k * (1 - q), q][i]; return <g key={n} transform={`translate(0 ${i * 190})`} opacity={0.25 + 0.75 * on}>{Array.from({length: n}, (_, j) => <B key={j} x={j * 50} y={0} w={38} h={120} f={on > 0.5 ? '#e5261f' : '#111'} />)}</g>; })}</g></>;
};

export const U0205LayoutReflow = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
