import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Komik halftone: rumah dihimpit ragum bengkel, pemegang diputar, rumah menjadi kurus dan peluh keluar. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const K = '#17130f';

export const W266HouseInVise: React.FC = () => {
  const t = useT();
  const s = ss(0.08, 0.44, t) - ss(0.62, 0.9, t), stp = s + 0.012 * wave(t, 14) * Math.sin(s * Math.PI), w = 1 - stp * 0.44, h = 1 + stp * 0.2, HW = 230 * w, jx = 960 - HW - 14, jr = 960 + HW + 14, rot = s * 720, shk = (s > 0.9 ? wave(t, 26) * 3 : 0);
  return (
    <AbsoluteFill style={{background: '#38b0de'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx={13} cy={13} r={7} fill="#1f8fc0" /></pattern><pattern id="d2" width={15} height={15} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx={7.5} cy={7.5} r={3.9} fill="#17130f" /></pattern><pattern id="d3" width={17} height={17} patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><circle cx={8} cy={8} r={5} fill="#b8321f" /></pattern>{G('fd', '#8fdcf7', '#8fdcf7 .5 .8', '#8fdcf7 1 0')}
        </defs>
        <rect width={W} height={H} fill="#38b0de" /><rect width={W} height={H} fill="url(#d1)" /><circle cx={960} cy={520} r={760} fill="url(#fd)" />
        <g transform={`rotate(${t * 15} 960 520)`}>{seq(24).map((i) => <path key={i} transform={`rotate(${i * 15} 960 520)`} d={`M960 ${-60 - stp * 60}L${940} -900H980Z`} fill="#fff" opacity={0.8} />)}</g>
        <g stroke={K} strokeWidth={10} strokeLinejoin="round"><path d="M-20 900H1940V1100H-20Z" fill="#e8a04a" /><path d="M-20 930H1940" strokeWidth={5} />{seq(8).map((i) => <path key={i} d={`M${i * 260 - 40} ${962 + (i % 3) * 34}q90 -16 190 0`} strokeWidth={5} fill="none" />)}</g>
        <g stroke={K} strokeWidth={11} strokeLinejoin="round">
          <path d="M520 900V820H1400V900Z" fill="#c9372a" /><path d="M520 872H1400V900H520Z" fill="url(#d3)" strokeWidth={0} /><rect x={400} y={800} width={1120} height={44} fill="#8a949c" />
          <path d={`M${jx - 90} 420H${jx}V800H${jx - 150}V700Q${jx - 150} 640 ${jx - 90} 620Z`} fill="#e2503f" /><rect x={jx - 26} y={404} width={34} height={280} fill="#dfe6ea" /><path d={`M${jx - 60} 640V790H${jx - 130}V710Q${jx - 126} 664 ${jx - 60} 640Z`} fill="url(#d3)" strokeWidth={0} />
          <path d={`M${jr + 90} 420H${jr}V800H${jr + 150}V700Q${jr + 150} 640 ${jr + 90} 620Z`} fill="#e2503f" /><rect x={jr - 8} y={404} width={34} height={280} fill="#dfe6ea" /><path d={`M${jr + 60} 640V790H${jr + 130}V710Q${jr + 126} 664 ${jr + 60} 640Z`} fill="url(#d3)" strokeWidth={0} />
          <rect x={jr + 142} y={706} width={Math.max(20, 1560 - jr - 142)} height={42} fill="#8a949c" />{seq(12).map((i) => { const x = jr + 160 + i * 26 + (rot / 360 * 26) % 26; return x < 1550 ? <path key={i} d={`M${x} 708l-12 38`} strokeWidth={6} /> : null; })}<rect x={1548} y={690} width={64} height={74} rx={14} fill="#dfe6ea" />
          {(() => { const c = Math.cos(rot * Math.PI / 180), l = 190 * c; return <g><path d={`M1580 ${727 - l}V${727 + l}`} strokeWidth={36} strokeLinecap="round" /><path d={`M1580 ${727 - l}V${727 + l}`} stroke="#ffd23c" strokeWidth={17} strokeLinecap="round" /><circle cx={1580} cy={727 - l} r={26} fill="#ffd23c" /><circle cx={1580} cy={727 + l} r={26} fill="#ffd23c" /></g>; })()}
        </g>
        <g transform={`translate(${960 + shk} 800) scale(${w} ${h})`} stroke={K} strokeWidth={10} strokeLinejoin="round">
          <path d="M120 -430V-600H176V-380Z" fill="#c9372a" /><rect x={-230} y={-330} width={460} height={330} fill="#fff" /><path d={`M150 -330Q${190} -160 150 0H226V-330Z`} fill="url(#d2)" strokeWidth={0} opacity={0.8} /><path d="M-262 -320L0 -560L262 -320Z" fill="#ffd23c" /><path d="M60 -505L262 -320H120Z" fill="#ff9e1b" strokeWidth={0} /><path d="M-262 -320L0 -560L262 -320Z" fill="none" />
          {[-170, 70].map((x) => <g key={x}><rect x={x} y={-260} width={100} height={96} fill="#8fdcf7" /><path d={`M${x + 50} -260v96M${x} -212h100`} strokeWidth={7} /></g>)}<path d="M-50 0V-140H50V0Z" fill="#e2503f" /><circle cx={26} cy={-70} r={6} fill="#ffd23c" />
          {stp > 0.05 && <g opacity={Math.min(1, stp * 2.4)} strokeWidth={7} fill="none"><path d="M-226 -190l50 24l-22 30l54 40M226 -120l-60 30l24 34l-50 30M-60 -330l26 50l-34 26l20 40" /></g>}
        </g>
        {stp > 0.25 && seq(6).map((i) => { const u = fr(t * 5 + i / 6), s2 = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${960 + s2 * (HW * 0.7 + u * 150)} ${240 - Math.sin(u * Math.PI) * 90 + u * 120}) rotate(${s2 * (30 + u * 80)}) scale(${(1 - u) * stp * 1.5})`} d="M0 -28Q20 0 14 14A15 15 0 0 1 -14 14Q-20 0 0 -28Z" fill="#fff" stroke={K} strokeWidth={6} />; })}
        {stp > 0.5 && [-1, 1].map((q) => seq(3).map((i) => <path key={`${q}${i}`} d={`M${960 + q * (HW + 170)} ${470 + i * 60}l${q * (50 + 14 * wave(t, 8, i * 0.2))} ${-20 + i * 20}`} stroke={K} strokeWidth={11} strokeLinecap="round" opacity={ss(0.5, 0.9, stp)} />))}
      </svg>
    </AbsoluteFill>
  );
};
