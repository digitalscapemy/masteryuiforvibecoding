import {H, pulse, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const ROW = [[0, 0, 5, 3], [0, 3, 4, 3], [0, 7, 2, 1], [0, 8, 2, 1], [0, 9, 1.8, 1], [0, 10, 2, 1], [0, 11, 1.2, 1], [2.3, 7, 2, 1], [2.3, 8, 1.7, 1], [2.3, 9, 2, 1], [2.3, 10, 1.9, 1], [2.3, 11, 1.4, 1], [0, 13, 1.3, 2], [1.5, 13, 2.8, 1], [1.5, 14, 2.4, 1], [0, 16, 4.3, 1]], U = 190, L = 46, X = 860, Y = 110;
return <><B x={0} y={0} w={W} h={H} f="#f6f3ec" /><B x={0} y={0} w={700} h={H} f="#ff6a2b" />{Array.from({length: 19}, (_, i) => <path key={i} d={`M700 ${Y + 38 + i * L}H1860`} stroke="#ff6a2b" strokeWidth={3} opacity={0.25 + 0.6 * pulse(t * 2, i / 24 + 0.2, 0.05)} />)}{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${X + i * U} 60V1020`} stroke="#141414" strokeWidth={2} opacity={0.14} />)}
{ROW.map(([c, r, w, h], i) => { const a = 0.03 + (ROW.length - i) * 0.022, q = cl((mod(t) - a) / 0.09), b = q < 1 ? (q < 0.72 ? (q / 0.72) ** 2 : 1 - 0.035 * Math.sin((q - 0.72) / 0.28 * Math.PI)) : 1, ex = es((mod(t) - 0.8 - (ROW.length - i) * 0.006) / 0.1), y = Y + r * L + (h === 1 ? 20 : 12), hh = h === 1 ? 18 : h * L - 38 + 0, yy = lerp(-340, y, b) + ex * 1200, rt = (1 - b) * (i % 2 ? 9 : -9); return <B key={i} x={X + c * U} y={yy} w={w * U - 20} h={h === 1 ? 18 : hh + 14} f={i === 1 || i === 12 ? '#ff6a2b' : '#141414'} transform={`rotate(${rt} ${X + c * U} ${yy})`} />; })}
<g transform="translate(350 540)">{[0, 1, 2, 3, 4, 5, 6].map((i) => <B key={i} x={-190} y={-210 + i * 70 + 3 * wave(t, 2, i / 7)} w={380 * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.9 + 0.7)))} h={24} f="#fff" opacity={0.95} />)}<path d="M-240 -236V262M-262 -236H-218M-262 262H-218" stroke="#141414" strokeWidth={7} /></g></>;
};

export const U0363BaselineBars = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.5) % 1)}</svg>;
