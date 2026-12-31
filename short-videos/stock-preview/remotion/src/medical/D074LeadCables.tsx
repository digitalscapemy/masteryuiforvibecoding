import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };

/** Kabel elektrod berwarna mengalir seperti pelangi; denyut cahaya bergerak ke pad di kanan. */
const COLS = ['#ef4b5c', '#ff9a3c', '#ffd23c', '#42c67a', '#38b6d8', '#4a6ef0', '#9a5be8'];
export const D074LeadCables: React.FC = () => {
  const t = useT(), n = COLS.length;
  const pts = (i: number) => N(65).map((k) => { const u = k / 64, e = u * u * (3 - 2 * u), y0 = 430 + i * 20, y1 = 150 + i * 130, x = -60 + u * 1560, y = y0 + (y1 - y0) * e + Math.sin(Math.PI * u) * (64 * wave(t, 1, u * 1.1 + i * 0.06) + 24 * wave(t, 2, -u * 1.700 + i * 0.1)); return [x, y] as [number, number]; });
  return (
    <Sv bg="#f7f8fb">
      <defs><R id="bg" cx={0.35} cy={0.4} r={0.95} s="0 #ffffff, .6 #eff2f8, 1 #cdd5e4" />{COLS.map((c, i) => <R key={i} id={`p${i}`} cx={0.38} cy={0.32} r={0.8} s={`0 ${mix(c, '#ffffff', 0.55)}, .5 ${c}, 1 ${mix(c, '#20243a', 0.35)}`} />)}<R id="sn" cx={0.35} cy={0.3} r={0.8} s="0 #ffffff, .5 #cfd7e2, 1 #7c879b" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {COLS.map((c, i) => { const p = pts(i), d = 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L'), [ex, ey] = p[64], sp = Math.exp(-(((mod(t * 5 - i / n) - 0.5) / 0.12) ** 2)); return (
        <g key={i}><path d={d} stroke="#3a4668" strokeOpacity={0.13} strokeWidth={26} fill="none" transform="translate(14 34)" strokeLinecap="round" /><circle cx={ex + 86} cy={ey + 30} r={62} fill="#3a4668" opacity={0.14} />
          <path d={d} stroke={mix(c, '#20243a', 0.28)} strokeWidth={19} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" /><path d={d} stroke="#fff" strokeOpacity={0.55} strokeWidth={4} fill="none" transform="translate(0 -4)" /><path d={d} pathLength={100} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="4 46" strokeDashoffset={-(t * 5 - i / n) * 50} opacity={0.95} />
          <g transform={`translate(${ex + 72} ${ey})`}><circle r={62 + 34 * sp} fill={c} opacity={0.2 * sp} /><circle r={60} fill="#fff" stroke="#d5dce8" strokeWidth={4} /><circle r={48} fill={mix(c, '#ffffff', 0.78)} /><circle r={27} fill="url(#sn)" /><path d="M-96 -13H-22V13H-96Q-108 0 -96 -13Z" fill={`url(#p${i})`} /><circle r={11} fill={mix('#8c97ab', '#ffffff', sp)} /></g>
        </g>); })}
      <g transform="translate(110 520)"><rect x={-190} y={-170} width={250} height={320} rx={40} fill="#2b3553" /><rect x={-190} y={-170} width={250} height={24} rx={12} fill="#5b6a94" opacity={0.7} />{COLS.map((c, i) => <circle key={i} cx={30} cy={-90 + i * 20} r={13} fill={c} />)}</g>
    </Sv>
  );
};
