import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca patri: rakit kayu berisi peti melalui jeram deras antara batu; jalur air kaca mengalir dan cahaya bergerak di sebalik kepingan. */
const LD = '#15161c', r = mulberry32(399);
const BLU = ['#0f5fa8', '#1f86c8', '#3fb0dd', '#7fd2ea', '#0b437f', '#2a9bb8'], GRN = ['#1f7a4d', '#3a9a58', '#6fb84e', '#14593f', '#8fcb5e'];
type P2 = [number, number];
// jalur sungai: lengkung dari kiri atas ke kanan bawah, u merentas lebar
const mid = (s: number): P2 => [-120 + s * 2160, 250 + 640 * Math.max(0, s) ** 1.25 + 70 * Math.sin(s * 7)], wd = (s: number) => 150 + 190 * s;
const pt = (s: number, u: number): P2 => { const [x, y] = mid(s), [a, b] = mid(s + 0.01), l = Math.hypot(a - x, b - y); return [x - ((b - y) / l) * u * wd(s), y + ((a - x) / l) * u * wd(s)]; };
const NL = 7, NC = 15, OFF = Array.from({length: NL}, () => r()), COL = Array.from({length: NL}, (_, i) => Array.from({length: NC}, (_, k) => BLU[(i * 2 + (k % 5) * 5 + ((k % 5) * i) % 3) % 6]));
const D = (p: P2[]) => 'M' + p.map((v) => v.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const LEAFP: {p: P2[]; c: string; k: number}[] = [];
for (const s of [-1, 1]) for (let i = 0; i < 13; i++) for (let j = 0; j < 4; j++) { const q = (a: number, b: number): P2 => { const ss = a / 12.99, [x, y] = pt(Math.min(1, ss), s), o = b * (150 + 16 * Math.sin(a * 3 + b)); return [x + (s > 0 ? -o * 0.36 : o * 0.36) + 26 * Math.sin(a * 2.3 + b * 4), y + s * o]; }; LEAFP.push({p: [q(i, j), q(i + 1, j), q(i + 1, j + 1), q(i, j + 1)], c: j > 1 && s < 0 ? ['#f2a33c', '#f7c65e', '#ee7f3a', '#f9dc8a'][(i + j) % 4] : GRN[(i * 2 + j * 3) % 5], k: r()}); }
const ROCK: [number, number, number][] = [[0.3, 0.55, 1], [0.46, -0.62, 1.2], [0.72, 0.6, 1.35], [0.86, -0.5, 1.2]];
export const W399RapidsRaft: React.FC = () => {
  const t = useT(), rs = 0.575 + 0.02 * wave(t, 1), ru = 0.05 + 0.16 * wave(t, 1, 0.25), [rx, ry] = pt(rs, ru), rot = 21 + 8 * wave(t, 2) + 4 * wave(t, 3, 0.3), hv = 15 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: LD}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="l399"><stop offset="0" stopColor="#fff" stopOpacity=".42" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="#f7c65e" />
      {/* langit kaca kanan atas: sinar */}{Array.from({length: 11}, (_, i) => { const a = (i / 11) * Math.PI * 0.62 + 1.45, b = ((i + 1) / 11) * Math.PI * 0.62 + 1.45, q = (v: number, R: number): P2 => [1620 + Math.cos(v) * R, 130 + Math.sin(v) * R]; return <path key={i} d={D([q(a, 150), q(b, 150), q(b, 1900), q(a, 1900)])} fill={['#f9dc8a', '#f7c65e', '#f2a33c'][i % 3]} stroke={LD} strokeWidth={9} />; })}
      {LEAFP.filter((l) => l.p.some((v) => v[1] > -80 && v[1] < 1160)).map((l, i) => <g key={i}><path d={D(l.p)} fill={l.c} stroke={LD} strokeWidth={9} strokeLinejoin="round" /><path d={D(l.p)} fill="#fff" opacity={0.1 + 0.1 * wave(t, 1, l.k)} /></g>)}
      <circle cx={1620} cy={130} r={150} fill="#ffefb8" stroke={LD} strokeWidth={11} /><circle cx={1620} cy={130} r={92} fill="#fffbe6" stroke={LD} strokeWidth={7} />
      {/* air mengalir dalam lorong kaca */}
      <path d={D([...Array.from({length: 40}, (_, i) => pt(i / 39, -1)), ...Array.from({length: 40}, (_, i) => pt(1 - i / 39, 1))])} fill={BLU[4]} />
      {Array.from({length: NL}, (_, i) => { const u0 = -1 + (i * 2) / NL, u1 = u0 + 2 / NL; return Array.from({length: NC + 1}, (_, k) => { const raw = (((k + OFF[i] + t * 5) % NC) + NC) % NC, a = raw / (NC - 1) - 0.07, b = a + 1 / (NC - 1); if (k === NC) return null; const wob = (s: number, u: number) => pt(Math.max(-0.02, Math.min(1.04, s)), u + (Math.abs(u) < 0.98 ? 0.045 * Math.sin(s * 23 + i * 2 + TAU * t * 2) : 0)); const n = 5, P = [...Array.from({length: n}, (_, q) => wob(a + ((b - a) * q) / (n - 1), u0)), ...Array.from({length: n}, (_, q) => wob(b - ((b - a) * q) / (n - 1), u1))]; return <path key={`${i}${k}`} d={D(P)} fill={COL[i][k]} stroke={LD} strokeWidth={6.5} strokeLinejoin="round" />; }); })}
      {[-1, 1].map((s) => <path key={s} d={`M${Array.from({length: 40}, (_, i) => pt(i / 39, s).join(' ')).join('L')}`} fill="none" stroke={LD} strokeWidth={17} strokeLinejoin="round" />)}
      {/* batu dan buih */}
      {ROCK.map(([s, u, k], i) => { const [x, y] = pt(s, u); return <g key={i} transform={`translate(${x} ${y}) scale(${k})`} stroke={LD} strokeWidth={8} strokeLinejoin="round">{Array.from({length: 7}, (_, j) => { const q = 1 + 0.12 * wave(t, 3, j * 0.19 + i * 0.3), a = -2.7 + j * 0.42; return <circle key={j} cx={Math.cos(a) * 82 * q - 8} cy={Math.sin(a) * 50 * q + 10} r={25 - Math.abs(j - 3) * 3} fill={j % 2 ? '#f4fbff' : '#cdeef8'} />; })}<path d="M-78 34L-60 -22L-14 -56L10 -8L-20 38Z" fill="#a98ac4" /><path d="M-14 -56L44 -40L82 8L10 -8Z" fill="#c9b0dc" /><path d="M10 -8L82 8L66 42L-20 38Z" fill="#6f5596" /></g>; })}
      {/* rakit */}
      {[0, 1, 2, 3, 4, 5].map((i) => { const q = (t * 4 + i / 6) % 1; return <circle key={i} cx={rx - 130 - q * 110} cy={ry - 26 - q * 60 + (i % 2) * 74} r={19 * (1 - q) + 5} fill="#f4fbff" stroke={LD} strokeWidth={6} opacity={1 - q * 0.75} />; })}
      <g transform={`translate(${rx} ${ry + hv * 0.7}) rotate(${rot}) scale(1.16)`} stroke={LD} strokeWidth={8} strokeLinejoin="round">{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${i * 6} ${-54 + i * 27})`}><path d="M-150 -13H140C156 -13 156 14 140 14H-150C-166 14 -166 -13 -150 -13Z" fill={['#c9793a', '#e09a52', '#b5642c', '#d98a44', '#a8581f'][i]} /><ellipse cx={142} rx={11} ry={13} fill="#f7d79a" /></g>)}{[-92, 84].map((x) => <path key={x} d={`M${x - 10} -72L${x + 12} 72H${x + 32}L${x + 10} -72Z`} fill="#f9dc8a" />)}
        {[[-54, -76, 1, '#d8362e', '#f0644a', '#9c1f22'], [38, -56, 0.86, '#1f8a5a', '#4fb878', '#125c3c'], [-14, -146, 0.74, '#e9a52e', '#ffd56a', '#b0741a']].map(([x, y, s, a, b, c]) => <g key={+x} transform={`translate(${x} ${y}) scale(${s}) rotate(${2 * wave(t, 3, +x / 90)})`}><path d="M-50 -24L6 -10V62L-50 46Z" fill={a as string} /><path d="M6 -10L56 -30V40L6 62Z" fill={c as string} /><path d="M-50 -24L0 -44L56 -30L6 -10Z" fill={b as string} /></g>)}
        <path d="M96 -40V-190" strokeWidth={13} /><path d={`M96 -188C130 ${-196 + 10 * wave(t, 4)} 150 ${-170 - 10 * wave(t, 4)} 186 ${-180 + 9 * wave(t, 4, 0.2)}L180 ${-134 + 9 * wave(t, 4, 0.2)}C150 ${-128 - 8 * wave(t, 4)} 130 ${-150 + 8 * wave(t, 4)} 96 -142Z`} fill="#d8362e" /></g>
      {/* cahaya melalui kaca */}{[0, 1].map((i) => { const q = (t + i * 0.5) % 1; return <circle key={i} cx={-300 + q * (W + 600)} cy={300 + i * 420} r={430} fill="url(#l399)" />; })}
      <path d="M13 13H1907V1067H13Z" fill="none" stroke={LD} strokeWidth={30} />
    </svg></AbsoluteFill>
  );
};
