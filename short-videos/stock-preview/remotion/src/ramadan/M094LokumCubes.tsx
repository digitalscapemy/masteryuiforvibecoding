import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** CSS 3D: kiub lokum ros dan pistachio jatuh berpusing dalam debu gula. */
const COL = [[236, 92, 128], [255, 168, 186], [150, 186, 86], [250, 204, 120]];
const CUBES = (() => { const r = mulberry32(21); const lanes = [1010, 1230, 1450, 1690, 830, 1840, 1120, 1570, 1340, 640]; return Array.from({length: 17}, (_, i) => ({x: lanes[i % 10] + (r() - 0.5) * 90, z: i % 10 === 9 ? -700 : -520 + ((i * 197) % 700), ph: (i * 0.618) % 1, k: 1, s: 120 + r() * 46, c: i % 4, ax: r() * 2 - 1, ay: r() * 2 - 1, az: r() * 2 - 1, n: 1 + (i % 2), a0: r() * 360})).sort((a, b) => a.z - b.z); })();
const DUST = (() => { const r = mulberry32(31); return Array.from({length: 170}, () => ({x: 420 + r() * 1500, ph: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 7, w: r() * 9})); })();
const NUT = (() => { const r = mulberry32(41); return Array.from({length: 7}, () => ({x: 12 + r() * 70, y: 12 + r() * 70, a: r() * 180, s: 8 + r() * 9})); })();
const POW = (() => { const r = mulberry32(51); return Array.from({length: 30}, () => ({x: r() * 100, y: r() * 100, s: 1 + r() * 3.4})); })();

const Face: React.FC<{tr: string; s: number; c: number[]; l: number; i: number}> = ({tr, s, c, l, i}) => { const m = (f: number) => `rgb(${c.map((v) => Math.round(Math.min(255, v * f))).join(',')})`; return (
  <div style={{position: 'absolute', width: s, height: s, left: -s / 2, top: -s / 2, transform: tr, backfaceVisibility: 'hidden', borderRadius: s * 0.13, background: `linear-gradient(135deg, ${m(l * 1.18)}, ${m(l)} 55%, ${m(l * 0.82)})`, overflow: 'hidden'}}>
    <svg viewBox="0 0 100 100" style={{width: '100%', height: '100%'}}><rect x={3} y={3} width={94} height={94} rx={12} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} />{NUT.slice(i % 3, (i % 3) + 4).map((n, k) => <path key={k} transform={`translate(${n.x} ${n.y}) rotate(${n.a + i * 60})`} d={`M${-n.s} 0Q0 ${-n.s * 0.7} ${n.s} 0Q0 ${n.s * 0.7} ${-n.s} 0Z`} fill={c[1] > c[0] ? '#6b8f2e' : '#a9c85c'} opacity={0.75} />)}{POW.map((p, k) => <circle key={k} cx={(p.x + i * 23) % 100} cy={(p.y + i * 41) % 100} r={p.s} fill="#fff" opacity={0.75} />)}<path d="M0 0H100V13Q80 21 62 12T26 14T0 12Z" fill="#fff" opacity={0.55} /></svg>
  </div>); };

export const M094LokumCubes: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 68% 42%, #fff3f0 0%, #fbd5da 42%, #ec9fb4 100%)', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>{[0, 1, 2, 3].map((i) => <circle key={i} cx={1310} cy={500} r={260 + i * 170} fill="none" stroke="#fff" strokeWidth={36} opacity={0.13} />)}
        {Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(1310 500) rotate(${i * 30 + 30 * t})`} d="M0 -560C40 -500 40 -430 0 -380C-40 -430 -40 -500 0 -560Z" fill="#fff" opacity={0.2} />)}
        {/* timbunan gula di bawah */}
        <path d={`M0 1080V1016C300 ${990} 560 1030 820 986C1040 940 1280 926 1500 960C1700 984 1840 960 1920 940V1080Z`} fill="#fff" opacity={0.6} /></svg>
      <div style={{position: 'absolute', width: W, height: H, perspective: 1500, perspectiveOrigin: '64% 45%', transformStyle: 'preserve-3d'}}>
        {CUBES.map((q, i) => { const p = (t * q.k + q.ph) % 1, y = -420 + p * 1960, rot = q.a0 + 360 * q.n * p + (q.n * 360 * 0), l = Math.hypot(q.ax, q.ay, q.az) || 1; const c = COL[q.c], h = q.s / 2; return (
          <div key={i} style={{position: 'absolute', left: q.x, top: 0, transformStyle: 'preserve-3d', transform: `translate3d(${wave(t, 1, q.ph) * 26}px, ${y}px, ${q.z}px) rotate3d(${(q.ax / l).toFixed(3)}, ${(q.ay / l).toFixed(3)}, ${(q.az / l).toFixed(3)}, ${rot}deg)`}}>
            <Face i={0} s={q.s} c={c} l={1.02} tr={`translateZ(${h}px)`} /><Face i={1} s={q.s} c={c} l={0.76} tr={`rotateY(180deg) translateZ(${h}px)`} /><Face i={2} s={q.s} c={c} l={0.88} tr={`rotateY(90deg) translateZ(${h}px)`} /><Face i={3} s={q.s} c={c} l={0.94} tr={`rotateY(-90deg) translateZ(${h}px)`} /><Face i={4} s={q.s} c={c} l={1.14} tr={`rotateX(90deg) translateZ(${h}px)`} /><Face i={5} s={q.s} c={c} l={0.7} tr={`rotateX(-90deg) translateZ(${h}px)`} />
          </div>); })}
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute'}}>
        {DUST.map((d, i) => { const p = (t * d.k + d.ph) % 1; return <circle key={i} cx={d.x + Math.sin(p * 8 + d.w) * 30} cy={-20 + p * 1120} r={d.s} fill="#fff" opacity={0.85 * Math.sin(p * Math.PI)} />; })}
        <path d="M900 1080C1080 1000 1300 990 1480 1016C1660 1040 1800 1010 1920 1000V1080Z" fill="#fff" opacity={0.9} />
      </svg>
    </AbsoluteFill>
  );
};
