import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, TAU, useT, wave} from '../lib';

/** Dinding jubin timbul: setiap jubin berpusing 3D ikut gelombang, satu muka fasa bulan, satu muka bintang. Tengah lapang. */
const S = 176, GAP = 14, NX = 11, NY = 6;
const TILES = (() => {
  const r = mulberry32(7), o: {i: number; j: number; k: number; n: number}[] = [];
  for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { if (i > 2 && i < 8 && j > 1 && j < 4) continue; o.push({i, j, k: (i + j * 3) % 8, n: r()}); }
  return o;
})();
const ease = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * u * (u * (u * 6 - 15) + 10); };
// fasa k/8: 0 bulan baru .. 4 purnama
const lit = (k: number, R: number) => {
  const p = k / 8; if (k === 0) return '';
  if (k === 4) return `M0 ${-R}A${R} ${R} 0 1 1 0 ${R}A${R} ${R} 0 1 1 0 ${-R}Z`;
  const c = Math.cos(TAU * p), rx = Math.abs(c) * R, right = p < 0.5, gib = c < 0;
  return right ? `M0 ${-R}A${R} ${R} 0 0 1 0 ${R}A${rx} ${R} 0 0 ${gib ? 1 : 0} 0 ${-R}Z` : `M0 ${-R}A${R} ${R} 0 0 0 0 ${R}A${rx} ${R} 0 0 ${gib ? 0 : 1} 0 ${-R}Z`;
};
const face: React.CSSProperties = {position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 16, overflow: 'hidden'};

const Tile: React.FC<{a: number; k: number; n: number}> = ({a, k, n}) => {
  const c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180);
  return (
    <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d', transform: `translateZ(${Math.abs(s) * 90 + 6}px) rotateY(${a}deg) rotateX(${s * 12}deg)`}}>
      <div style={{...face, background: `linear-gradient(135deg, hsl(218 34% ${44 + n * 5}%), hsl(222 40% ${29 + n * 4}%))`, transform: 'translateZ(9px)', boxShadow: 'inset 3px 3px 5px rgba(220,232,255,.5), inset -4px -5px 9px rgba(8,14,40,.55)'}}>
        <svg viewBox="-88 -88 176 176" width={S} height={S}>
          <circle r={57} fill="#1a2650" /><circle r={57} fill="none" stroke="#0d1536" strokeWidth={5} opacity={0.6} /><circle r={62} fill="none" stroke="#a9bce6" strokeWidth={1.6} opacity={0.6} />
          <path d={lit(k, 54)} fill="url(#mo)" />
          <g fill="#c9ae86" opacity={0.5} clipPath={`url(#lc${k})`}><circle cx={-18} cy={-20} r={12} /><circle cx={16} cy={8} r={16} /><circle cx={-14} cy={26} r={8} /><circle cx={30} cy={-24} r={7} /><circle cx={-36} cy={6} r={6} /></g>
          {[[-70, -70], [70, -70], [-70, 70], [70, 70]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0 -9L2.4 -2.4L9 0L2.4 2.4L0 9L-2.4 2.4L-9 0L-2.4 -2.4Z" fill="#e8d3a6" />)}
          <rect x={-88} y={-88} width={176} height={176} fill="#fff" opacity={Math.max(0, -s * c) * 0.7} />
        </svg>
      </div>
      <div style={{...face, background: `linear-gradient(135deg, hsl(40 52% ${93 - n * 4}%), hsl(34 34% ${80 - n * 4}%))`, transform: 'rotateY(180deg) translateZ(9px)', boxShadow: 'inset 3px 3px 5px rgba(255,255,255,.95), inset -4px -5px 9px rgba(120,92,56,.4)'}}>
        <svg viewBox="-88 -88 176 176" width={S} height={S}>
          <g fill="none" stroke="#b3945f" strokeWidth={3} opacity={0.8}><rect x={-44} y={-44} width={88} height={88} /><rect x={-44} y={-44} width={88} height={88} transform="rotate(45)" /><circle r={26} /></g>
          <g transform="translate(-1.5 -1.5)" fill="none" stroke="#fffaf0" strokeWidth={2}><rect x={-44} y={-44} width={88} height={88} /><rect x={-44} y={-44} width={88} height={88} transform="rotate(45)" /></g>
          {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -8C6 -14 5 -20 0 -25C-5 -20 -6 -14 0 -8Z" fill="#7d93c8" />)}
        </svg>
      </div>
      {/* tepi tebal */}
      <div style={{position: 'absolute', left: S / 2 - 9, top: 6, width: 18, height: S - 12, background: 'linear-gradient(#cdb489,#8f7650)', transform: `translateX(${S / 2 - 1}px) rotateY(90deg)`}} />
      <div style={{position: 'absolute', left: S / 2 - 9, top: 6, width: 18, height: S - 12, background: 'linear-gradient(#e3cda4,#a88d63)', transform: `translateX(${-S / 2 + 1}px) rotateY(90deg)`}} />
    </div>
  );
};

export const M011MoonPhaseTiles: React.FC = () => {
  const t = useT();
  const ox = (1920 - NX * (S + GAP) + GAP) / 2, oy = (1080 - NY * (S + GAP) + GAP) / 2;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 30% 20%, #e9dcc3, #b39d7c 75%)'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><defs><radialGradient id="mo" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fffdf3" /><stop offset="1" stopColor="#e5c992" /></radialGradient>{Array.from({length: 8}, (_, k) => <clipPath key={k} id={`lc${k}`}><path d={lit(k, 54) || 'M0 0'} /></clipPath>)}</defs></svg>
      <div style={{position: 'absolute', inset: 0, perspective: 1500, perspectiveOrigin: `${50 + 5 * wave(t, 1)}% ${46 + 4 * wave(t, 1, 0.25)}%`}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d'}}>
          {TILES.map(({i, j, k, n}) => {
            const ph = (((t - (i / NX) * 0.42 - (j / NY) * 0.16) % 1) + 1) % 1, a = 180 * ease(ph / 0.2) + 180 * ease((ph - 0.5) / 0.2), lift = Math.abs(Math.sin((a * Math.PI) / 180));
            return <div key={`${i}-${j}`} style={{position: 'absolute', left: ox + i * (S + GAP), top: oy + j * (S + GAP), width: S, height: S, transformStyle: 'preserve-3d'}}>
              <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#7a6546', boxShadow: `inset 6px 7px 12px rgba(40,26,8,.75)`}} />
              <div style={{position: 'absolute', left: 8 + lift * 34, top: 12 + lift * 34, width: S - lift * 30, height: S, borderRadius: 18, background: 'rgba(40,26,10,.42)', filter: `blur(${5 + lift * 7}px)`}} />
              <Tile a={a} k={k} n={n} />
            </div>;
          })}
          {/* panel lapang tengah */}
          <div style={{position: 'absolute', left: ox + 3 * (S + GAP), top: oy + 2 * (S + GAP), width: 5 * (S + GAP) - GAP, height: 2 * (S + GAP) - GAP, borderRadius: 20, background: 'linear-gradient(135deg,#fbf4e4,#e2cfac)', boxShadow: '12px 16px 26px rgba(50,34,12,.45), inset 4px 4px 6px #fff, inset -5px -6px 12px rgba(140,108,64,.35)'}}>
            <div style={{position: 'absolute', inset: 18, borderRadius: 10, border: '3px solid #b99a62', opacity: 0.6}} />
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${115 + 6 * wave(t, 1)}deg, rgba(255,246,220,.3), rgba(255,246,220,0) 45%, rgba(20,16,40,.28))`}} />
    </AbsoluteFill>
  );
};
