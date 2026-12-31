import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Puzzle timbul dari atas: kepingan bergambar otak terangkat, berpusing dan masuk semula bergilir. */
const NC = 7, NR = 5, S = 156, X0 = 960 - (NC * S) / 2, Y0 = 540 - (NR * S) / 2, R = mulberry32(166);
const HV = Array.from({length: NR + 1}, () => Array.from({length: NC}, () => (R() > 0.5 ? 1 : -1))), VV = Array.from({length: NR}, () => Array.from({length: NC + 1}, () => (R() > 0.5 ? 1 : -1)));
const edge = (x0: number, y0: number, x1: number, y1: number, k: number) => { const dx = x1 - x0, dy = y1 - y0, nx = dy, ny = -dx, p = (u: number, v: number) => `${(x0 + dx * u + nx * v * k).toFixed(1)} ${(y0 + dy * u + ny * v * k).toFixed(1)}`; return k === 0 ? `L${x1} ${y1}` : `C${p(0.2, 0)} ${p(0.44, -0.04)} ${p(0.4, 0.07)}C${p(0.33, 0.15)} ${p(0.36, 0.25)} ${p(0.5, 0.25)}C${p(0.64, 0.25)} ${p(0.67, 0.15)} ${p(0.6, 0.07)}C${p(0.56, -0.04)} ${p(0.8, 0)} ${p(1, 0)}`; };
const PC = Array.from({length: NC * NR}, (_, i) => { const c = i % NC, r = Math.floor(i / NC), x = X0 + c * S, y = Y0 + r * S; const d = `M${x} ${y}${edge(x, y, x + S, y, r === 0 ? 0 : HV[r][c])}${edge(x + S, y, x + S, y + S, c === NC - 1 ? 0 : -VV[r][c + 1])}${edge(x + S, y + S, x, y + S, r === NR - 1 ? 0 : -HV[r + 1][c])}${edge(x, y + S, x, y, c === 0 ? 0 : VV[r][c])}Z`; return {c, r, d, cx: x + S / 2, cy: y + S / 2}; });
const LIFT = [[2, 1], [4, 3], [5, 1], [1, 2], [3, 2], [4, 0], [2, 3], [5, 2]].map(([c, r]) => r * NC + c);
const BR = 'M-300 40C-335 -20 -312 -112 -240 -150C-220 -222 -120 -262 -50 -240C20 -282 130 -272 180 -220C262 -212 322 -142 318 -70C352 -18 342 62 290 100C280 152 230 182 170 170C150 212 60 222 20 190C-20 222 -90 212 -110 170C-170 182 -212 152 -210 110C-262 122 -302 92 -300 40Z';
const GY = 'M-60 -240C-36 -180 -92 -150 -60 -90C-40 -40 -76 0 -50 40M-280 62C-180 92 -100 42 -20 52C60 62 120 22 190 40M-240 -150C-200 -112 -222 -72 -172 -52C-132 -42 -142 8 -192 18M-150 -206C-128 -152 -172 -122 -122 -82M30 -256C60 -202 22 -162 62 -122C92 -92 62 -42 22 -30M140 -236C130 -180 172 -152 142 -112C112 -82 142 -22 192 -22M318 -70C262 -82 252 -32 212 -60M290 100C242 90 232 40 262 12M-210 112C-162 100 -132 132 -92 112C-42 90 0 132 42 112C92 90 132 132 182 102M-120 168C-80 140 -40 172 0 150C40 130 80 168 130 146';
const e3 = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
export const D166JigsawBrain: React.FC = () => {
  const t = useT(), N = LIFT.length;
  const Pic: React.FC = () => <g><rect x={X0 - 60} y={Y0 - 60} width={NC * S + 120} height={NR * S + 120} fill="#2d6fc4" /><g opacity={0.35}>{Array.from({length: 14}, (_, i) => <circle key={i} cx={960} cy={540} r={60 + i * 62} fill="none" stroke="#7fb4f2" strokeWidth={13} />)}</g><g transform="translate(950 540) scale(1.42)" strokeLinecap="round" strokeLinejoin="round"><path d="M80 150C100 210 96 230 84 268H150C146 236 160 220 190 180Z" fill="#f0b43a" /><ellipse cx={208} cy={196} rx={104} ry={66} fill="#f0b43a" stroke="#b97a18" strokeWidth={6} /><path d="M120 186Q208 212 304 180M130 214Q208 236 290 212M124 160Q206 184 300 152" stroke="#b97a18" strokeWidth={5} fill="none" /><path d={BR} fill="#ffd257" stroke="#b97a18" strokeWidth={9} /><path d={GY} stroke="#d1922a" strokeWidth={11} fill="none" /><path d={GY} transform="translate(-3 -5)" stroke="#fff0b0" strokeWidth={5} fill="none" /></g></g>;
  const st = (i: number) => { const k = LIFT.indexOf(i); if (k < 0) return null; const u = (((t - k / N) % 1) + 1) % 1, a = e3(u / 0.07) * (1 - e3((u - 0.19) / 0.07)); return {a, k}; };
  const act = PC.map((_, i) => st(i)?.a ?? 0);
  const Piece = (i: number) => { const p = PC[i], a = act[i], dx = (p.cx - 960) * 0.34 * a, dy = (p.cy - 540) * 0.4 * a - 26 * a, ro = a * (i % 2 ? 20 : -20); return <g key={i}><g transform={`translate(${dx + 10 + 34 * a} ${dy + 14 + 52 * a}) rotate(${ro} ${p.cx} ${p.cy})`} opacity={0.24}><path d={p.d} fill="#1c2340" /></g><g transform={`translate(${dx} ${dy}) rotate(${ro} ${p.cx} ${p.cy}) translate(${p.cx} ${p.cy}) scale(${1 + 0.14 * a}) translate(${-p.cx} ${-p.cy})`}><g clipPath={`url(#p${i})`}><use href="#pic" /><path d={p.d} fill="none" stroke="#fff" strokeWidth={9} opacity={0.42} transform="translate(3 3.5)" /><path d={p.d} fill="none" stroke="#0b1c40" strokeWidth={9} opacity={0.32} transform="translate(-3 -3.5)" /></g><path d={p.d} fill="none" stroke="#17305f" strokeWidth={2.4} opacity={0.6} /></g></g>; };
  return (
    <AbsoluteFill style={{background: '#e9edf4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg" cx="0.4" cy="0.35" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#e6ebf3" /><stop offset="1" stopColor="#bcc6d8" /></radialGradient>{PC.map((p, i) => <clipPath key={i} id={`p${i}`}><path d={p.d} /></clipPath>)}<g id="pic"><Pic /></g></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <rect x={X0 - 26} y={Y0 - 26} width={NC * S + 52} height={NR * S + 52} rx={22} fill="#25304d" opacity={0.18} transform="translate(12 18)" /><rect x={X0 - 26} y={Y0 - 26} width={NC * S + 52} height={NR * S + 52} rx={22} fill="#f8fafd" /><rect x={X0 - 6} y={Y0 - 6} width={NC * S + 12} height={NR * S + 12} rx={8} fill="#c3ccdc" />
        {LIFT.map((i) => act[i] > 0.01 ? <path key={i} d={PC[i].d} fill="#8995b0" opacity={0.55} /> : null)}
        {PC.map((_, i) => (act[i] > 0.01 ? null : Piece(i)))}{PC.map((_, i) => (act[i] > 0.01 ? Piece(i) : null))}
      </svg>
    </AbsoluteFill>
  );
};
