import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas tanah: lubang dalam, tangga patah, cahaya di mulut, syiling dan bil di dasar. */
const r = mulberry32(81), X = 600;
const edge = (d: number, seed: number) => { const q = mulberry32(seed), L: number[][] = []; for (let y = 236; y <= 960; y += 26) { const u = (y - 236) / 724; L.push([X + d * (150 + 92 * u ** 0.7 + (q() - 0.5) * 26), y]); } return L; };
const EL = edge(-1, 3), ER = edge(1, 4);
const PIT = 'M' + EL.map((p) => p.join(' ')).join('L') + `C${X - 220} 1010 ${X + 220} 1010 ` + [...ER].reverse().map((p) => p.join(' ')).join('L') + 'Z';
const LAY = [[252, '#6b4a2b'], [330, '#8a5a33'], [470, '#a56c3d'], [610, '#7d4a2c'], [760, '#5b3524'], [910, '#41261d']] as [number, string][];
const wav = (y: number, k: number) => 'M-10 1100V' + y + Array.from({length: 33}, (_, i) => `L${i * 62} ${y + Math.sin(i * 0.5 + k) * 13 + Math.sin(i * 1.3 + k * 2) * 6}`).join('') + 'V1100Z';
const ST = Array.from({length: 120}, () => { const y = 290 + r() * 780; let x = r() * W; const hw = 270; if (Math.abs(x - X) < hw) x = X + (x > X ? 1 : -1) * (hw + r() * 220); return {x, y, a: 5 + r() * 26, b: 4 + r() * 15, q: r() * 60 - 30, c: r()}; });
const ROOT = Array.from({length: 13}, (_, i) => ({x: 60 + i * 150 + r() * 40, l: 60 + r() * 130, d: (r() - 0.5) * 80})).filter((q) => Math.abs(q.x - X) > 190);
const DUST = Array.from({length: 40}, () => ({x: (r() - 0.5) * 330, p: r(), s: 1.5 + r() * 3.6, k: 1 + Math.floor(r() * 2)}));

export const W122PitLadder: React.FC = () => {
  const t = useT(), g = 0.82 + 0.18 * wave(t, 1), swing = wave(t, 2) * 5;
  const rung = (i: number) => 350 + i * 58;
  return (
    <AbsoluteFill style={{background: '#a7d7dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dc4d6" /><stop offset="1" stopColor="#fdeec4" /></linearGradient>
          <linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b3b28" /><stop offset=".45" stopColor="#2c1a16" /><stop offset="1" stopColor="#140b0c" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0b8" stopOpacity=".85" /><stop offset=".6" stopColor="#ffd98a" stopOpacity=".28" /><stop offset="1" stopColor="#ffd98a" stopOpacity=".04" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffeaa0" /><stop offset="1" stopColor="#c4861c" /></linearGradient>
          <clipPath id="pc"><path d={PIT} /></clipPath>
        </defs>
        <rect width={W} height={300} fill="url(#sk)" />
        <circle cx={X + 40} cy={70} r={64} fill="#fff6cf" /><circle cx={X + 40} cy={70} r={110 * g} fill="#fff6cf" opacity={0.3} />
        {[[1180, 90, 1], [1620, 130, 0.8], [180, 110, 0.75]].map(([x, y, s], i) => <path key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 40} ${y}) scale(${s})`} d="M-130 26C-160 0 -120 -26 -88 -16C-70 -60 -6 -62 12 -24C52 -46 100 -24 94 4C126 6 124 26 104 26Z" fill="#fff" opacity={0.9} />)}
        <path d="M0 236C160 190 300 200 430 228L450 240H0Z" fill="#7fae5a" /><path d="M760 238C1000 170 1400 180 1920 226V250H760Z" fill="#7fae5a" />
        <path d={wav(228, 0)} fill="#4f7d38" /><path d={wav(250, 0)} fill={LAY[0][1]} />
        {LAY.map(([y, c], i) => <path key={i} d={wav(y, i * 1.7)} fill={c} />)}
        {LAY.slice(1).map(([y], i) => <path key={i} d={wav(y, (i + 1) * 1.7).replace('M-10 1100V' + y, `M-10 ${y}`).replace('V1100Z', '')} stroke="#2a160e" strokeWidth={4} fill="none" opacity={0.35} />)}
        {ST.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.q})`}><ellipse rx={s.a} ry={s.b} fill={s.c > 0.6 ? '#c79a68' : s.c > 0.3 ? '#3a2219' : '#94705a'} opacity={0.75} /><path d={`M${-s.a * 0.6} ${-s.b * 0.4}q${s.a * 0.5} ${-s.b * 0.5} ${s.a} 0`} stroke="#fff" strokeWidth={2} fill="none" opacity={0.22} /></g>)}
        {Array.from({length: 96}, (_, i) => { const x = i * 20 + 6, y = 230 + Math.sin((x / 62) * 0.5) * 13; return Math.abs(x - X) > 160 ? <path key={i} d={`M${x - 5} ${y + 6}Q${x + wave(t, 2, i * 0.05) * 5} ${y - 14} ${x + 4 + wave(t, 2, i * 0.05) * 8} ${y - 22 - (i % 4) * 5}Q${x + 5} ${y - 6} ${x + 6} ${y + 6}Z`} fill={i % 2 ? '#5f9142' : '#4f7d38'} /> : null; })}
        {ROOT.map((q, i) => <path key={i} d={`M${q.x} 250c${q.d * 0.3} ${q.l * 0.4} ${q.d} ${q.l * 0.5} ${q.d} ${q.l}M${q.x + q.d * 0.45} ${250 + q.l * 0.5}q${-q.d * 0.6} 20 ${-q.d * 0.5} 60`} stroke="#c9a06a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.75} />)}
        <path d={PIT} fill="url(#pt)" stroke="#2a160e" strokeWidth={8} />
        <g clipPath="url(#pc)">
          {EL.filter((_, i) => i % 3 === 1).map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}q40 14 60 60`} stroke="#7a5236" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" />)}{ER.filter((_, i) => i % 3 === 0).map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}q-40 14 -60 60`} stroke="#7a5236" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" />)}
          <path d={`M${X - 130} 210H${X + 150}L${X + 150 + wave(t, 1) * 50} 1000H${X - 190 + wave(t, 1) * 50}Z`} fill="url(#bm)" opacity={g} /><path d={`M${X - 40} 210H${X + 70}L${X + 60 - wave(t, 1) * 60} 1000H${X - 100 - wave(t, 1) * 60}Z`} fill="url(#bm)" opacity={0.65} />
          {DUST.map((d, i) => { const u = (t * d.k + d.p) % 1; return <circle key={i} cx={X + d.x + wave(t, 1, d.p) * 18} cy={960 - u * 700} r={d.s} fill="#fff0c0" opacity={0.75 * Math.sin(Math.PI * u)} />; })}
          {/* longgok bil + syiling */}
          {Array.from({length: 26}, (_, i) => <g key={i} transform={`translate(${X - 210 + ((i * 61) % 420)} ${972 - ((i * 37) % 62)}) rotate(${((i * 47) % 80) - 40})`}><rect x={-34} y={-22} width={68} height={44} fill={i % 3 ? '#e9ddc6' : '#d9a08f'} /><path d="M-34 -22L0 4L34 -22" stroke="#7d5a48" strokeWidth={3} fill="none" /></g>)}
          {[[-130, 938], [-30, 916], [90, 930], [160, 950]].map(([x, y], i) => <g key={i} transform={`translate(${X + x} ${y})`}><ellipse cy={6} rx={34} ry={15} fill="#7a4f10" /><ellipse rx={34} ry={15} fill="url(#gd)" /><ellipse rx={22} ry={9} fill="none" stroke="#9a6714" strokeWidth={3} />{Math.max(0, wave(t, 2, i * 0.25)) > 0.8 && <path d="M0 -24V-6M-9 -15H9" stroke="#fff" strokeWidth={4} strokeLinecap="round" />}</g>)}
          {/* bongkah jatuh */}
          {[0, 1, 2, 3].map((i) => { const u = (t * 2 + i / 4) % 1; return <path key={i} transform={`translate(${X + (i % 2 ? 150 : -150) + (i % 2 ? -1 : 1) * u * 60} ${280 + u * u * 680}) rotate(${u * 400}) scale(${Math.min(1, u * 8) * Math.min(1, (1 - u) * 8)})`} d="M-14 6L-6 -13L12 -9L15 8L-2 14Z" fill="#a56c3d" />; })}
          {/* tangga */}
          <g>
            <path d={`M${X + 34} 200L${X + 20} 610L${X + 34} 640L${X + 18} 668`} stroke="#5a3416" strokeWidth={24} fill="none" strokeLinejoin="round" /><path d={`M${X + 34} 200L${X + 20} 610L${X + 34} 640L${X + 18} 668`} stroke="#c98a48" strokeWidth={15} fill="none" strokeLinejoin="round" />
            <path d={`M${X + 144} 200L${X + 134} 560L${X + 124} 586L${X + 138} 604`} stroke="#5a3416" strokeWidth={24} fill="none" strokeLinejoin="round" /><path d={`M${X + 144} 200L${X + 134} 560L${X + 124} 586L${X + 138} 604`} stroke="#c98a48" strokeWidth={15} fill="none" strokeLinejoin="round" />
            {[-2, -1, 0, 1, 2, 3].map((i) => { const y = rung(i), l = X + 34 - ((y - 200) / 410) * 14, q = X + 144 - ((y - 200) / 360) * 10; return i === 2 ? <g key={i} transform={`rotate(${58 + swing * 2} ${l} ${y})`}><path d={`M${l} ${y}h78l8 -7`} stroke="#5a3416" strokeWidth={20} strokeLinecap="round" fill="none" /><path d={`M${l} ${y}h78`} stroke="#dca25d" strokeWidth={12} strokeLinecap="round" /></g> : i === 0 ? <g key={i}><path d={`M${l} ${y}h34l6 -9l5 14M${q} ${y}h-28l-7 8l-3 -12`} stroke="#5a3416" strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M${l} ${y}h32M${q} ${y}h-26`} stroke="#dca25d" strokeWidth={10} strokeLinecap="round" /></g> : <g key={i}><path d={`M${l} ${y}H${q}`} stroke="#5a3416" strokeWidth={20} strokeLinecap="round" /><path d={`M${l} ${y - 2}H${q}`} stroke="#dca25d" strokeWidth={12} strokeLinecap="round" /></g>; })}
          </g>
          {/* serpihan tangga di dasar */}
          <g transform={`translate(${X - 60} 900) rotate(-24)`}><path d="M-120 0H110" stroke="#5a3416" strokeWidth={22} strokeLinecap="round" /><path d="M-120 -2H110" stroke="#b67a3c" strokeWidth={13} strokeLinecap="round" />{[-70, 0, 70].map((x) => <path key={x} d={`M${x} 0v${x ? 64 : 34}`} stroke="#b67a3c" strokeWidth={13} strokeLinecap="round" />)}</g>
        </g>
        <path d={`M${X - 190} 238C${X - 160} 214 ${X - 140} 236 ${X - 128} 262M${X + 176} 240C${X + 150} 216 ${X + 142} 236 ${X + 134} 264`} stroke="#4f7d38" strokeWidth={26} fill="none" strokeLinecap="round" /><circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
