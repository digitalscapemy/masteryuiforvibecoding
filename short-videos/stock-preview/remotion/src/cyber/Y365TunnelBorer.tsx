import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mesin korek terowong dari depan: kepala pemotong gergasi berputar, serpihan batu gugur, cincin amaran merah menyala apabila kawalan dirampas. */
const CX = 800, CY = 540, R = 440;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const P = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const RK = (() => { const r = mulberry32(21); return Array.from({length: 230}, () => { const x = r() * W, y = r() * H, s = 26 + r() * 62, n = 6, a0 = r() * 6; return {x, y, d: 'M' + Array.from({length: n}, (_, i) => { const a = a0 + (i / n) * 6.283, q = s * (0.65 + r() * 0.5); return `${(x + Math.cos(a) * q).toFixed(0)} ${(y + Math.sin(a) * q * 0.8).toFixed(0)}`; }).join('L') + 'Z', c: ['#4a4340', '#574e49', '#3d3735', '#655a52'][Math.floor(r() * 4)]}; }); })();
const CH = (() => { const r = mulberry32(4); return Array.from({length: 70}, () => ({a: r() * 6.283, d: 120 + r() * 330, p: r(), k: 3 + Math.floor(r() * 3), s: 6 + r() * 15, v: r() - 0.5})); })();
const DU = (() => { const r = mulberry32(8); return Array.from({length: 22}, () => ({x: CX - 460 + r() * 920, p: r(), k: 1 + Math.floor(r() * 2), s: 70 + r() * 110})); })();
export const Y365TunnelBorer: React.FC = () => {
  const t = useT(), al = ss(0.24, 0.38, t) * (1 - ss(0.7, 0.86, t)), rot = 180 * t * 2, sh = al * 4 * wave(t, 41), bl = al * (0.55 + 0.45 * wave(t, 10));
  return (
    <AbsoluteFill style={{background: '#2d2826'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="st" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffe08a" /><stop offset="0.45" stopColor="#f0b01e" /><stop offset="1" stopColor="#8f5f08" /></radialGradient><radialGradient id="gr" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#b9c1c9" /><stop offset="0.5" stopColor="#6d7680" /><stop offset="1" stopColor="#2f353b" /></radialGradient><linearGradient id="cd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f7f9" /><stop offset="0.5" stopColor="#99a3ad" /><stop offset="1" stopColor="#3f474f" /></linearGradient><radialGradient id="du"><stop offset="0" stopColor="#b9a48e" stopOpacity="0.4" /><stop offset="1" stopColor="#b9a48e" stopOpacity="0" /></radialGradient><radialGradient id="rg"><stop offset="0.6" stopColor="#ff3524" stopOpacity="0.75" /><stop offset="1" stopColor="#ff3524" stopOpacity="0" /></radialGradient><radialGradient id="vg" gradientUnits="userSpaceOnUse" cx={CX} cy={CY} r="1200"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#080606" stopOpacity="0.8" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="#39322f" />{RK.map((q, i) => <g key={i}><path d={q.d} fill="#1c1817" transform="translate(5 8)" /><path d={q.d} fill={q.c} stroke="#776a60" strokeOpacity={0.35} strokeWidth={3} /></g>)}
        <circle cx={CX} cy={CY} r={R + 210} fill="url(#rg)" opacity={bl} /><circle cx={CX} cy={CY} r={R + 52} fill="#14110f" />
        {/* perisai + segmen */}
        <g transform={`translate(${CX} ${CY})`}><circle r={R + 40} fill="url(#gr)" />{Array.from({length: 24}, (_, i) => { const on = al > 0.05 && (i + Math.floor(t * 40)) % 4 === 0; return <g key={i} transform={`rotate(${i * 15})`}><rect x={-26} y={-R - 34} width={52} height={24} rx={6} fill="#2a2f35" /><rect x={-15} y={-R - 28} width={30} height={12} rx={5} fill={on ? '#ff4030' : al > 0.4 ? '#7a1c14' : '#ffcf4a'} /></g>; })}<circle r={R + 5} fill="#120f0e" /></g>
        {/* kepala pemotong */}
        <g transform={`translate(${CX + sh} ${CY}) rotate(${rot})`}>
          <circle r={R - 6} fill="#23282d" />{Array.from({length: 6}, (_, i) => { const a = (i * Math.PI) / 3, w = 0.36; return <path key={i} d={`M${P(a - w, 96)}L${P(a - w * 0.82, R - 12)}A${R - 12} ${R - 12} 0 0 1 ${P(a + w * 0.82, R - 12)}L${P(a + w, 96)}Z`} fill="#6b4706" transform="translate(5 8)" />; })}
          {Array.from({length: 6}, (_, i) => { const a = (i * Math.PI) / 3, w = 0.36; return <g key={i}><path d={`M${P(a - w, 96)}L${P(a - w * 0.82, R - 12)}A${R - 12} ${R - 12} 0 0 1 ${P(a + w * 0.82, R - 12)}L${P(a + w, 96)}Z`} fill={i % 2 ? '#e3a51c' : '#f3bb34'} stroke="#7a5208" strokeWidth={6} />{/* gigi tepi alur */}
            {[0, 1, 2, 3, 4, 5].map((k) => { const r = 170 + k * 46, q = a + w * (0.98 - (r / R) * 0.16); return <path key={k} d={`M${P(q, r - 17)}L${P(q + 26 / r, r)}L${P(q, r + 17)}Z`} fill="url(#cd)" stroke="#23282d" strokeWidth={3} />; })}
            {/* cakera pemotong */}
            {[165, 245, 325, 398].map((r, k) => { const b = a + (k % 2 ? 0.1 : -0.1); return <g key={r} transform={`translate(${P(b, r).replace(' ', ',')}) rotate(${(b * 180) / Math.PI})`}><rect x={-27} y={-34} width={54} height={68} rx={9} fill="#3a2a08" /><g transform="rotate(90)"><ellipse rx={29} ry={14} fill="#1a1d20" cy={3} /><ellipse rx={28} ry={12} fill="url(#cd)" /><ellipse rx={13} ry={5.5} fill="#4b545d" /><path d={`M${-28 * Math.cos(t * 6.283 * 9)} 0h9`} stroke="#fff" strokeWidth={4} opacity={0.8} /></g></g>; })}
            {[0, 1, 2].map((k) => <circle key={k} cx={Math.cos(a + (k - 1) * 0.2) * (R - 34)} cy={Math.sin(a + (k - 1) * 0.2) * (R - 34)} r={7} fill="#7a5208" />)}</g>; })}
          <circle r={118} fill="#6b4706" cx={4} cy={7} /><circle r={116} fill="#f3bb34" stroke="#7a5208" strokeWidth={6} />{Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60 + 30}) translate(0 -72)`}><circle r={24} fill="#3a2a08" /><circle r={17} fill="url(#cd)" /><circle r={6} fill="#4b545d" /></g>)}<path d="M0 -44L38 -22V22L0 44L-38 22V-22Z" fill="url(#gr)" stroke="#23282d" strokeWidth={5} />
        </g>
        <circle cx={CX} cy={CY} r={R - 8} fill="url(#st)" opacity={0.2} /><path d={`M${CX - 330} ${CY - 250}A414 414 0 0 1 ${CX - 60} ${CY - 410}`} stroke="#fff" strokeWidth={15} opacity={0.24} fill="none" strokeLinecap="round" /><circle cx={CX} cy={CY} r={R - 4} fill="none" stroke="#ff4030" strokeWidth={14} opacity={bl * 0.85} />
        {/* serpihan */}
        {CH.map((c, i) => { const k = (t * c.k + c.p) % 1, x = CX + Math.cos(c.a) * c.d + c.v * 220 * k, y = CY + Math.sin(c.a) * c.d + 620 * k * k - 40 * k; return <path key={i} d={`M${-c.s} ${c.s * 0.3}L${-c.s * 0.3} ${-c.s}L${c.s} ${-c.s * 0.3}L${c.s * 0.5} ${c.s * 0.8}Z`} fill={['#8a7b6d', '#6d6057', '#a59482'][i % 3]} stroke="#2a2422" strokeWidth={3} transform={`translate(${x} ${y}) rotate(${k * 400 * (i % 2 ? 1 : -1)})`} opacity={Math.min(1, k * 8) * Math.min(1, (1 - k) * 4)} />; })}
        {/* longgokan + debu */}
        <path d="M250 1100Q330 1010 470 1016T760 984T1060 1010T1360 1100Z" fill="#574b43" /><path d="M330 1100Q450 1034 640 1036T980 1030T1290 1100Z" fill="#74665a" />{DU.map((d, i) => { const k = (t * d.k + d.p) % 1; return <circle key={i} cx={d.x + 90 * k} cy={1040 - k * 260} r={d.s * (0.6 + k)} fill="url(#du)" opacity={Math.sin(Math.PI * k)} />; })}
        {/* lampu sorot */}
        {[[1500, 160], [1500, 920]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><circle r={150} fill="url(#du)" /><rect x={-34} y={-27} width={68} height={54} rx={12} fill="#22262a" stroke="#565f68" strokeWidth={5} /><circle r={18} fill={bl > 0.4 ? '#ff4030' : '#fff0c0'} /></g>)}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
