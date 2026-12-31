import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster brutalis: empangan konkrit melengkung, air melimpah dari puncak ke kolam bawah. */
const BAY = [330, 500, 670, 840, 1010];
const r = mulberry32(6);
const STREAK = BAY.flatMap((x, b) => Array.from({length: 26}, () => ({b, u: r(), w: 3 + r() * 11, l: 60 + r() * 170, ph: r(), k: 4 + Math.floor(r() * 3), c: r()})));
const FOAM = Array.from({length: 110}, () => ({x: 270 + r() * 900, s: 14 + r() * 44, ph: r(), k: 1 + Math.floor(r() * 3), d: r()}));
const SPR = Array.from({length: 60}, () => ({x: 300 + r() * 860, s: 3 + r() * 8, ph: r(), k: 2 + Math.floor(r() * 3), h: 90 + r() * 190, dx: (r() - 0.5) * 120}));
const GRAIN = Array.from({length: 420}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.6}));
const face = (x: number, v: number) => 740 + (x - 740) * (1 + v * 0.16); // melebar ke bawah
export const F309DamSpillway: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#e9e3d6'}}>
      <defs>
        <linearGradient id="con" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6f7378" /><stop offset="0.45" stopColor="#a9abaa" /><stop offset="1" stopColor="#c9c8c2" /></linearGradient>
        <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c49c2" /><stop offset="0.5" stopColor="#3f78e6" /><stop offset="1" stopColor="#a8c9f7" /></linearGradient>
        <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f78e6" /><stop offset="1" stopColor="#12308a" /></linearGradient>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2c3438" /><stop offset="1" stopColor="#4a5557" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#ece5d6" />
      <circle cx={1500} cy={350} r={190} fill="#e2452c" />
      {/* awan jalur hanyut */}
      {[[1290, 300, 330], [1560, 392, 300], [1120, 180, 240], [1660, 210, 220]].map(([x, y, w], i) => <g key={i} transform={`translate(${wave(t, 1, i * 0.27) * 46} 0)`}><rect x={x} y={y} width={w} height={22} rx={11} fill="#ece5d6" /><rect x={x + 60} y={y + 30} width={w * 0.7} height={16} rx={8} fill="#cfc8b8" /></g>)}
      <path d="M1000 800L1240 470L1370 560L1560 400L1720 520L1920 430V1080H1000Z" fill="#8c9694" /><path d="M1040 860L1330 600L1500 690L1700 560L1920 660V1080H1040Z" fill="url(#hl)" />
      <path d="M0 1080V300L110 250L200 330L260 1080Z" fill="#3a4447" /><path d="M0 1080V420L90 400L170 1080Z" fill="#262e31" />
      {Array.from({length: 15}, (_, i) => { const x = 1215 + i * 52, y = 800 - ((i * 37) % 60) - i * 5; return <path key={i} d={`M${x - 22} ${y + 40}L${x + wave(t, 1, i * 0.1) * 2} ${y - 52}L${x + 22} ${y + 40}Z`} fill={i % 2 ? '#1c2427' : '#2a3539'} />; })}
      {/* badan empangan */}
      <path d={`M190 250H1290L1400 1000H60Z`} fill="url(#con)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${184 - i * 13} ${330 + i * 78}H${1300 + i * 11}`} stroke="#5d6165" strokeWidth={3} opacity={0.5} />)}
      {Array.from({length: 26}, (_, i) => { const x = 215 + i * 43; return <circle key={i} cx={x} cy={292} r={4} fill="#55595d" />; })}
      {/* menara pengawal */}
      {BAY.concat([1180]).map((x, i) => { const px = x - 88; return <g key={i}><path d={`M${px - 20} 196H${px + 26}V286L${face(px + 40, 1)} 1000H${face(px - 34, 1)}L${px - 20} 286Z`} fill="#8b8e90" /><path d={`M${px + 8} 196H${px + 26}V286L${face(px + 40, 1)} 1000H${face(px + 10, 1)}L${px + 8} 286Z`} fill="#dcdad2" /><rect x={px - 32} y={176} width={70} height={26} fill="#55595d" /></g>; })}
      <rect x={176} y={138} width={1130} height={40} fill="#c9c8c2" /><rect x={176} y={170} width={1130} height={14} fill="#4a4e52" />
      {Array.from({length: 38}, (_, i) => <rect key={i} x={190 + i * 29.6} y={106} width={5} height={34} fill="#3a4447" />)}<rect x={180} y={102} width={1122} height={7} fill="#3a4447" />
      {/* air */}
      {BAY.map((x, b) => {
        const l = x - 58, R = x + 60; const cid = `w${b}`;
        const d = `M${l} 236H${R}V292L${face(R, 1) + 6} 990H${face(l, 1) - 6}L${l} 292Z`;
        return <g key={b}><clipPath id={cid}><path d={d} /></clipPath><path d={d} fill="url(#wat)" /><g clipPath={`url(#${cid})`}>
          {STREAK.filter((s) => s.b === b).map((s, i) => { const u = (t * s.k + s.ph) % 1, v = Math.pow(u, 1.7), y = 210 + v * 880, x0 = l + s.u * (R - l), q = (yy: number) => face(x0, Math.max(0, (yy - 292) / 708)); const y1 = y - s.l * (0.3 + v * 1.2); return <path key={i} d={`M${q(y1)} ${y1}L${q(y)} ${y}`} stroke={s.c > 0.55 ? '#fff' : s.c > 0.25 ? '#bcd6fb' : '#1538a5'} strokeWidth={s.w} strokeLinecap="round" opacity={0.8} />; })}
          <path d={`M${l} 246H${R}`} stroke="#fff" strokeWidth={8} opacity={0.8} />
        </g></g>;
      })}
      {/* sungai bawah + buih */}
      <path d="M0 985C300 960 1000 960 1400 985C1600 995 1760 975 1920 985V1080H0Z" fill="url(#riv)" />
      {[0, 1, 2].map((j) => { const p = 'M-240 ' + (1016 + j * 26) + Array.from({length: 11}, () => 'q60 -20 120 0t120 0').join(''); return <path key={j} d={p} transform={`translate(${((t * (j + 1)) % 1) * 240} 0)`} fill="none" stroke={j % 2 ? '#a8c9f7' : '#fff'} strokeWidth={6} opacity={0.6} strokeLinecap="round" />; })}
      {FOAM.map((f, i) => { const u = (t * f.k + f.ph) % 1, k = Math.sin(u * Math.PI); return <circle key={i} cx={f.x + (f.x - 720) * 0.12 * u} cy={992 - k * 34 * f.d - f.d * 18} r={f.s * (0.35 + 0.75 * k)} fill={f.d > 0.6 ? '#fff' : f.d > 0.3 ? '#dfeafb' : '#a8c9f7'} />; })}
      {SPR.map((s, i) => { const u = (t * s.k + s.ph) % 1; return <circle key={i} cx={s.x + s.dx * u} cy={965 - s.h * 4 * u * (1 - u)} r={s.s * Math.sin(Math.PI * u)} fill="#fff" />; })}
      {GRAIN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? '#1b1f22' : '#fff'} opacity={0.13} />)}
    </svg>
  );
};
void TAU;
