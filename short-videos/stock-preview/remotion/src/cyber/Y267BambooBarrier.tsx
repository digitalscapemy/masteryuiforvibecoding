import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Dakwat: rumpun buluh rapat yang lentur menghalang kumbang merah; mereka merapat, buluh melentur, lalu berpatah balik. */
const R = mulberry32(267);
type St = {x: number; w: number; o: number; seg: number; p: number; c: number; lean: number};
const mk = (n: number, a: number, b: number, w: number, o: number, c: number): St[] => Array.from({length: n}, (_, i) => ({x: a + ((i + 0.2 + R() * 0.6) / n) * (b - a), w: w * (0.8 + R() * 0.45), o: o * (0.8 + R() * 0.2), seg: 128 + R() * 60, p: R(), c, lean: (R() - 0.5) * 50}));
const FAR = mk(16, 760, 1900, 16, 0.22, 0), MID = mk(12, 820, 1880, 30, 0.5, 1), NEAR = mk(8, 880, 1840, 52, 0.92, 2);
const COL = [['#7d8a84', '#a7b1a8'], ['#4b5c50', '#8a9c84'], ['#1f2b24', '#5b7359']];
const LV = Array.from({length: 92}, () => { const l = Math.floor(R() * 3), s = [FAR, MID, NEAR][l]; return {l, k: Math.floor(R() * s.length), y: 60 + R() * 760, a: (R() > 0.5 ? 0 : 180) + (R() - 0.5) * 50 + 14, s: 0.6 + R() * 0.75, p: R()}; });
const BG = Array.from({length: 5}, () => ({y: 630 + R() * 300, p: R(), s: 0.8 + R() * 0.5}));
const FALL = Array.from({length: 7}, () => ({x: 200 + R() * 1500, p: R(), k: 1, q: R()}));

const Beetle: React.FC<{l: number}> = ({l}) => <g>{[-1, 1].map((s) => [-20, 2, 22].map((x, i) => <path key={`${s}${i}`} d={`M${x} ${s * 18}L${x - 6 + 9 * Math.sin(l + i * 2.1 + s)} ${s * 36}L${x - 16 + 13 * Math.sin(l + i * 2.1 + s)} ${s * 50}`} stroke="#1a1614" strokeWidth={5} fill="none" strokeLinecap="round" />))}<path d="M-44 0C-42 -30 14 -34 30 -20L34 0L30 20C14 34 -42 30 -44 0Z" fill="#b8322a" /><path d="M-40 -8C-30 -26 6 -28 20 -18C0 -16 -20 -12 -40 -8Z" fill="#dd6a55" opacity={0.75} /><path d="M-42 0H32M30 -20C40 -18 50 -10 52 0C50 10 40 18 30 20Z" fill="#1a1614" stroke="#1a1614" strokeWidth={4} /><path d="M50 -7Q66 -16 72 -26M50 7Q66 16 72 26" stroke="#1a1614" strokeWidth={4.5} fill="none" strokeLinecap="round" /></g>;

export const Y267BambooBarrier: React.FC = () => {
  const t = useT();
  const bugs = BG.map((b) => { const u = (t + b.p) % 1; const f = u < 0.44 ? u / 0.44 : u < 0.56 ? 1 : 1 - (u - 0.56) / 0.44, x = -120 + 960 * f, turn = u < 0.48 ? 0 : u < 0.56 ? (u - 0.48) / 0.08 : 1, press = Math.exp(-(((u - 0.46) / 0.05) ** 2)); return {...b, u, x: x + press * 16, turn, press}; });
  const bend = (s: St, y: number) => { const k = (980 - y) / 980; let d = s.lean * k + (10 + 16 * k) * k * wave(t, 1, -s.x / 2200) + 6 * k * wave(t, 3, s.p); for (const b of bugs) d += b.press * 34 * Math.exp(-(((s.x - 890) / 170) ** 2)) * Math.exp(-(((y - b.y) / 260) ** 2)); return s.x + d; };
  const stalk = (s: St, i: number) => { const n = Math.ceil(1080 / s.seg), o: React.ReactNode[] = []; for (let j = 0; j < n; j++) { const y0 = 1000 - j * s.seg, y1 = y0 - s.seg + 7, a = bend(s, y0), b = bend(s, y1), w = s.w / 2; o.push(<g key={j}><path d={`M${a - w} ${y0}Q${(a + b) / 2 - w * 0.82} ${(y0 + y1) / 2} ${b - w} ${y1}H${b + w}Q${(a + b) / 2 + w * 0.82} ${(y0 + y1) / 2} ${a + w} ${y0}Z`} fill={COL[s.c][0]} /><path d={`M${a - w * 0.5} ${y0 - 8}Q${(a + b) / 2 - w * 0.36} ${(y0 + y1) / 2} ${b - w * 0.5} ${y1 + 10}`} stroke={COL[s.c][1]} strokeWidth={s.w * 0.24} fill="none" opacity={0.75} strokeLinecap="round" /><path d={`M${b - w * 1.16} ${y1 - 2}Q${b} ${y1 + 5} ${b + w * 1.16} ${y1 - 2}`} stroke={COL[s.c][0]} strokeWidth={s.w * 0.15} fill="none" strokeLinecap="round" /></g>); } return <g key={i} opacity={s.o}>{o}</g>; };
  const leaves = (l: number) => LV.filter((v) => v.l === l).map((v, i) => { const s = [FAR, MID, NEAR][l][v.k], x = bend(s, v.y); return <g key={i} transform={`translate(${x} ${v.y}) rotate(${v.a + 9 * wave(t, 2, v.p)}) scale(${v.s * (0.6 + l * 0.3)})`} opacity={[0.25, 0.55, 0.92][l]}>{[-24, 2, 26].map((a, k) => <path key={a} transform={`rotate(${a})`} d={`M8 0C40 -16 100 -14 ${150 - k * 14} 2C100 12 40 12 8 0Z`} fill={COL[l][0]} />)}</g>; });
  return (
    <AbsoluteFill style={{background: '#f2ecdf'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="p" cx="0.4" cy="0.4" r="0.85"><stop offset="0" stopColor="#faf6ec" /><stop offset="0.7" stopColor="#eee6d4" /><stop offset="1" stopColor="#d2c6ac" /></radialGradient><radialGradient id="m"><stop offset="0" stopColor="#f7f2e6" stopOpacity="0.92" /><stop offset="1" stopColor="#f7f2e6" stopOpacity="0" /></radialGradient><radialGradient id="g"><stop offset="0" stopColor="#ffe9b0" stopOpacity="0.9" /><stop offset="1" stopColor="#ffe9b0" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#p)" />
        {[[300, 260, 420, 90], [1200, 200, 560, 110], [600, 460, 500, 70]].map(([x, y, a, b], i) => <ellipse key={i} cx={x + 30 * wave(t, 1, i * 0.3)} cy={y} rx={a} ry={b} fill="#b9bfb4" opacity={0.13} />)}
        <circle cx={1500} cy={620} r={430} fill="url(#g)" opacity={0.75 + 0.15 * wave(t, 2)} />
        {FAR.map(stalk)}{leaves(0)}
        {/* pelayan yang dilindungi, samar di belakang */}
        <g transform="translate(1500 700)" opacity={0.8}>{[-130, 0, 130].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? -20 : 0})`}><path d="M-48 -170C-20 -176 30 -174 50 -168C52 -90 50 0 48 60C20 66 -30 64 -50 58C-52 -10 -52 -100 -48 -170Z" fill="#3b4a42" />{[0, 1, 2, 3].map((k) => <g key={k}><path d={`M-34 ${-140 + k * 48}H14`} stroke="#c9d3c4" strokeWidth={8} opacity={0.7} strokeLinecap="round" /><circle cx={32} cy={-140 + k * 48} r={6} fill="#ffd36b" opacity={0.6 + 0.4 * wave(t, 3, i * 0.3 + k * 0.2)} /></g>)}</g>)}</g>
        {[[1300, 820, 520, 90, 0], [1700, 700, 380, 80, 0.4]].map(([x, y, a, b, p], i) => <ellipse key={i} cx={x + 50 * wave(t, 1, p)} cy={y} rx={a} ry={b} fill="url(#m)" />)}
        {MID.map(stalk)}{leaves(1)}
        <path d="M0 980C500 950 1200 990 1920 960V1080H0Z" fill="#2a332c" opacity={0.6} /><path d="M0 1020C600 990 1300 1030 1920 1000V1080H0Z" fill="#1b221d" opacity={0.75} />
        {NEAR.map(stalk)}{leaves(2)}
        {bugs.map((b, i) => <g key={i}><ellipse cx={b.x} cy={b.y + 40 * b.s} rx={54 * b.s} ry={9 * b.s} fill="#4a4a40" opacity={0.25} /><g transform={`translate(${b.x} ${b.y + 5 * wave(t, 5, b.p)}) rotate(${180 * b.turn * (i % 2 ? 1 : -1)}) scale(${b.s * 1.15})`}><Beetle l={6.2832 * t * 18 + i} /></g>{b.press > 0.2 ? [-28, 0, 28].map((a) => <path key={a} transform={`translate(${b.x + 80} ${b.y}) rotate(${a})`} d={`M10 0h${34 * b.press}`} stroke="#b8322a" strokeWidth={6} opacity={b.press} strokeLinecap="round" />) : null}</g>)}
        {FALL.map((f, i) => { const u = (f.p + t * f.k) % 1; return <path key={i} transform={`translate(${f.x + 90 * Math.sin(u * 9 + i) - 120 * u} ${-40 + 1130 * u}) rotate(${60 * Math.sin(u * 9 + i) + 40})`} d="M-34 0C-12 -11 18 -10 36 0C18 9 -12 9 -34 0Z" fill="#4b5c50" opacity={0.75} />; })}
        <path d="M60 940h54v54h-54z" fill="#b8322a" opacity={0.9} /><path d="M72 954h30M72 967h30M87 954v28M72 982h30" stroke="#f7f2e6" strokeWidth={0} />
        <circle cx={87} cy={967} r={14} fill="none" stroke="#f7f2e6" strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
