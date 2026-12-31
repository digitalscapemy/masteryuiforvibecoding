import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, pulse} from '../lib';

/** Knolling dari atas: avokado, tomato, beri, kacang, brokoli, salmon disusun jadi hati; setiap bahan bergoyang bergilir. */
const Sh: React.FC<{rx: number; ry: number}> = ({rx, ry}) => <ellipse cx={9} cy={13} rx={rx} ry={ry} fill="#6b5a3e" opacity={0.22} />;
const I: Record<string, React.ReactNode> = {
  avo: <><Sh rx={46} ry={62} /><path d="M0 -66C26 -66 28 -24 42 4C56 34 34 64 0 64C-34 64 -56 34 -42 4C-28 -24 -26 -66 0 -66Z" fill="#3f5e2a" /><path d="M0 -57C19 -57 21 -20 34 6C46 32 27 55 0 55C-27 55 -46 32 -34 6C-21 -20 -19 -57 0 -57Z" fill="#c9d977" /><path d="M0 -48C13 -48 16 -14 26 8C36 28 22 46 0 46C-22 46 -36 28 -26 8C-16 -14 -13 -48 0 -48Z" fill="#eef0b0" /><circle cy={18} r={22} fill="#7d4a2a" /><circle cx={-6} cy={11} r={7} fill="#b27a4f" /></>,
  tom: <><Sh rx={37} ry={36} /><circle r={36} fill="#d8362f" /><circle cx={-3} cy={-3} r={31} fill="#ea4f42" /><ellipse cx={-13} cy={-15} rx={9} ry={5} fill="#ffc2b3" transform="rotate(-35 -13 -15)" />{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`rotate(${i * 72})`} d="M0 0Q6 -10 0 -23Q-6 -10 0 0Z" fill="#4d8b3c" />)}<circle r={4} fill="#36682b" /></>,
  blu: <>{[[-19, -9], [18, -12], [0, 18]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Sh rx={18} ry={18} /><circle r={19} fill="#3c4c8e" /><circle cx={-2} cy={-2} r={15} fill="#5367ae" /><path d="M0 -7L3 -2L8 -1L4 3L5 8L0 5L-5 8L-4 3L-8 -1L-3 -2Z" fill="#26315f" /></g>)}</>,
  str: <><Sh rx={31} ry={38} /><path d="M-32 -20C-34 12 -14 42 0 46C14 42 34 12 32 -20C20 -36 -20 -36 -32 -20Z" fill="#d92b3c" /><path d="M-24 -17C-24 8 -10 32 0 36C8 30 10 -10 4 -27C-8 -29 -20 -27 -24 -17Z" fill="#ef5160" />{[[-15, -6], [0, -10], [15, -6], [-9, 9], [8, 9], [0, 24]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={2.4} ry={3.6} fill="#ffdf8f" />)}{[-60, -25, 0, 25, 60].map((r) => <path key={r} transform={`translate(0 -27) rotate(${r})`} d="M0 6Q8 -8 0 -22Q-8 -8 0 6Z" fill="#58963f" />)}</>,
  wal: <><Sh rx={36} ry={32} /><ellipse rx={36} ry={32} fill="#a8753f" /><ellipse cx={-2} cy={-2} rx={30} ry={26} fill="#cf9b5e" /><path d="M0 -27V24M-6 -20Q-26 -16 -20 -2Q-30 8 -14 18M6 -20Q26 -16 20 -2Q30 8 14 18M-7 -4Q-14 4 -7 12M7 -4Q14 4 7 12" stroke="#85572b" strokeWidth={5} fill="none" strokeLinecap="round" /></>,
  bro: <><Sh rx={42} ry={40} /><path d="M-11 6L-15 46H15L11 6Z" fill="#a9c26f" />{[[-24, -4, 20], [24, -4, 20], [0, -24, 24], [-12, 6, 17], [12, 6, 17], [-19, -22, 16], [19, -22, 16]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#4f8f3e' : '#3f7a34'} />)}{[[-27, -9], [-6, -32], [10, -26], [22, -9], [-10, 1], [9, 4], [-20, -26], [2, -14]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5.5} fill="#82b75c" />)}</>,
  sal: <><Sh rx={56} ry={34} /><path d="M-60 6C-54 -34 20 -44 58 -20C66 -8 58 22 40 28C0 36 -46 36 -60 6Z" fill="#f47f5b" /><path d="M-60 6C-54 -34 20 -44 58 -20" stroke="#aab4b8" strokeWidth={9} fill="none" strokeLinecap="round" />{[-34, -12, 10, 32].map((x) => <path key={x} d={`M${x} -24Q${x + 16} 0 ${x} 26`} stroke="#ffc5a8" strokeWidth={5} fill="none" strokeLinecap="round" />)}</>,
  alm: <>{[[-16, 6, -22], [15, -4, 28]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}><Sh rx={13} ry={24} /><path d="M0 -28C17 -10 17 16 0 27C-17 16 -17 -10 0 -28Z" fill="#b06f3c" /><path d="M-5 -14Q-8 4 -3 18M2 -18Q4 2 3 20" stroke="#7d4a25" strokeWidth={3} fill="none" strokeLinecap="round" /></g>)}</>,
  gar: <><Sh rx={33} ry={33} /><path d="M0 -42Q5 -28 12 -22C36 -14 40 16 22 28C10 36 -10 36 -22 28C-40 16 -36 -14 -12 -22Q-5 -28 0 -42Z" fill="#f7efe4" /><path d="M0 -30C-12 -10 -14 12 -8 31M0 -30C12 -10 14 12 8 31M-9 -22C-28 -4 -28 14 -20 27M9 -22C28 -4 28 14 20 27" stroke="#cdb7ad" strokeWidth={3} fill="none" /></>,
  spi: <><Sh rx={30} ry={44} /><path d="M0 52V-30" stroke="#8db35c" strokeWidth={7} strokeLinecap="round" /><path d="M0 26C-40 22 -40 -30 0 -56C40 -30 40 22 0 26Z" fill="#4c8a3a" /><path d="M0 22V-46M0 8L-20 -8M0 -10L-20 -26M0 8L20 -8M0 -10L20 -26" stroke="#93c16a" strokeWidth={3.4} fill="none" strokeLinecap="round" /></>,
  ora: <><Sh rx={38} ry={38} /><circle r={38} fill="#ef8a24" /><circle r={32} fill="#fff0cf" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -4L10 -26Q0 -33 -10 -26Z" fill="#f9a63e" stroke="#f9a63e" strokeWidth={3} strokeLinejoin="round" />)}</>,
};
const RD: Record<string, number> = {avo: 64, tom: 42, blu: 42, str: 44, wal: 42, bro: 50, sal: 60, alm: 34, gar: 42, spi: 48, ora: 43};
const R = mulberry32(1294);
const PL: {k: string; x: number; y: number; r: number; o: number}[] = [];
// tiga lingkaran hati sepusat; jarak antara bahan ikut jejarinya
const hp = (a: number, s: number) => [16 * Math.sin(a) ** 3 * s, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * s];
const SEQ = [[26.5, ['avo', 'tom', 'bro', 'str', 'blu', 'sal', 'spi', 'wal', 'ora', 'avo', 'gar', 'str', 'alm', 'blu', 'tom', 'bro', 'wal', 'str', 'ora', 'spi', 'blu', 'sal', 'tom', 'gar', 'bro', 'avo', 'str', 'wal']], [18.2, ['ora', 'blu', 'str', 'wal', 'tom', 'spi', 'bro', 'alm', 'blu', 'tom', 'gar', 'str', 'ora', 'wal', 'bro', 'blu', 'tom', 'spi']], [10, ['tom', 'blu', 'avo', 'str', 'alm', 'ora', 'wal', 'bro', 'blu']], [2.8, ['str', 'tom']]] as [number, string[]][];
for (const [s, ks] of SEQ) {
  const P = Array.from({length: 1201}, (_, i) => hp((i / 1200) * TAU + 0.12, s)), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tot = L[1200], use: string[] = []; let sum = 0; for (let i = 0; sum < tot && i < 60; i++) { const k = ks[i % ks.length]; if (sum + RD[k] * 2 > tot * 1.03) break; use.push(k); sum += RD[k] * 2; }
  let d = 0; for (const k of use) { const w = (RD[k] * 2 * tot) / sum, m = d + w / 2; d += w; const q = P[Math.max(0, L.findIndex((l) => l >= m))]; if (PL.every((o) => Math.hypot(o.x - q[0], o.y - q[1] + 28) > (RD[o.k] + RD[k]) * 0.84)) PL.push({k, x: q[0], y: q[1] - 28, r: (R() - 0.5) * 60, o: R()}); }
}
export const D129HeartPantry: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#f3e9d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.38" cy="0.3" r="0.9"><stop offset="0" stopColor="#fdf7ea" /><stop offset="0.6" stopColor="#f2e6cf" /><stop offset="1" stopColor="#dcc8a5" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${i * 160 + 20} 0V1080`} stroke="#d3bd96" strokeWidth={2.4} opacity={0.35} />)}
        <g transform="translate(960 536) scale(0.98)">
          {PL.map((p, i) => { const a = Math.atan2(p.y, p.x) / TAU + 0.5, d = Math.hypot(p.x, p.y) / 420, h = pulse(t * 2, a * 1, 0.09), b = pulse(t * 5, d * 0.4 + 0.2, 0.16); return <g key={i} transform={`translate(${p.x * (1 + 0.022 * b)} ${p.y * (1 + 0.022 * b) - h * 12}) rotate(${p.r + h * 26 * (i % 2 ? 1 : -1)}) scale(${1 + 0.15 * h})`}>{I[p.k]}</g>; })}
        </g>
        {/* daun pasli dan biji tabur di tepi */}
        {[[130, 170, 20], [1790, 910, 200], [1800, 150, 120], [120, 930, -40]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 8 * Math.sin(TAU * (t + i * 0.25))}) scale(1.25)`}>{I.spi}</g>)}
        {Array.from({length: 26}, (_, i) => { const s = i % 2 ? 1 : -1, x = 960 + s * (640 + ((i * 97) % 280)), y = 90 + ((i * 173) % 900); return <ellipse key={i} cx={x} cy={y} rx={9} ry={5} transform={`rotate(${i * 50} ${x} ${y})`} fill={i % 3 ? '#c79a5a' : '#8f6a3a'} opacity={0.75} />; })}
      </svg>
    </AbsoluteFill>
  );
};
