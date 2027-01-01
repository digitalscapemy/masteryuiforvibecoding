import React from 'react';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Peta metro: 6 laluan miselium, stesen pokok/cendawan; tren nutrien bergerak ulang-alik berterusan. */
const LN: [string, number[][]][] = [['#e8503a', [[120, 320], [420, 320], [620, 520], [1060, 520], [1260, 320], [1800, 320]]], ['#2f9f6b', [[260, 940], [260, 700], [440, 520], [800, 520], [980, 700], [980, 960]]], ['#f2a52c', [[120, 760], [640, 760], [840, 560], [840, 300], [1000, 140], [1240, 140]]], ['#3f7fd0', [[620, 960], [820, 760], [1300, 760], [1480, 580], [1480, 320], [1660, 140]]], ['#9a5fc8', [[1180, 960], [1180, 700], [1380, 500], [1800, 500]]], ['#2fb5b5', [[420, 140], [420, 320], [420, 600], [580, 760], [820, 760]]]];
const LEN = LN.map(([, p]) => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return s; });
const at = (l: number, u: number) => { const s = LEN[l], p = LN[l][1], d = fr(u) * s[s.length - 1]; let i = 0; while (i < s.length - 2 && s[i + 1] < d) i++; const q = (d - s[i]) / (s[i + 1] - s[i]); return [mix(p[i][0], p[i + 1][0], q), mix(p[i][1], p[i + 1][1], q), (Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]) * 180) / Math.PI]; };
const rnd = (p: number[][]) => { let d = `M${p[0]}`; for (let i = 1; i < p.length - 1; i++) { const a = p[i - 1], b = p[i], c = p[i + 1], k = (m: number[], n: number[]) => { const L = Math.hypot(m[0] - n[0], m[1] - n[1]), q = 44 / L; return [n[0] + (m[0] - n[0]) * q, n[1] + (m[1] - n[1]) * q]; }; d += `L${k(a, b)}Q${b} ${k(c, b)}`; } return d + `L${p[p.length - 1]}`; };
const r = mulberry32(99), HY = R(120, () => { const l = Math.floor(r() * 6), u = r(), p = at(l, u), a = r() * TAU, L = 30 + r() * 70; return {d: `M${p[0]} ${p[1]}q${Math.cos(a) * L * 0.5 + (r() - 0.5) * 30} ${Math.sin(a) * L * 0.5 + (r() - 0.5) * 30} ${Math.cos(a) * L} ${Math.sin(a) * L}`, c: LN[l][0]}; });
const SX: [number, number, number][] = [[420, 320, 0], [620, 520, 1], [840, 520, 2], [1480, 320, 0], [820, 760, 1], [1180, 760, 2], [260, 760, 0], [1380, 500, 1], [980, 700, 2]], DT = LN.flatMap(([, p], l) => R(6, (i) => at(l, (i + 0.5) / 6)));
export const G0699MyceliumMetro: React.FC = () => {
  const t = useT();
  const Tree = <g><path d="M-7 26V-4H7V26Z" fill="#7a4c2c" /><path d="M0 -50L30 -6H-30Z" fill="#2f8f4c" /><path d="M0 -66L24 -26H-24Z" fill="#4fb45c" /></g>, Mush = <g><path d="M-9 26Q-5 4 -8 -8H8Q5 4 9 26Z" fill="#f4e4c8" /><path d="M-34 -4Q-28 -42 0 -42Q28 -42 34 -4Z" fill="#e0483a" /><circle cx={-12} cy={-18} r={6} fill="#fff" /><circle cx={10} cy={-24} r={5} fill="#fff" /></g>, Spr = <g><path d="M0 26V-16" stroke="#3f8a3c" strokeWidth={8} /><path d="M0 2Q-34 0 -36 -32Q-4 -30 0 2ZM0 -10Q30 -14 32 -46Q0 -42 0 -10Z" fill="#7fcf5a" /></g>;
  return (
    <Sv bg="#f7f1e2">
      <rect width={W} height={H} fill="#f7f1e2" />{R(17, (i) => <path key={i} d={`M${i * 120} 0V1080M0 ${i * 120}H1920`} stroke="#e9dfc8" strokeWidth={3} />)}
      <path d={wl(-10, W + 10, 60, (x) => 1010 + 20 * Math.sin(x / 210)) + 'V1090H-10Z'} fill="#dcebf0" />
      {HY.map((h, i) => <path key={i} d={h.d} stroke={h.c} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35 + 0.2 * wave(t, 1, i * 0.07)} />)}
      {LN.map(([c, p], i) => <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={rnd(p)} stroke="#f7f1e2" strokeWidth={31} /><path d={rnd(p)} stroke={c} strokeWidth={19} /><path d={rnd(p)} stroke="#ffffff" strokeWidth={4} strokeDasharray="2 22" opacity={0.7} /></g>)}
      {DT.map((d, i) => <circle key={i} cx={d[0]} cy={d[1]} r={10} fill="#fff" stroke="#3a3a3a" strokeWidth={4} />)}
      {/* tren nutrien */}
      {LN.map(([c], l) => R(4, (k) => { const dir = k % 2 ? 1 : -1, u = fr(dir * t * (1 + (l % 2)) + k / 4 + l * 0.13), o = Math.min(1, hp(u) * 7); return <g key={`${l}${k}`} opacity={o}>{R(3, (m) => { const p = at(l, Math.min(0.9999, Math.max(0, u - dir * m * 30 / LEN[l][LEN[l].length - 1]))); return <g key={m} transform={`translate(${p[0]} ${p[1]}) rotate(${p[2]})`}><rect x={-14} y={-14} width={28} height={28} rx={9} fill="#fff" stroke={c} strokeWidth={6} /><circle r={5.5} fill={dir > 0 ? '#f2a52c' : '#3f7fd0'} /></g>; })}</g>; }))}
      {/* stesen pertukaran */}
      {SX.map(([x, y, k], i) => { const q = 1 + 0.07 * pulse(fr(t * 2), fr(i * 0.23), 0.1); return <g key={i} transform={`translate(${x} ${y}) scale(${q})`}><circle r={58} cx={4} cy={6} fill="#3a3a3a" opacity={0.16} /><circle r={56} fill="#ffffff" stroke="#3a3a3a" strokeWidth={9} /><g transform="translate(0 12) scale(0.82)">{[Tree, Mush, Spr][k]}</g></g>; })}
      {LN.map(([c, p], i) => [p[0], p[p.length - 1]].filter((e) => e[0] !== 820).map((e, k) => <g key={`${i}${k}`}><rect x={e[0] - 21} y={e[1] - 21} width={42} height={42} rx={13} fill={c} stroke="#fff" strokeWidth={6} /></g>))}
      <rect x={1330} y={660} width={0} height={0} />
    </Sv>
  );
};
