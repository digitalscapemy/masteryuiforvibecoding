import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro kebun hop dilihat dari bawah: tali bertemu di langit, sulur melilit naik tanpa henti. */
const VP = [960, 470], K = '#1d3a2b', G1 = '#3f7a45', G2 = '#79a64f', G3 = '#b9cf72', RD = '#c2452f', CR = '#f6e6bf';
const ST = Array.from({length: 14}, (_, i) => { const a = (i / 14) * TAU + 0.11, r = 1330; return {a, x: VP[0] + Math.cos(a) * r, y: VP[1] + Math.sin(a) * r * 0.86, i, v: i % 3}; });
const HOP = 'M0 0C-30 6 -48 34 -46 66C-44 104 -20 132 0 150C20 132 44 104 46 66C48 34 30 6 0 0Z';
const Hop: React.FC<{s: number; r: number}> = ({s, r}) => <g transform={`rotate(${r}) scale(${s})`}><path d={HOP} fill={K} transform="scale(1.12 1.08)" /><path d={HOP} fill={G2} />{[0, 1, 2, 3, 4].map((q) => (q % 2 ? [-24, 0, 24] : [-13, 13]).map((x, k) => <path key={`${q}${k}`} transform={`translate(${x * (1 - q * 0.1)} ${10 + q * 25})`} d="M0 -8C-16 0 -18 22 0 38C18 22 16 0 0 -8Z" fill={q % 2 ? G3 : '#d7e39a'} stroke={G1} strokeWidth={3} />))}<path d="M0 0V-26" stroke={K} strokeWidth={7} /></g>;
const LF = 'M0 0C-20 -24 -62 -18 -92 -44C-86 -62 -96 -84 -90 -104C-66 -100 -52 -108 -40 -124C-32 -148 -14 -162 0 -190C14 -162 32 -148 40 -124C52 -108 66 -100 90 -104C96 -84 86 -62 92 -44C62 -18 20 -24 0 0Z';
const Leaf: React.FC<{s: number; r: number; f: string}> = ({s, r, f}) => <g transform={`rotate(${r}) scale(${s})`}><path d={LF} fill={K} transform="translate(0 6) scale(1.08)" /><path d={LF} fill={f} /><path d="M0 0C20 -24 62 -18 92 -44C86 -62 96 -84 90 -104C66 -100 52 -108 40 -124C32 -148 14 -162 0 -190Z" fill={K} opacity={0.18} /><path d="M0 -4V-160M0 -24L-70 -66M0 -24L70 -66M0 -70L-34 -116M0 -70L34 -116" stroke={CR} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} /></g>;
const seedR = ST.map((s) => { const r = mulberry32(s.v * 11 + 3); return Array.from({length: 3}, () => ({a: r() * 50, h: r() > 0.4})); });
const birds = [[0.2, -210, 0.9], [0.5, -250, 0.7], [0.62, -205, 0.6]];

export const F199HopsTwine: React.FC = () => {
  const t = useT(), Z = 9, STP = 3; // 9 nod setiap tali, naik 3 nod setiap loop (corak ulang 3)
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="sk" gradientUnits="userSpaceOnUse" cx={VP[0]} cy={VP[1]} r="1250"><stop offset="0" stopColor="#fdf3d6" /><stop offset="0.26" stopColor="#f8e3ae" /><stop offset="0.27" stopColor="#f3cf87" /><stop offset="0.46" stopColor="#eeb866" /><stop offset="0.47" stopColor="#e39a50" /><stop offset="1" stopColor="#cf6f3c" /></radialGradient><pattern id="gn" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(33)"><circle cx="2" cy="2" r="0.9" fill={K} opacity="0.16" /></pattern></defs>
        <rect width={W} height={H} fill="url(#sk)" />
        <g transform={`translate(${VP[0]} ${VP[1]}) rotate(${(t * 360) / 28})`}>{Array.from({length: 28}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 28})`} d="M290 -14L1500 -84V84L290 14Z" fill="#fbe3a4" opacity={0.3} />)}</g>
        {birds.map(([p, y, s], i) => { const x = ((t + p) % 1) * 760 - 380, f = wave(t, 10, i * 0.3) * 16, o = Math.min(1, (380 - Math.abs(x)) / 90); return <path key={i} transform={`translate(${VP[0] + x} ${VP[1] + y * 0.42 + 24 * wave(t, 1, i * 0.3)}) scale(${s})`} d={`M-46 ${-f}Q-22 ${-14 - f * 0.4} 0 0Q22 ${-14 - f * 0.4} 46 ${-f}Q20 ${-2 - f * 0.2} 0 11Q-20 ${-2 - f * 0.2} -46 ${-f}Z`} fill={K} opacity={o} />; })}
        <g fill="none" stroke={K}>{[225, 470, 860].map((r, i) => <ellipse key={r} cx={VP[0]} cy={VP[1]} rx={r} ry={r * 0.86} strokeWidth={[4, 6, 10][i]} opacity={0.65} />)}</g>
        {ST.map((s) => {
          const at = (u: number) => { const q = 0.17 + 0.83 * Math.pow(u, 1.7); return {x: VP[0] + (s.x - VP[0]) * q, y: VP[1] + (s.y - VP[1]) * q, q}; }, deg = (s.a * 180) / Math.PI, nx = -Math.sin(s.a), ny = Math.cos(s.a), e = at(0), f = at(1);
          const tw = (u: number) => Math.sin(TAU * (u * Z / 1.5 + t * (STP / 1.5)) + s.i), vine = Array.from({length: 90}, (_, k) => { const u = k / 89, p = at(u), w = tw(u) * 24 * p.q; return `${(p.x + nx * w).toFixed(1)} ${(p.y + ny * w).toFixed(1)}`; }).join('L');
          return (
            <g key={s.i}>
              <path d={`M${e.x + nx * 1.5} ${e.y + ny * 1.5}L${f.x + nx * 10} ${f.y + ny * 10}L${f.x - nx * 10} ${f.y - ny * 10}L${e.x - nx * 1.5} ${e.y - ny * 1.5}Z`} fill={RD} stroke={K} strokeWidth={2} />
              <path d={`M${vine}`} stroke={K} strokeWidth={15} fill="none" strokeLinejoin="round" /><path d={`M${vine}`} stroke={G2} strokeWidth={8} fill="none" strokeLinejoin="round" />
              {Array.from({length: Z + 1}, (_, k) => k).map((k) => { const u = (k + 1 - ((t * STP) % 1)) / Z, id = (((k + Math.floor(t * STP)) % 3) + 3) % 3; if (u > 1.06 || u <= 0) return null; const p = at(Math.min(1.05, u)), sd = seedR[s.i][id], g = p.q * 0.92 * Math.min(1, u * 5), sw = wave(t, 1, s.i * 0.17 + id * 0.3) * 6, w = tw(u) * 24 * p.q; return (
                <g key={k} transform={`translate(${p.x + nx * w} ${p.y + ny * w})`}><Leaf s={g * 0.9} r={deg + 12 + sd.a * 0.4 + sw} f={id === 1 ? G2 : G1} /><Leaf s={g * 0.82} r={deg + 170 - sd.a * 0.4 - sw} f={id === 2 ? G2 : G1} />{sd.h || id < 2 ? <><Hop s={g * 1.12} r={sw * 1.6 - 16} /><g transform={`translate(${54 * g} ${16 * g})`}><Hop s={g * 0.94} r={sw * 1.6 + 24} /></g></> : null}</g>
              ); })}
            </g>
          );
        })}
        <rect width={W} height={H} fill="url(#gn)" /><rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={CR} strokeWidth={32} /><rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={K} strokeWidth={6} />
      </svg>
    </AbsoluteFill>
  );
};
