import {H, TAU, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;

const art = (t: number) => {
const k = hold(t, 0.16, 0.2, 0.84, 0.9), L = [[680, 0], [620, 1], [574, 2], [520, 3], [470, 4], [380, 5]], dr = (i: number) => { const a = 0.17 + i * 0.055; const u = cl((mod(t) - a) / 0.1), up = es((mod(t) - 0.74 - (5 - i) * 0.02) / 0.08); return u <= 0 ? -900 : lerp(-900, 0, u < 0.7 ? (u / 0.7) ** 2 : 1 - 0.05 * Math.sin((u - 0.7) / 0.3 * Math.PI)) - 900 * up; };
const S = {stroke: '#1a1220', strokeWidth: 15, strokeLinejoin: 'round'} as any, bar = (y: number, i: number) => <g key={i}><B x={1000} y={lerp(y, [360, 540, 720][i], 1 - k) - 46} w={600} h={92} r={46} f={['#1a1220', '#1a1220', '#1a1220'][i]} opacity={mod(t) > 0.2 && mod(t) < 0.86 ? 0 : 1} /></g>;
return <><defs><pattern id="d" width={44} height={44} patternUnits="userSpaceOnUse"><circle cx={11} cy={11} r={7} fill="#ffb700" /><circle cx={33} cy={33} r={7} fill="#ffb700" /></pattern></defs><B x={0} y={0} w={W} h={H} f="#ffd21f" /><B x={0} y={0} w={W} h={H} f="url(#d)" />{Array.from({length: 18}, (_, i) => <path key={i} d={`M1300 540L${pol(1300, 540, 1600, i / 18 + t / 18)}L${pol(1300, 540, 1600, (i + 0.5) / 18 + t / 18)}Z`} fill="#fff" opacity={0.28} />)}<circle cx={1300} cy={540} r={440} fill="#ff4b3a" stroke="#1a1220" strokeWidth={16} /><circle cx={1300} cy={540} r={400} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="30 22" />
{[360, 540, 720].map(bar)}<g transform="translate(1300 0)">
<g transform={`translate(0 ${dr(0)})`}><path d="M-290 690H290V730Q290 790 220 790H-220Q-290 790 -290 730Z" fill="#f2a341" {...S} /><path d="M-250 712H120" stroke="#ffd08a" strokeWidth={13} strokeLinecap="round" /></g>
<g transform={`translate(0 ${dr(1)})`}><B x={-306} y={618} w={612} h={80} r={40} f="#8a4326" {...S} /><path d="M-240 642H60" stroke="#b8633a" strokeWidth={13} strokeLinecap="round" /></g>
<g transform={`translate(0 ${dr(2)})`}><path d="M-310 590H310L230 636L160 604L60 668L-40 604L-160 644L-240 604Z" fill="#ffc42e" {...S} /></g><g transform={`translate(0 ${dr(3)})`}><B x={-286} y={540} w={280} h={56} r={28} f="#ff5a47" {...S} /><B x={8} y={540} w={280} h={56} r={28} f="#ff5a47" {...S} /></g>
<g transform={`translate(0 ${dr(4)})`}><path d="M-320 540Q-330 490 -280 496H280Q330 490 320 540Q290 570 260 540Q220 580 180 540Q140 580 100 540Q60 580 20 540Q-20 580 -60 540Q-100 580 -140 540Q-180 580 -220 540Q-260 580 -320 540Z" fill="#6fc14a" {...S} /></g><g transform={`translate(0 ${dr(5)})`}><path d="M-296 500Q-300 280 0 280T296 500Z" fill="#f2a341" {...S} /><path d="M-230 430Q-200 340 -90 322" fill="none" stroke="#ffd08a" strokeWidth={17} strokeLinecap="round" />{[[-120, 380], [0, 340], [110, 380], [-30, 420], [180, 440], [70, 440]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={17} ry={10} fill="#fff3d6" stroke="#1a1220" strokeWidth={6} transform={`rotate(${x / 4} ${x} ${y})`} />)}</g></g>
{[0, 1, 2].map((i) => <path key={i} d={star(330 + i * 190, 220 + (i % 2) * 90, 52, 22, 4, t * 1)} fill="#fff" stroke="#1a1220" strokeWidth={9} strokeLinejoin="round" transform={`rotate(0)`} />)}</>;
};

export const U0242HamburgerIcon = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art((useT() + 0.62) % 1)}</svg>;
