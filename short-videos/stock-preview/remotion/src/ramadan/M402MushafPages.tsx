import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Mushaf berhias di meja senja; halaman (hanya hiasan, tiada tulisan) diselak dari kiri ke kanan. */
type P3 = [number, number, number];
const cam = ([x, y, z]: P3): [number, number] => { const p = 1500 / (1500 + z * 0.8 - y * 0.55); return [960 + x * p * 1.18, 748 - (z * 0.62 + y * 0.84) * p * 1.12]; };
const PW = 500, PH = 620;
const N = 14;
/** titik muka surat: r 0..1 dari tulang belakang, v 0..1 bawah ke atas, a sudut 0 (kanan) .. PI (kiri) */
const page = (r: number, v: number, a: number, h = 0): P3 => {
  const c = Math.cos(a), bend = Math.sin(a) * 0.55; let x = 0, y = 0;
  const n = Math.max(1, Math.round(r * N));
  for (let i = 0; i < n; i++) { const q = ((i + 0.5) / n) * r, d = a + bend * (0.5 - q) * 2 * (c >= 0 ? 1 : -1) * Math.min(1, Math.abs(c) * 2); x += (Math.cos(d) * r * PW) / n; y += (Math.sin(d) * r * PW) / n; }
  return [x, y + 30 * Math.sin(Math.PI * Math.min(1, r * 1.05) ** 0.6) * Math.abs(c) + h, (v - 0.5) * PH];
};
const path = (pts: [number, number][], a: number, close = true, h = 0) => 'M' + pts.map(([r, v]) => cam(page(r, v, a, h)).map((n) => n.toFixed(1)).join(' ')).join('L') + (close ? 'Z' : '');
const rect = (r0: number, v0: number, r1: number, v1: number): [number, number][] => {
  const o: [number, number][] = [], k = 10;
  for (let i = 0; i <= k; i++) o.push([r0 + ((r1 - r0) * i) / k, v0]);
  for (let i = 0; i <= k; i++) o.push([r1, v0 + ((v1 - v0) * i) / k]);
  for (let i = k; i >= 0; i--) o.push([r0 + ((r1 - r0) * i) / k, v1]);
  return o;
};
const star = (cr: number, cv: number, R: number, n: number, k: number): [number, number][] => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n, s = i % 2 ? R * k : R; return [cr + Math.sin(q) * s, cv + (Math.cos(q) * s * PW) / PH]; });
const Face: React.FC<{a: number; alt: boolean; h?: number}> = ({a, alt, h = 0}) => {
  const m = alt ? '#1d6a5c' : '#2b4c86', g = '#c8983a';
  return (
    <g>
      <path d={path(rect(0, 0, 1, 1), a, true, h)} fill="#fbf1d8" />
      <path d={path(rect(0.09, 0.06, 0.93, 0.94), a, true, h)} fill={m} />
      <path d={path(rect(0.105, 0.075, 0.915, 0.925), a, true, h)} fill="none" stroke={g} strokeWidth={3} />
      {Array.from({length: 9}, (_, i) => [0.115, 0.885].map((v) => <path key={`${i}${v}`} d={path(star(0.16 + i * 0.0875, v, 0.032, 6, 0.5), a, true, h)} fill="#f0cf7f" />))}
      {Array.from({length: 11}, (_, i) => [0.145, 0.875].map((v) => <path key={`${i}${v}`} d={path(star(v, 0.17 + i * 0.066, 0.026, 4, 0.45), a, true, h)} fill="#e7b85a" />))}
      <path d={path(rect(0.2, 0.17, 0.82, 0.83), a, true, h)} fill="#fdf6e3" stroke={g} strokeWidth={4} />
      <path d={path(star(0.51, 0.5, 0.22, 16, 0.86), a, true, h)} fill={g} /><path d={path(star(0.51, 0.5, 0.195, 16, 0.86), a, true, h)} fill={m} />
      <path d={path(star(0.51, 0.5, 0.16, 8, 0.6), a, true, h)} fill="#f0cf7f" /><path d={path(star(0.51, 0.5, 0.1, 8, 0.7), a, true, h)} fill="#a8402f" /><path d={path(star(0.51, 0.5, 0.05, 8, 0.5), a, true, h)} fill="#fdf6e3" />
      {[[0.27, 0.23], [0.75, 0.23], [0.27, 0.77], [0.75, 0.77]].map(([r, v], i) => <path key={i} d={path(star(r, v, 0.055, 4, 0.42), a, true, h)} fill={m} />)}
      {[0.27, 0.73].map((v) => <path key={v} d={path([[0.36, v], [0.42, v + 0.012], [0.51, v], [0.6, v - 0.012], [0.66, v]], a, false, h)} stroke={g} strokeWidth={3.5} fill="none" />)}
    </g>
  );
};
const BOK = (() => { const r = mulberry32(9); return Array.from({length: 26}, () => ({x: 1140 + r() * 520, y: 250 + r() * 260, s: 8 + r() * 24, p: r(), c: ['#ffcf7a', '#ff9d5c', '#ffe3ae', '#f07a5a'][Math.floor(r() * 4)]})); })();
export const M402MushafPages: React.FC = () => {
  const t = useT(), K = 3;
  const flips = Array.from({length: K}, (_, i) => { const p = (t + 0.13 + i / K) % 1, q = Math.max(0, Math.min(1, p / 0.42)); return {i, p, a: Math.PI * (1 - q * q * (3 - 2 * q)), on: p < 0.42}; });
  const edge = (s: number) => Array.from({length: 9}, (_, i) => { const y = -10 - i * 6; const A = cam([s * (PW + 4 - i), y, -PH / 2 - 1]), B = cam([s * 6, y - 4, -PH / 2 - 1]), C = cam([s * (PW + 4 - i), y, PH / 2]); return <path key={i} d={`M${B}L${A}L${C}`} stroke={i % 2 ? '#d8c190' : '#fff2cf'} strokeWidth={6} fill="none" />; });
  const front = (a: number) => <path d={path(Array.from({length: 15}, (_, i) => [i / 14, 0] as [number, number]), a, false).concat(`L${cam([(a ? -1 : 1) * (PW + 2), -60, -PH / 2])}L${cam([0, -60, -PH / 2])}Z`)} fill="#e3cd9c" stroke="#b99c62" strokeWidth={2} />;
  const gut = (a: number) => Array.from({length: 10}, (_, i) => <path key={i} d={path(rect(0, 0, 0.26 * (1 - i / 10), 1), a)} fill="#3b2208" opacity={0.03} />);
  const cover = [[-PW - 26, -PH / 2 - 22], [PW + 26, -PH / 2 - 22], [PW + 26, PH / 2 + 22], [-PW - 26, PH / 2 + 22]].map(([x, z]) => cam([x, -62, z]));
  const rows = flips.filter((f) => f.on).sort((a, b) => Math.abs(b.a - Math.PI / 2) - Math.abs(a.a - Math.PI / 2));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0c2a28" /><stop offset="0.6" stopColor="#17423a" /><stop offset="1" stopColor="#0a211f" /></linearGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b3a6b" /><stop offset="0.5" stopColor="#c8635d" /><stop offset="1" stopColor="#ffc06b" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b3420" /><stop offset="1" stopColor="#2a140b" /></linearGradient>
          <radialGradient id="gl" cx="0.72" cy="0.36" r="0.6"><stop offset="0" stopColor="#ffc877" stopOpacity={0.5} /><stop offset="1" stopColor="#ffc877" stopOpacity={0} /></radialGradient>
          <radialGradient id="vg" cx="0.55" cy="0.6" r="0.75"><stop offset="0.5" stopColor="#04100e" stopOpacity={0} /><stop offset="1" stopColor="#04100e" stopOpacity={0.7} /></radialGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#fff" stopOpacity={0.9} /><stop offset="0.8" stopColor="#fff" stopOpacity={0.6} /><stop offset="1" stopColor="#fff" stopOpacity={0} /></radialGradient>
          <linearGradient id="sl"><stop offset="0" stopColor="#3b2208" stopOpacity={0.55} /><stop offset="1" stopColor="#3b2208" stopOpacity={0} /></linearGradient>
          <clipPath id="win"><path d="M1110 560V250C1110 130 1240 70 1400 20C1560 70 1690 130 1690 250V560Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        <path d="M1086 580V246C1086 112 1230 48 1400 -8C1570 48 1714 112 1714 246V580Z" fill="#0b1f1c" /><path d="M1086 580V246C1086 112 1230 48 1400 -8" stroke="#c8983a" strokeWidth={3} fill="none" opacity={0.6} />
        <g clipPath="url(#win)">
          <rect x={1100} width={600} height={580} fill="url(#sk)" />
          <path d="M1100 470C1200 440 1250 460 1300 430V400C1300 360 1370 360 1370 400V440L1420 430V330L1430 300L1440 330V440C1520 410 1600 450 1700 420V580H1100Z" fill="#54304a" opacity={0.75} />
          {BOK.map((b, i) => <circle key={i} cx={b.x} cy={b.y + 200} r={b.s} fill={b.c} opacity={0.32 + 0.24 * wave(t, 1 + (i % 3), b.p)} />)}
          <path d="M1400 0V580M1100 300H1700" stroke="#0b1f1c" strokeWidth={16} />
        </g>
        <rect width={W} height={H} fill="url(#gl)" opacity={0.85 + 0.15 * wave(t, 2)} />
        <path d={`M0 560H${W}V${H}H0Z`} fill="url(#dk)" /><path d={`M0 562H${W}`} stroke="#c58a55" strokeWidth={4} opacity={0.7} />
        <path d={Array.from({length: 18}, (_, i) => `M0 ${590 + i * i * 1.6 + i * 6}C600 ${580 + i * i * 1.6 + i * 6} 1300 ${604 + i * i * 1.6 + i * 6} ${W} ${588 + i * i * 1.6 + i * 6}`).join('')} stroke="#1d0d06" strokeWidth={2} fill="none" opacity={0.4} />
        <ellipse cx={960} cy={870} rx={760} ry={210} fill="#0e0503" opacity={0.45} />
        <path d={`M${cover.join('L')}Z`} fill="#0f4a40" stroke="#d9a94b" strokeWidth={8} strokeLinejoin="round" />
        {edge(1)}{edge(-1)}
        {front(0)}{front(Math.PI)}<Face a={0} alt />{gut(0)}
        <Face a={Math.PI} alt={false} />{gut(Math.PI)}
        {rows.map((f) => {
          const s = Math.sin(f.a), left = f.a > Math.PI / 2;
          return (
            <g key={f.i}>
              <path d={path(rect(0, 0, 0.98, 1), left ? Math.PI : 0, true, 1)} fill="#2a1604" opacity={0.3 * s} />
              <Face a={f.a} alt={!left} h={1.5} />
              <path d={path(rect(0, 0, 1, 1), f.a, true, 1.5)} fill={left ? '#3b2208' : '#fff0c4'} opacity={(left ? 0.34 : 0.22) * s} />
              <path d={path([[1, 0], [1, 0.5], [1, 1]], f.a, false, 1.5)} stroke="#fff8e6" strokeWidth={3} fill="none" />
            </g>
          );
        })}
        <path d={`M${cam([14, 30, PH / 2])}C${cam([30, 40, 0])} ${cam([-20, 30, -200])} ${cam([12, 14, -PH / 2])}C${cam([20, -40, -PH / 2 - 40])} ${cam([-14 + 14 * wave(t, 1), -60, -PH / 2 - 80])} ${cam([10 + 26 * wave(t, 1), -62, -PH / 2 - 150])}`} stroke="#b7332c" strokeWidth={13} fill="none" strokeLinecap="round" />
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
