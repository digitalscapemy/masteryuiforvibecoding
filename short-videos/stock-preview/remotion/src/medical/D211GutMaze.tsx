import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Line art: usus kecil sebagai labirin paip berliku, dikelilingi usus besar beruas. Titik nutrien bergerak sepanjang laluan. */
type S = {l: number; at: (u: number) => [number, number]; d: string};
const line = (a: number[], b: number[]): S => ({l: Math.hypot(b[0] - a[0], b[1] - a[1]), at: (u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], d: `L${b[0]} ${b[1]}`});
const arc = (cx: number, cy: number, r: number, a0: number, a1: number): S => ({
  l: Math.abs(a1 - a0) * r, at: (u) => {const a = a0 + (a1 - a0) * u; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];},
  d: `A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${(cx + Math.cos(a1) * r).toFixed(1)} ${(cy + Math.sin(a1) * r).toFixed(1)}`,
});
const PI = Math.PI;
// usus kecil: selang-seli menegak dan mendatar
const X0 = 660, X1 = 1260, seg: S[] = [];
let cur = [X0 + 40, 300];
const START = [...cur];
const L = (x: number, y: number) => {seg.push(line(cur, [x, y])); cur = [x, y];};
const A = (cx: number, cy: number, r: number, a0: number, a1: number) => {seg.push(arc(cx, cy, r, a0, a1)); cur = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r];};
L(X1 - 40, 300); A(X1 - 40, 340, 40, -PI / 2, PI / 2); L(1120, 380);
A(1120, 420, 40, -PI / 2, -PI); // turun ke lajur menegak
[1080, 1000, 920, 840, 760, 680].forEach((x, i, a) => {
  if (i % 2 === 0) { L(x, 560); if (a[i + 1]) A(x - 40, 560, 40, 0, PI); } else { L(x, 420); if (a[i + 1]) A(x - 40, 420, 40, 0, -PI); }
});
// lajur akhir naik (680, 420) belok kiri turun
A(640, 420, 40, 0, -PI); L(600, 640); A(640, 640, 40, PI, PI / 2); L(X1 - 100, 680); A(X1 - 100, 640, 40, PI / 2, 0); L(X1 - 60, 460); A(X1 - 20, 460, 40, -PI, 0); L(X1 + 20, 720); A(X1 - 20, 720, 40, 0, PI / 2);
L(640, 760); A(640, 800, 40, -PI / 2, -PI); // ke bawah kiri
A(560, 800, 40, 0, PI / 2);
const D1 = `M${START}` + seg.map((s) => s.d).join('');
// usus besar
const seg2: S[] = [];
const add = (s: S) => seg2.push(s);
add(line([520, 840], [470, 840])); add(arc(470, 780, 60, PI / 2, PI)); add(line([410, 780], [410, 250])); add(arc(500, 250, 90, PI, PI * 1.5)); add(line([500, 160], [1420, 160])); add(arc(1420, 250, 90, -PI / 2, 0)); add(line([1510, 250], [1510, 800])); add(arc(1430, 800, 80, 0, PI / 2)); add(line([1430, 880], [1060, 880])); add(arc(1060, 960, 80, -PI / 2, -PI)); add(line([980, 960], [980, 1140]));
const D2 = 'M520 840' + seg2.map((s) => s.d).join('');
const walk = (ss: S[]) => {const T = ss.reduce((a, s) => a + s.l, 0); return {T, at: (u: number) => {let d = (((u % 1) + 1) % 1) * T; for (const s of ss) {if (d <= s.l) return s.at(d / s.l); d -= s.l;} return ss[ss.length - 1].at(1);}};};
const P1 = walk(seg), P2 = walk(seg2);
const N1 = 36, N2 = 16, C = ['#ffd166', '#7ce0c3', '#ff8fa3', '#f4f1de'];

export const D211GutMaze: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#10183a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#23306b" /><stop offset="1" stopColor="#0c1230" /></radialGradient>
          <pattern id="dt" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="20" cy="20" r="1.8" fill="#7f8fd6" opacity="0.35" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#dt)" />
        {/* kolon beruas */}
        {[0, 1, 2].map((k) => (
          <g key={k}>{Array.from({length: 62}, (_, i) => {
            const [x, y] = P2.at((i + 0.5) / 62), q = 53 + 5 * Math.sin(TAU * (3 * t - i / 9));
            return <circle key={i} cx={x} cy={y} r={k === 0 ? q + 5 : k === 1 ? q : q - 15} fill={['#ff9d8a', '#2b2350', '#372b61'][k]} />;
          })}</g>
        ))}
        {/* usus kecil */}
        <path d={D1} stroke="#ffe9d6" strokeWidth={66} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={D1} stroke="#b9445e" strokeWidth={54} fill="none" strokeLinecap="round" />
        <path d={D1} stroke="#d85d72" strokeWidth={40} fill="none" strokeLinecap="round" />
        <path d={D1} stroke="#ffb3a7" strokeWidth={26} fill="none" strokeDasharray="3 17" strokeDashoffset={-t * 20 * 14} opacity={0.6} />
        {/* gelombang peristalsis */}
        {Array.from({length: 9}, (_, i) => <path key={i} d={D1} stroke="#fff3e0" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={`90 ${P1.T / 9 - 90}`} strokeDashoffset={-(t * 2 + i) * (P1.T / 9)} opacity={i ? 0 : 0.32} transform="translate(-7 -9)" />)}
        {Array.from({length: N1}, (_, i) => {
          const [x, y] = P1.at((i + t * 4) / N1), c = C[i % 4], o = Math.min(1, ((i + t * 4) % N1) * 1.2, (N1 - ((i + t * 4) % N1)) * 1.2);
          return <g key={i} transform={`translate(${x} ${y}) scale(${o}) rotate(${t * 360 + (i % 4) * 40})`}>{i % 4 === 0 ? <path d="M0 -15L14 10H-14Z" fill={c} stroke={c} strokeWidth={5} strokeLinejoin="round" /> : i % 4 === 1 ? <circle r={13} fill={c} /> : i % 4 === 2 ? <rect x={-11} y={-11} width={22} height={22} rx={5} fill={c} /> : <path d="M0 -15L13 -7V8L0 15L-13 8V-7Z" fill={c} />}</g>;
        })}
        {Array.from({length: N2}, (_, i) => {const v = (i + t * 2) % N2, [x, y] = P2.at(v / N2); return <circle key={i} cx={x} cy={y} r={(17 + 3 * wave(t, 3, (i % 2) * 0.3)) * Math.min(1, v * 1.5)} fill="#c98a63" stroke="#f2c49b" strokeWidth={4} />;})}
        {/* apendiks */}
        <path d={`M440 878C${430 + wave(t, 2) * 5} 930 ${470 + wave(t, 2) * 9} 950 ${456 + wave(t, 2) * 14} 990`} stroke="#ff9d8a" strokeWidth={32} fill="none" strokeLinecap="round" /><path d={`M440 878C${430 + wave(t, 2) * 5} 930 ${470 + wave(t, 2) * 9} 950 ${456 + wave(t, 2) * 14} 990`} stroke="#372b61" strokeWidth={20} fill="none" strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
