import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Volvelle manuskrip: tiga cakera kertas di atas lembaran berhias, tingkap bulat menunjukkan bulan bertukar fasa. */
const CX = 1230, CY = 545;
const LAP = '#1f3f8f', VER = '#c8402c', GOL = '#d9a441', CRE = '#f8edd2', INK = '#3b2415';
const rn = mulberry32(28);
const FLECK = Array.from({length: 260}, () => ({x: rn() * W, y: rn() * H, s: 0.8 + rn() * 2.6, o: 0.06 + rn() * 0.14}));
const star = (n: number, a: number, b: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n, r = i % 2 ? b : a; return `${(r * Math.sin(q)).toFixed(1)} ${(-r * Math.cos(q)).toFixed(1)}`; }).join('L') + 'Z';
/** fasa: 0 anak bulan .. 0.5 purnama .. 1 */
const moon = (r: number, f: number) => { const k = Math.cos(TAU * f), right = f < 0.5; return `M0 ${-r}A${r} ${r} 0 0 ${right ? 1 : 0} 0 ${r}A${Math.abs(k) * r} ${r} 0 0 ${(right ? k > 0 : k < 0) ? (right ? 0 : 0) : (right ? 1 : 1)} 0 ${-r}Z`; };

export const M273PaperVolvelle: React.FC = () => {
  const t = useT();
  const mid = -t * 360, topA = t * 90; // muka atas simetri 4
  const Sh: React.FC<{r: number}> = ({r}) => <><circle cx={CX + 14} cy={CY + 20} r={r} fill={INK} opacity={0.2} /><circle cx={CX + 6} cy={CY + 9} r={r} fill={INK} opacity={0.28} /></>;
  const vine = (x: number, y: number, s: number, fl: number, ph: number) => <g transform={`translate(${x} ${y}) scale(${s * fl} ${s})`}><path d="M0 0C90 -40 60 -150 150 -160C230 -168 240 -70 176 -76C130 -80 150 -130 180 -116M60 -60C20 -80 -10 -130 30 -160" fill="none" stroke={LAP} strokeWidth={6} strokeLinecap="round" />{[[30, -164, 0], [150, -160, 40], [182, -114, 100], [78, -96, -50]].map(([a, b, q], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${q + wave(t, 1, ph + i * 0.2) * 7})`}>{[0, 72, 144, 216, 288].map((w) => <path key={w} transform={`rotate(${w})`} d="M0 0C12 -8 12 -24 0 -30C-12 -24 -12 -8 0 0Z" fill={i % 2 ? VER : GOL} stroke={INK} strokeWidth={1.6} />)}<circle r={6} fill={CRE} stroke={INK} strokeWidth={1.6} /></g>)}{[[24, -24, 20], [110, -140, -60], [214, -150, 60]].map(([a, b, q], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${q})`} d="M0 0C16 -14 36 -12 48 0C36 12 16 14 0 0Z" fill="#4c7a4a" stroke={INK} strokeWidth={1.6} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#6b4a2c'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pg" cx="0.5" cy="0.4" r="0.8"><stop offset="0" stopColor="#fbf2dc" /><stop offset="0.75" stopColor="#f0dfb8" /><stop offset="1" stopColor="#cfae74" /></radialGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbe49a" /><stop offset="0.5" stopColor="#d9a441" /><stop offset="1" stopColor="#a87220" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#3b2415" stopOpacity="0.22" /></linearGradient>
          <clipPath id="w"><circle cx={CX} cy={CY - 196} r={76} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pg)" />{FLECK.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.s} fill="#7a5020" opacity={f.o} />)}
        <rect x={40} y={40} width={W - 80} height={H - 80} fill="none" stroke={LAP} strokeWidth={9} /><rect x={54} y={54} width={W - 108} height={H - 108} fill="none" stroke={GOL} strokeWidth={6} /><rect x={66} y={66} width={W - 132} height={H - 132} fill="none" stroke={VER} strokeWidth={3} />
        {vine(110, 1000, 1.05, 1, 0)}{vine(1850, 290, 0.82, -1, 0.5)}{vine(1850, 1000, 0.82, -1, 0.3)}<g transform="scale(1 -1) translate(0 -1080)">{vine(110, 1000, 1.05, 1, 0.7)}</g>
        {/* cakera tapak */}
        <Sh r={452} /><circle cx={CX} cy={CY} r={452} fill={VER} /><circle cx={CX} cy={CY} r={438} fill={CRE} /><circle cx={CX} cy={CY} r={428} fill="none" stroke="url(#gd)" strokeWidth={9} />
        {Array.from({length: 60}, (_, i) => <g key={i} transform={`translate(${CX} ${CY}) rotate(${i * 6})`}><path d={`M0 -418V${i % 5 ? -404 : -392}`} stroke={INK} strokeWidth={i % 5 ? 2 : 4} />{i % 5 === 0 && <g transform="translate(0 -376)"><path d={star(8, 15, 8)} fill={(i / 5) % 2 ? LAP : VER} stroke={INK} strokeWidth={1.4} /></g>}</g>)}
        {/* cakera bulan yang kelihatan melalui tingkap: 8 fasa */}
        <Sh r={352} /><g transform={`rotate(${mid} ${CX} ${CY})`}><circle cx={CX} cy={CY} r={352} fill={LAP} /><circle cx={CX} cy={CY} r={340} fill="none" stroke={GOL} strokeWidth={4} />{Array.from({length: 24}, (_, i) => <g key={i} transform={`translate(${CX} ${CY}) rotate(${i * 15})`}><path transform="translate(0 -316)" d="M0 -20L6 -6L20 0L6 6L0 20L-6 6L-20 0L-6 -6Z" fill="url(#gd)" /></g>)}</g>
        {/* cakera atas bertingkap */}
        <Sh r={290} />
        <g transform={`rotate(${topA} ${CX} ${CY})`}><circle cx={CX} cy={CY} r={290} fill="url(#gd)" /><circle cx={CX} cy={CY} r={280} fill={CRE} />
          {Array.from({length: 24}, (_, i) => <path key={i} transform={`translate(${CX} ${CY}) rotate(${i * 15})`} d="M0 -276C12 -262 12 -250 0 -240C-12 -250 -12 -262 0 -276Z" fill={i % 2 ? VER : LAP} />)}
          <g transform={`translate(${CX} ${CY})`}><path d={star(12, 228, 178)} fill="#4c8a86" stroke={GOL} strokeWidth={5} /><path d={star(12, 190, 120)} fill={CRE} stroke={INK} strokeWidth={2.4} /><path d={star(8, 116, 74)} fill={VER} stroke={GOL} strokeWidth={5} /><path d={star(8, 70, 40)} fill={LAP} stroke={GOL} strokeWidth={4} /></g>
        </g>
        {/* tingkap tetap: langit malam dan bulan berfasa */}
        <circle cx={CX + 5} cy={CY - 188} r={92} fill={INK} opacity={0.3} /><circle cx={CX} cy={CY - 196} r={90} fill="url(#gd)" /><circle cx={CX} cy={CY - 196} r={80} fill={INK} />
        <g clipPath="url(#w)"><circle cx={CX} cy={CY - 196} r={80} fill="#122a66" />{Array.from({length: 14}, (_, i) => <circle key={i} cx={CX - 70 + ((i * 47 + 0) % 140)} cy={CY - 262 + ((i * 61) % 132)} r={1.8 + (i % 3)} fill="#fff3c8" opacity={0.6 + 0.4 * wave(t, 2, i * 0.17)} />)}
          <g transform={`translate(${CX} ${CY - 196}) rotate(-18)`}><circle r={52} fill="#2b4588" /><path d={moon(52, (t + 0.12) % 1)} fill="#ffeeb8" />{[[-18, -14, 9], [14, 12, 12], [-8, 24, 6], [20, -20, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#8a6a3a" opacity={0.16} />)}</g>
          <path d={`M${CX - 80} ${CY - 140}C${CX - 40} ${CY - 172} ${CX} ${CY - 130} ${CX + 80} ${CY - 160}V${CY - 100}H${CX - 80}Z`} fill={INK} opacity={0.18} /></g>
        <path d={`M${CX - 13} ${CY - 306}L${CX} ${CY - 438}L${CX + 13} ${CY - 306}Z`} fill={VER} stroke={INK} strokeWidth={2.4} />
        {/* paku tengah berbenang */}
        <circle cx={CX + 3} cy={CY + 5} r={24} fill={INK} opacity={0.35} /><circle cx={CX} cy={CY} r={23} fill="url(#gd)" stroke={INK} strokeWidth={2.4} /><circle cx={CX - 6} cy={CY - 7} r={6} fill="#fffbe0" />
        <rect width={W} height={H} fill="url(#lt)" />
      </svg>
    </AbsoluteFill>
  );
};
