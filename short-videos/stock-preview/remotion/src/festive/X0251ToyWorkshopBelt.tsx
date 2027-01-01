import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

const N = (n: number) => Array.from({length: n}, (_, i) => i);
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const fr = (v: number) => ((v % 1) + 1) % 1;
/** Peralihan licin 0..1 dari a ke b. */
const seg = (t: number, a: number, b: number) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, tahan, turun c..d. */
const win = (t: number, a: number, b: number, c: number, d: number) => seg(t, a, b) - seg(t, c, d);
const P = (pts: number[][], z = true) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v menegak; d = "x1 y1 x2 y2". */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string; u?: boolean}> = ({id, s, v, d, u}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; x?: number; y?: number; r?: number; u?: boolean}> = ({id, s, x = 0.5, y = 0.5, r = 0.5, u}) => <radialGradient id={id} cx={x} cy={y} r={r} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{Stops(s)}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const rot = (a: number, x = 0, y = 0) => `rotate(${a.toFixed(2)} ${x} ${y})`;
const tr = (x: number, y: number, s = 1, r = 0) => `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(4)})`;

/** tali sawat beruang mainan | beruang bergerak, lengan robot memasang reben | kilang mainan | isometrik | isometrik | merah, teal | atas */
export const X0251ToyWorkshopBelt: React.FC = () => {
  const t = useT();
  const n = 5, st = 320, u = fr(t * n), mv = seg(u, 0.5, 1), dip = win(u, 0.06, 0.2, 0.28, 0.44), bx = (x: number) => [x, 760 - (x - 960) * 0.18];
  const Bear = ({bow}: {bow: number}) => <g><ellipse cy={6} rx={92} ry={20} fill="#5c1f1a" opacity={0.3} /><ellipse cx={-52} cy={-12} rx={40} ry={26} fill="#a9672f" /><ellipse cx={52} cy={-12} rx={40} ry={26} fill="#a9672f" /><ellipse cx={-56} cy={-10} rx={22} ry={15} fill="#e3b27a" /><ellipse cx={56} cy={-10} rx={22} ry={15} fill="#e3b27a" /><ellipse cy={-70} rx={66} ry={68} fill="#b87438" /><ellipse cy={-62} rx={42} ry={46} fill="#e3b27a" /><path d="M-58 -106Q-112 -86 -98 -50M58 -106Q112 -86 98 -50" stroke="#a9672f" strokeWidth={34} strokeLinecap="round" fill="none" />
    <circle cx={-54} cy={-232} r={28} fill="#a9672f" /><circle cx={54} cy={-232} r={28} fill="#a9672f" /><circle cx={-54} cy={-230} r={15} fill="#e3b27a" /><circle cx={54} cy={-230} r={15} fill="#e3b27a" /><circle cy={-182} r={74} fill="#c08040" /><ellipse cy={-160} rx={36} ry={28} fill="#f0cb96" /><path d="M-13 -174Q0 -182 13 -174Q8 -158 0 -158Q-8 -158 -13 -174Z" fill="#3b1d10" /><path d="M0 -158V-148M-14 -144Q0 -134 14 -144" stroke="#3b1d10" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-32} cy={-194} r={9} fill="#26120a" /><circle cx={32} cy={-194} r={9} fill="#26120a" /><circle cx={-35} cy={-197} r={3} fill="#fff" /><circle cx={29} cy={-197} r={3} fill="#fff" />
    {bow > 0 && Bow(0, -112, 1)}</g>;
  const Bow = (x: number, y: number, s: number) => <g transform={tr(x, y, s)}><path d="M0 0Q-50 -44 -66 -14Q-74 20 -56 30Q-34 30 0 0ZM0 0Q50 -44 66 -14Q74 20 56 30Q34 30 0 0Z" fill="#e5383b" /><path d="M-54 -12Q-34 -14 -12 -2M54 -12Q34 -14 12 -2" stroke="#8f1420" strokeWidth={5} fill="none" /><circle r={15} fill="#ff6b62" /></g>;
  const hx = 960, hy = bx(960)[1] - 20 - 112 - 250 * (1 - dip), has = u < 0.24 || u > 0.72;
  return <Sv bg="#bfe6df"><defs><R id="b" x={0.5} y={0.55} r={0.8} s="0 #e9f8f4, .6 #bfe5de, 1 #82c2ba" /><G id="bl" v s="0 #4a5a66, 1 #2f3b45" /></defs><rect width={W} height={H} fill="url(#b)" /><path d="M0 820L1920 474V1080H0Z" fill="#8ccfc4" /><path d={N(14).map((i) => `M${i * 180 - 200} 1080L${i * 180 + 500} ${820 - (i * 180 + 500) * 0.18}`).join('') + N(4).map((i) => `M0 ${880 + i * 80}L1920 ${534 + i * 80}`).join('')} stroke="#a9ded5" strokeWidth={4} />
    {[260, 1660].map((x, i) => <g key={x} transform={`translate(${x} ${i ? 420 : 700})`}><path d="M-110 0L0 -54L110 0V-170L0 -224L-110 -170Z" fill="#d94a43" /><path d="M-110 0L0 54V-116L-110 -170Z" fill="#b8332f" /><path d="M110 0L0 54V-116L110 -170Z" fill="#8f2325" /><path d="M-110 -170L0 -224L110 -170L0 -116Z" fill="#f07a68" />{N(3).map((k) => <circle key={k} cx={-78 + k * 32} cy={-86 + k * 16} r={11} fill={['#ffd25e', '#6ee0b0', '#fff'][Math.floor(t * 21 + k) % 3]} />)}<g transform={`translate(54 -60) scale(.86 1) ${rot(360 * t * 3)}`}>{N(8).map((k) => <rect key={k} x={-7} y={-40} width={14} height={18} fill="#ffd25e" transform={rot(k * 45)} />)}<circle r={28} fill="#ffd25e" /><circle r={11} fill="#8f2325" /></g></g>)}
    <g><path d={P([[-40, bx(-40)[1] - 50], [1960, bx(1960)[1] - 50], [1960, bx(1960)[1] + 50], [-40, bx(-40)[1] + 50]])} fill="url(#bl)" />{N(26).map((i) => { const x = -60 + ((i + fr((Math.floor(t * n) + mv) * 4)) / 26) * 2080; return <path key={i} d={`M${x + 16} ${bx(x)[1] - 50}L${x - 16} ${bx(x)[1] + 50}`} stroke="#5f7280" strokeWidth={6} />; })}<path d={P([[-40, bx(-40)[1] + 50], [1960, bx(1960)[1] + 50], [1960, bx(1960)[1] + 110], [-40, bx(-40)[1] + 110]])} fill="#e5483f" /><path d={`M-40 ${bx(-40)[1] + 62}L1960 ${bx(1960)[1] + 62}`} stroke="#ff8f7c" strokeWidth={7} />{N(11).map((i) => <circle key={i} cx={80 + i * 180} cy={bx(80 + i * 180)[1] + 82} r={17} fill="#ffd25e" stroke="#a12724" strokeWidth={6} />)}{[240, 900, 1560].map((x) => <path key={x} d={`M${x} ${bx(x)[1] + 110}v200h54v-210z`} fill="#3f4d58" />)}</g>
    {N(8).map((i) => { const x = 960 + (i - 4 + mv) * st, p = bx(x), b = (i === 4 && u >= 0.24) || i > 4; return <g key={i} transform={tr(p[0], p[1], 0.9)}><Bear bow={b ? 1 : 0} /></g>; })}
    <g stroke="#31505a" strokeLinejoin="round"><path d="M1330 300V120" stroke="#3f6a74" strokeWidth={70} strokeLinecap="round" /><path d={`M1330 130L${1130 + 10 * dip} ${40 + 130 * dip}L${hx} ${hy - 96}`} stroke="#31505a" strokeWidth={52} fill="none" strokeLinecap="round" /><path d={`M1330 130L${1130 + 10 * dip} ${40 + 130 * dip}L${hx} ${hy - 96}`} stroke="#4fb0a5" strokeWidth={34} fill="none" strokeLinecap="round" /></g><circle cx={1330} cy={130} r={32} fill="#ffd25e" stroke="#31505a" strokeWidth={9} /><circle cx={1130 + 10 * dip} cy={40 + 130 * dip} r={25} fill="#ffd25e" stroke="#31505a" strokeWidth={8} />
    <path d={`M${hx - 34} ${hy - 96}H${hx + 34}V${hy - 62}H${hx - 34}Z`} fill="#31505a" />{[-1, 1].map((s) => <path key={s} d={`M${hx + s * 24} ${hy - 62}L${hx + s * (has ? 34 : 50)} ${hy - 30}L${hx + s * (has ? 20 : 42)} ${hy - 2}`} stroke="#31505a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}{has && <g opacity={u > 0.72 ? seg(u, 0.72, 0.82) : 1}>{Bow(hx, hy, 0.9)}</g>}
  </Sv>;
};
