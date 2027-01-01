import {H, mulberry32, TAU, useT, W} from '../lib';
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const r0 = mulberry32(4), dots = Array.from({length: 900}, () => [r0() * 1920, r0() * 1080, 0.6 + r0() * 1.6]);
const Page = ({i}: any) => <g><B x={10} y={8} w={250} h={324} f="#fff8ea" stroke="#24409a" strokeWidth={4} /><B x={30} y={28} w={210} h={110} f={i % 2 ? '#ff5a4e' : '#24409a'} />{i % 3 === 0 ? <circle cx={135} cy={83} r={34} fill="#ffd9c8" /> : i % 3 === 1 ? <path d="M50 138L110 60L150 110L180 80L220 138Z" fill="#ffd9c8" /> : <path d={star(135, 84, 42, 20, 7)} fill="#ffd9c8" />}<B x={30} y={156} w={160} h={18} f="#24409a" /><Ln x={30} y={192} w={200} n={5} g={24} h={9} f={i % 2 ? '#ff9d92' : '#93a4dc'} k={i} /></g>;
const art = (t: number) => {
const Cyl = ({x, y, r, c, d, n = 6}: any) => <g><circle cx={x + 8} cy={y + 8} r={r} fill="#ff5a4e" opacity={0.55} /><circle cx={x} cy={y} r={r} fill={c} stroke="#1a2c6e" strokeWidth={7} /><circle cx={x} cy={y} r={r * 0.72} fill="none" stroke="#1a2c6e" strokeWidth={4} strokeDasharray="14 12" />{Array.from({length: n}, (_, i) => { const p = pol(x, y, r * 0.68, i / n + (d * t * 2) / 1), q = pol(x, y, r * 0.24, i / n + d * t * 2); return <path key={i} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke="#1a2c6e" strokeWidth={9} strokeLinecap="round" />; })}<circle cx={x} cy={y} r={r * 0.22} fill="#fff8ea" stroke="#1a2c6e" strokeWidth={7} /></g>;
const adv = mod(t * 6) * 270;
return <><B x={0} y={0} w={W} h={H} f="#f6ead2" /><circle cx={1480} cy={330} r={420} fill="#ffd0bd" /><B x={0} y={900} w={W} h={180} f="#ff5a4e" /><g fill="#24409a" opacity={0.14}>{dots.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={d[2]} />)}</g>
<B x={1010} y={250} w={760} h={650} r={26} f="#24409a" /><B x={1034} y={276} w={712} h={600} r={16} f="none" stroke="#f6ead2" strokeWidth={4} strokeDasharray="4 14" />
{[0, 1, 2, 3].map((i) => <B key={i} x={1060 + i * 46} y={206} w={28} h={46} r={6} f={['#ff5a4e', '#1a2c6e'][i % 2]} />)}<path d="M1560 250V150Q1560 120 1590 120H1680" fill="none" stroke="#1a2c6e" strokeWidth={26} />
<clipPath id="k"><path d="M-10 560H1420V920H-10Z" /></clipPath><g clipPath="url(#k)">{Array.from({length: 8}, (_, i) => { const a = i - 1, x = 1360 - (a * 270 + adv), n = mod(Math.floor(a) - Math.floor(t * 6), 6); return <g key={i} transform={`translate(${x} ${566})`}><Page i={n} /></g>; })}</g><path d="M-10 912H1400" stroke="#1a2c6e" strokeWidth={14} />
{Array.from({length: 7}, (_, i) => <circle key={i} cx={90 + i * 190} cy={930} r={20} fill="#f6ead2" stroke="#1a2c6e" strokeWidth={7} />)}
<B x={1150} y={520} w={560} h={380} r={20} f="#24409a" /><Cyl x={1290} y={430} r={120} c="#fff8ea" d={-1} /><Cyl x={1290} y={690} r={132} c="#ff8a7c" d={1} n={8} /><Cyl x={1540} y={430} r={104} c="#ffc9b4" d={1} n={5} /><Cyl x={1550} y={680} r={116} c="#fff8ea" d={-1} />
{[0, 1, 2].map((i) => <circle key={i} cx={1380 + i * 52} cy={846} r={14} fill={mod(t * 6) * 3 > i && mod(t * 6) * 3 < i + 1 ? '#ffe28a' : '#ff5a4e'} stroke="#1a2c6e" strokeWidth={4} />)}</>;
};

export const U0204BlogRotary = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
