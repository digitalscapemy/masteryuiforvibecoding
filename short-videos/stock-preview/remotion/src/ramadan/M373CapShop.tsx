import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kedai topi raya gaya tanah liat 3D lembut: songkok, kopiah dan fez berputar atas pentas pastel. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const CR = 'M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z';
type Cap = {x: number; y: number; s: number; h: number; rT: number; rB: number; c: [string, string, string]; m: number; k: string; n: number; dir: number; dome?: number; ped: [string, string, string]; ph: number};
const CAPS: Cap[] = [
  {x: 330, y: 690, s: 0.86, h: 150, rT: 128, rB: 136, c: ['#fffaf2', '#f3e6d6', '#d3bfae'], m: 1, k: '#8fc7b8', n: 10, dir: 1, dome: 46, ped: ['#f8c9b8', '#eea893', '#d98a78'], ph: 0},
  {x: 720, y: 560, s: 1, h: 190, rT: 118, rB: 158, c: ['#e46a5e', '#c8463f', '#93302f'], m: 2, k: '#ffd98a', n: 8, dir: -1, ped: ['#fff1d8', '#f3d7ae', '#dcb585'], ph: 0.3},
  {x: 1160, y: 640, s: 1.12, h: 160, rT: 150, rB: 158, c: ['#4d5570', '#2c3148', '#171a2c'], m: 3, k: '#f3c96a', n: 9, dir: 1, ped: ['#bfe3d6', '#93c9b9', '#6faa9a'], ph: 0.55},
  {x: 1590, y: 560, s: 0.92, h: 150, rT: 116, rB: 146, c: ['#6fb5b0', '#3f8e8c', '#286365'], m: 4, k: '#fff1d0', n: 8, dir: -1, dome: 70, ped: ['#e3cdf0', '#c7a8dc', '#a585bf'], ph: 0.8},
];
const Motif: React.FC<{m: number; c: string}> = ({m, c}) => m === 1 ? <g stroke={c} strokeWidth={7} fill="none"><path d="M0 -40L28 0L0 40L-28 0Z" /><circle r={8} fill={c} /></g> : m === 2 ? <g fill={c}><path d="M0 -36C16 -14 16 14 0 36C-16 14 -16 -14 0 -36Z" /><circle cx={-26} r={6} /><circle cx={26} r={6} /></g> : m === 3 ? <g fill={c}><path d="M0 -24L6 -7L24 -7L10 4L15 22L0 11L-15 22L-10 4L-24 -7L-6 -7Z" /></g> : <g fill={c}>{N(6, (i) => <ellipse key={i} cy={-20} rx={8} ry={15} transform={`rotate(${i * 60})`} />)}<circle r={7} fill="#e8836a" /></g>;

const CapEl: React.FC<{q: Cap; t: number; i: number}> = ({q, t, i}) => {
  const fl = wave(t, 1, q.ph) * 9, E = 0.24, rx = (v: number) => q.rT + (q.rB - q.rT) * v, dm = q.dome ?? 0, top = -q.h;
  const edge = `M${-q.rB} 0C${-q.rB - 4} ${-q.h * 0.5} ${-q.rT - 4} ${top * 0.7} ${-q.rT} ${top}` + (dm ? `C${-q.rT + 6} ${top - dm * 1.15} ${q.rT - 6} ${top - dm * 1.15} ${q.rT} ${top}` : `A${q.rT} ${q.rT * E} 0 0 1 ${q.rT} ${top}`) + `C${q.rT + 4} ${top * 0.7} ${q.rB + 4} ${-q.h * 0.5} ${q.rB} 0A${q.rB} ${q.rB * E} 0 0 1 ${-q.rB} 0Z`;
  return (
    <g>
      {/* pentas */}
      <ellipse cx={q.x + 26} cy={1010} rx={250 * q.s} ry={40} fill="#c98f86" opacity={0.3} />
      <path d={`M${q.x - 196 * q.s} ${q.y + 70}V990A${196 * q.s} 40 0 0 0 ${q.x + 196 * q.s} 990V${q.y + 70}Z`} fill={`url(#p${i})`} /><ellipse cx={q.x} cy={q.y + 70} rx={196 * q.s} ry={46 * q.s} fill={q.ped[0]} /><ellipse cx={q.x} cy={q.y + 66} rx={180 * q.s} ry={39 * q.s} fill="#fff" opacity={0.25} />
      <ellipse cx={q.x + 10} cy={q.y + 72} rx={(150 - fl * 1.6) * q.s} ry={27 * q.s} fill={q.ped[2]} opacity={0.7 - fl * 0.012} />
      <g transform={`translate(${q.x} ${q.y + 26 - fl}) scale(${q.s})`}><path d={edge} fill={`url(#c${i})`} /><clipPath id={`k${i}`}><path d={edge} /></clipPath>
        <g clipPath={`url(#k${i})`}>
          {N(q.n, (j) => { const a = ((j + 0.5) / q.n) * TAU + q.dir * t * (TAU / q.n) * 4, cs = Math.cos(a); if (cs < 0.02) return null; const y = -q.h * 0.5 + cs * rx(0.5) * E, x = Math.sin(a) * rx(0.5); return <g key={j} transform={`translate(${x} ${y}) scale(${cs} 1)`} opacity={Math.min(1, cs * 4)}><Motif m={q.m} c={q.k} /></g>; })}
          {[0.12, 0.88].map((v) => <path key={v} d={`M${-rx(v)} ${-q.h * (1 - v)}A${rx(v)} ${rx(v) * E} 0 0 0 ${rx(v)} ${-q.h * (1 - v)}`} stroke={q.k} strokeWidth={q.m === 3 ? 5 : 8} fill="none" opacity={0.85} strokeDasharray={q.m === 1 ? '16 10' : undefined} strokeDashoffset={q.dir * -t * 260} />)}
          <path d={edge} fill="url(#sh)" /><ellipse cx={-q.rB * 0.52} cy={-q.h * 0.62} rx={26} ry={q.h * 0.42} fill="#fff" opacity={q.m === 3 ? 0.16 : 0.32} transform={`rotate(6 ${-q.rB * 0.5} ${-q.h * 0.6})`} />
        </g>
        {!dm && <g><ellipse cy={top} rx={q.rT} ry={q.rT * E} fill={q.c[0]} /><ellipse cy={top + 2} rx={q.rT * 0.86} ry={q.rT * E * 0.8} fill="#fff" opacity={0.1} /></g>}
        {q.m === 2 && (() => { const a = q.dir * t * TAU, x = Math.sin(a) * q.rT * 0.98, z = Math.cos(a), y = top + z * q.rT * E, sw = wave(t, 3) * 9; const tas = <g><path d={`M0 ${top - 6}Q${x * 0.6} ${top - 26} ${x} ${y}Q${x * 1.1 + sw * 0.4} ${y + 40} ${x * 1.12 + sw} ${y + 76}`} stroke="#ffd98a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${x * 1.12 + sw - 13} ${y + 74}h26l5 58q-18 10 -36 0z`} fill="#ffc860" /><circle cx={x * 1.12 + sw} cy={y + 74} r={14} fill="#ffe3a4" /></g>; return z > -0.1 ? tas : <path d={`M0 ${top - 6}Q${x * 0.6} ${top - 26} ${x} ${y}`} stroke="#ffd98a" strokeWidth={9} fill="none" strokeLinecap="round" />; })()}
        {q.m === 2 && <circle cy={top - 8} r={13} fill="#ffe3a4" />}{q.m === 4 && <g><circle cy={top - dm * 0.86} r={15} fill="#ffe3a4" /></g>}
      </g>
    </g>
  );
};
export const M373CapShop: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#fbe3d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdeee2" /><stop offset="0.78" stopColor="#f8d3c4" /><stop offset="0.82" stopColor="#f3beae" /><stop offset="1" stopColor="#f8d0c0" /></linearGradient>
          <linearGradient id="sh" x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.12" /><stop offset="0.45" stopColor="#fff" stopOpacity="0" /><stop offset="0.75" stopColor="#3a1f3a" stopOpacity="0.14" /><stop offset="1" stopColor="#3a1f3a" stopOpacity="0.42" /></linearGradient>
          <linearGradient id="ar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff7ee" /><stop offset="1" stopColor="#f5cdbd" /></linearGradient><radialGradient id="mo" cx="0.3" cy="0.25" r="0.9"><stop offset="0" stopColor="#fff3cf" /><stop offset="0.6" stopColor="#ffd98a" /><stop offset="1" stopColor="#e8ad5a" /></radialGradient>
          {CAPS.map((q, i) => <React.Fragment key={i}><linearGradient id={`c${i}`} x1="0" x2="1"><stop offset="0" stopColor={q.c[1]} /><stop offset="0.28" stopColor={q.c[0]} /><stop offset="0.65" stopColor={q.c[1]} /><stop offset="1" stopColor={q.c[2]} /></linearGradient><linearGradient id={`p${i}`} x1="0" x2="1"><stop offset="0" stopColor={q.ped[1]} /><stop offset="0.3" stopColor={q.ped[0]} /><stop offset="0.7" stopColor={q.ped[1]} /><stop offset="1" stopColor={q.ped[2]} /></linearGradient></React.Fragment>)}</defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gerbang tanah liat */}
        {[[720, 420, 900, 0.75], [1590, 330, 720, 0.6]].map(([x, w, h, o], i) => <g key={i} opacity={o as number}><path d={`M${x - w / 2} 880V${880 - h * 0.45}C${x - w / 2} ${880 - h * 0.75} ${x - w * 0.16} ${880 - h * 0.78} ${x} ${880 - h * 0.92}C${x + w * 0.16} ${880 - h * 0.78} ${x + w / 2} ${880 - h * 0.75} ${x + w / 2} ${880 - h * 0.45}V880Z`} fill="#eeb5a4" transform="translate(12 14)" /><path d={`M${x - w / 2} 880V${880 - h * 0.45}C${x - w / 2} ${880 - h * 0.75} ${x - w * 0.16} ${880 - h * 0.78} ${x} ${880 - h * 0.92}C${x + w * 0.16} ${880 - h * 0.78} ${x + w / 2} ${880 - h * 0.75} ${x + w / 2} ${880 - h * 0.45}V880Z`} fill="url(#ar)" /></g>)}
        {/* bulan + bintang tergantung */}
        {[[1160, 210, 0.74, 0, 1], [980, 120, 0.4, 0.3, 0], [1370, 110, 0.44, 0.6, 0], [420, 180, 0.42, 0.8, 0], [210, 110, 0.3, 0.15, 0], [1790, 130, 0.32, 0.4, 0]].map(([x, y, s, p, m], i) => <g key={i} transform={`translate(${x} -10) rotate(${wave(t, 1, p) * 4})`}><path d={`M0 0V${y - 60 * s}`} stroke="#e2a896" strokeWidth={4} /><g transform={`translate(0 ${y + 20}) scale(${s})`}><g transform="translate(10 14)" opacity={0.25} fill="#b5746a"><path d={m ? CR : 'M0 -90L26 -32L90 -26L42 16L56 80L0 46L-56 80L-42 16L-90 -26L-26 -32Z'} transform={m ? 'rotate(-20)' : undefined} /></g><path d={m ? CR : 'M0 -90L26 -32L90 -26L42 16L56 80L0 46L-56 80L-42 16L-90 -26L-26 -32Z'} transform={m ? 'rotate(-20)' : `rotate(${wave(t, 2, p) * 12})`} fill="url(#mo)" stroke="url(#mo)" strokeWidth={m ? 8 : 26} strokeLinejoin="round" /></g></g>)}
        {[CAPS[1], CAPS[3], CAPS[0], CAPS[2]].map((q) => <CapEl key={q.x} q={q} t={t} i={CAPS.indexOf(q)} />)}
        {/* bebola hiasan */}
        {[[560, 1000, 34, '#93c9b9'], [900, 1010, 26, '#ffd98a'], [1390, 1006, 38, '#ee9a86'], [100, 990, 44, '#c7a8dc'], [1820, 1010, 30, '#ffd98a']].map(([x, y, q, c], i) => { const j = Math.abs(wave(t, 1, i * 0.21)) * 46; return <g key={i}><ellipse cx={(x as number) + 6} cy={(y as number) + (q as number)} rx={(q as number) * (1.1 - j / 160)} ry={9} fill="#c98f86" opacity={0.4} /><circle cx={x as number} cy={(y as number) - j} r={q as number} fill={c as string} /><circle cx={(x as number) - (q as number) * 0.3} cy={(y as number) - j - (q as number) * 0.35} r={(q as number) * 0.4} fill="#fff" opacity={0.4} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
