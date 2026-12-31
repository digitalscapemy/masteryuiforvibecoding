import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Papan suis telefon vintaj: lima tali palam bertukar soket ikut giliran, lampu menyala bila bersambung. */
const JX = (c: number) => 190 + c * 112, JY = (r: number) => 190 + r * 104, COLS = 9, ROWS = 5;
const CORD = [
  {b: 210, c: '#b23a2c', j: [[0, 3], [3, 1], [1, 0]], p: 0.0}, {b: 400, c: '#2f6b5a', j: [[4, 4], [2, 2], [6, 2]], p: 0.13}, {b: 590, c: '#d0a03c', j: [[5, 0], [7, 3], [4, 1]], p: 0.27}, {b: 780, c: '#39597e', j: [[8, 2], [5, 3], [8, 0]], p: 0.4}, {b: 970, c: '#7d3b5c', j: [[7, 1], [8, 4], [6, 4]], p: 0.53},
];
const sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * c * (c * (6 * c - 15) + 10); };
const plug = (q: (typeof CORD)[number], t: number) => {
  const e = ((t + q.p) % 1) * 3, i = Math.floor(e) % 3, f = e - Math.floor(e), a = q.j[i], b = q.j[(i + 1) % 3], m = sm((f - 0.55) / 0.34), out = Math.sin(Math.PI * Math.max(0, Math.min(1, (f - 0.48) / 0.48)));
  return {x: JX(a[0]) + (JX(b[0]) - JX(a[0])) * m, y: JY(a[1]) + (JY(b[1]) - JY(a[1])) * m + 34 * out, out, i, on: f < 0.48 || f > 0.96, at: f > 0.7 ? b : a};
};
const GR = (() => { const r = mulberry32(8); return Array.from({length: 60}, () => ({y: r() * H, a: 4 + r() * 14, p: r() * 6, o: 0.1 + r() * 0.22})); })();
export const Y416PatchSwitchboard: React.FC = () => {
  const t = useT(), P = CORD.map((c) => plug(c, t));
  const lit = (c: number, r: number) => P.some((p) => p.on && p.at[0] === c && p.at[1] === r);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e9dcc0'}}>
      <defs>
        <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5330" /><stop offset="0.5" stopColor="#6d3f23" /><stop offset="1" stopColor="#4b2915" /></linearGradient>
        <linearGradient id="pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2e2a27" /><stop offset="1" stopColor="#1b1816" /></linearGradient>
        <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7c5618" /><stop offset="0.35" stopColor="#f4d98a" /><stop offset="0.6" stopColor="#c99a3a" /><stop offset="1" stopColor="#6a4712" /></linearGradient>
        <radialGradient id="jk"><stop offset="0.38" stopColor="#0b0908" /><stop offset="0.42" stopColor="#7c5618" /><stop offset="0.7" stopColor="#f0d080" /><stop offset="1" stopColor="#8a6320" /></radialGradient>
        <radialGradient id="lm"><stop offset="0" stopColor="#fffbe2" /><stop offset="0.3" stopColor="#ffd76a" stopOpacity="0.8" /><stop offset="1" stopColor="#ffb52e" stopOpacity="0" /></radialGradient>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3e8cf" /><stop offset="1" stopColor="#d3c19a" /></linearGradient>
        <radialGradient id="vg" cx="0.42" cy="0.42" r="0.8"><stop offset="0.5" stopColor="#3a2410" stopOpacity="0" /><stop offset="1" stopColor="#3a2410" stopOpacity="0.45" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${1330 + i * 52} 0V1080`} stroke="#c2ab7c" strokeWidth={i % 2 ? 3 : 12} opacity={0.35} />)}
      <path d="M1290 880H1920V1080H1290Z" fill="#7c5232" /><path d="M1290 880H1920V892H1290Z" fill="#b98455" />
      <path d="M40 20H1330L1352 1080H18Z" fill="#2a170b" opacity={0.35} transform="translate(24 14)" />
      <path d="M40 -10H1330V1090H40Z" fill="url(#wd)" />{GR.map((g, i) => <path key={i} d={`M40 ${g.y}C360 ${g.y + g.a * Math.sin(g.p)} 900 ${g.y - g.a * Math.cos(g.p)} 1330 ${g.y + g.a * 0.4}`} stroke="#3a200f" strokeWidth={2.4} fill="none" opacity={g.o} />)}
      <path d="M40 0V1080M1330 0V1080" stroke="#b9794a" strokeWidth={6} opacity={0.6} />
      <rect x={96} y={84} width={1178} height={600} rx={18} fill="url(#br)" /><rect x={108} y={96} width={1154} height={576} rx={12} fill="url(#pl)" />
      {Array.from({length: ROWS}, (_, r) => <g key={r}><rect x={120} y={JY(r) - 62} width={1130} height={18} fill="#e9dcc0" opacity={0.85} />{Array.from({length: COLS}, (_, c) => { const on = lit(c, r); return <g key={c}><rect x={JX(c) - 26} y={JY(r) - 58} width={[34, 46, 28, 40][(c + r) % 4]} height={9} fill="#8d7a56" />
        <circle cx={JX(c)} cy={JY(r)} r={25} fill="url(#jk)" /><circle cx={JX(c) + 42} cy={JY(r)} r={9} fill={on ? '#fff0b0' : '#6b2a1c'} stroke="#c99a3a" strokeWidth={3} />{on && <circle cx={JX(c) + 42} cy={JY(r)} r={40} fill="url(#lm)" opacity={0.85 + 0.15 * wave(t, 12, c * 0.2)} />}</g>; })}</g>)}
      {[[118, 106], [1252, 106], [118, 662], [1252, 662]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#f4d98a" stroke="#6a4712" strokeWidth={2} />)}
      {/* papan kunci bawah */}
      <path d="M70 780H1300L1330 1090H40Z" fill="#5a321a" /><path d="M70 780H1300L1303 800H67Z" fill="#a96b3c" />
      {CORD.map((c, i) => <g key={i}><ellipse cx={c.b} cy={838} rx={30} ry={15} fill="url(#jk)" />{[-1, 1].map((s) => { const up = P[i].on ? 1 : -1; return <g key={s}><rect x={c.b + s * 26 - 15} y={910} width={30} height={64} rx={8} fill="#1b1816" /><path d={`M${c.b + s * 26} 942V${942 - 30 * up * s}`} stroke="#f4d98a" strokeWidth={11} strokeLinecap="round" /><circle cx={c.b + s * 26} cy={942 - 32 * up * s} r={10} fill={s > 0 ? '#b23a2c' : '#e9dcc0'} /></g>; })}<circle cx={c.b} cy={1012} r={12} fill={P[i].on ? '#ffd76a' : '#6b2a1c'} stroke="#c99a3a" strokeWidth={4} /></g>)}
      {/* tali */}
      {CORD.map((c, i) => { const p = P[i], sag = 90 + 50 * p.out, x1 = p.x, y1 = p.y + 62, d = `M${c.b} 836C${c.b + 14 * wave(t, 2, i * 0.2)} ${720 - sag * 0.4} ${x1 + (c.b - x1) * 0.25} ${y1 + 150 + sag} ${x1} ${y1}`; return <g key={i} fill="none"><path d={d} stroke="#000" strokeOpacity={0.4} strokeWidth={17} transform={`translate(${12 + 10 * p.out} ${16 + 14 * p.out})`} /><path d={d} stroke="#1f130a" strokeWidth={18} strokeLinecap="round" /><path d={d} stroke={c.c} strokeWidth={13} strokeLinecap="round" /><path d={d} stroke="#fff" strokeOpacity={0.35} strokeWidth={13} strokeDasharray="3 9" /></g>; })}
      {CORD.map((c, i) => { const p = P[i]; return <g key={i} transform={`translate(${p.x} ${p.y})`}>
        <path d="M-14 6H14L12 70H-12Z" fill="#000" opacity={0.35} transform={`translate(${9 + 10 * p.out} ${11 + 14 * p.out})`} />{p.out > 0.02 && <><rect x={-6} y={-46 * p.out} width={12} height={46 * p.out + 8} rx={5} fill="url(#br)" /><circle cy={-46 * p.out} r={7} fill="#f4d98a" /></>}
        <rect x={-19} y={-8} width={38} height={18} rx={6} fill="url(#br)" /><path d="M-16 8H16L12 72H-12Z" fill={c.c} /><path d="M-8 12L-7 66" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.45} /><path d="M-15 24H15M-14 38H14M-13 52H13" stroke="#000" strokeOpacity={0.3} strokeWidth={3} /></g>; })}
      {/* set kepala tergantung + loceng */}
      <g transform="translate(1610 640)"><path d="M-150 240H150L128 168H-128Z" fill="#2e2a27" /><path d="M-128 168H128L110 150H-110Z" fill="#4a443e" /><circle cx={-54} cy={92} r={64} fill="url(#br)" /><circle cx={66} cy={92} r={64} fill="url(#br)" /><circle cx={-54} cy={92} r={14} fill="#6a4712" /><circle cx={66} cy={92} r={14} fill="#6a4712" /><g transform={`rotate(${P.some((p) => p.on && p.i === 0) ? 10 * wave(t, 40) : 0} 6 160)`}><path d="M6 160V60" stroke="#3a2a14" strokeWidth={7} /><circle cx={6} cy={54} r={13} fill="#f4d98a" /></g><path d="M-104 70A54 54 0 0 1 -66 38M16 70A54 54 0 0 1 54 38" stroke="#fff8dc" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
      <rect width={W} height={H} fill="url(#vg)" />
    </svg>
  );
};
