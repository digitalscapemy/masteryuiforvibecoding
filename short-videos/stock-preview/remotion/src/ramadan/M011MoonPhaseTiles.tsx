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

const Tile: React.FC<{a: number; k: number; n: number}> = ({a, k, n}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q), s = Math.sin(q), f = c >= 0, cx = Math.max(0.045, Math.abs(c)), sg = f ? 1 : -1, z = 1 + 0.1 * Math.abs(s), sk = -s * sg * 0.13, off = s * sg * 13;
  const m = (o: number) => `matrix(${cx * z} ${sk * z} 0 ${z} ${o * z} 0)`;
  return (
    <g>
      {[-1, -0.5, 0, 0.5].map((o) => <rect key={o} transform={m(off * o)} x={-S / 2} y={-S / 2} width={S} height={S} rx={16} fill={o < 0 ? '#8f7650' : '#d3bb90'} />)}
      <g transform={m(off)}>
        {f ? <>
          <rect x={-88} y={-88} width={176} height={176} rx={16} fill={`hsl(220 38% ${35 + n * 6}%)`} /><rect x={-88} y={-88} width={176} height={176} rx={16} fill="url(#bev)" /><rect x={-85} y={-85} width={170} height={170} rx={14} fill="none" stroke="url(#edg)" strokeWidth={6} />
          <circle r={57} fill="#1a2650" /><circle r={57} fill="none" stroke="#0d1536" strokeWidth={5} opacity={0.6} /><circle r={62} fill="none" stroke="#a9bce6" strokeWidth={1.6} opacity={0.6} /><path d={lit(k, 54)} fill="url(#mo)" />
          <g fill="#c9ae86" opacity={0.5} clipPath={`url(#lc${k})`}><circle cx={-18} cy={-20} r={12} /><circle cx={16} cy={8} r={16} /><circle cx={-14} cy={26} r={8} /><circle cx={30} cy={-24} r={7} /><circle cx={-36} cy={6} r={6} /></g>
          {[[-68, -68], [68, -68], [-68, 68], [68, 68]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y})`} d="M0 -9L2.4 -2.4L9 0L2.4 2.4L0 9L-2.4 2.4L-9 0L-2.4 -2.4Z" fill="#e8d3a6" />)}
        </> : <>
          <rect x={-88} y={-88} width={176} height={176} rx={16} fill={`hsl(38 46% ${88 - n * 5}%)`} /><rect x={-88} y={-88} width={176} height={176} rx={16} fill="url(#bev)" /><rect x={-85} y={-85} width={170} height={170} rx={14} fill="none" stroke="url(#edg)" strokeWidth={6} />
          <g fill="none" stroke="#b3945f" strokeWidth={3} opacity={0.8}><rect x={-44} y={-44} width={88} height={88} /><rect x={-44} y={-44} width={88} height={88} transform="rotate(45)" /><circle r={26} /></g><g transform="translate(-1.5 -1.5)" fill="none" stroke="#fffaf0" strokeWidth={2}><rect x={-44} y={-44} width={88} height={88} /><rect x={-44} y={-44} width={88} height={88} transform="rotate(45)" /></g>
          {Array.from({length: 8}, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -8C6 -14 5 -20 0 -25C-5 -20 -6 -14 0 -8Z" fill="#7d93c8" />)}
        </>}
        <rect x={-88} y={-88} width={176} height={176} rx={16} fill={s * sg > 0 ? '#1a1030' : '#fff'} opacity={Math.abs(s) * (s * sg > 0 ? 0.42 : 0.5)} />
      </g>
    </g>
  );
};

export const M011MoonPhaseTiles: React.FC = () => {
  const t = useT(), ox = (1920 - NX * (S + GAP) + GAP) / 2, oy = (1080 - NY * (S + GAP) + GAP) / 2, px = ox + 3 * (S + GAP), py = oy + 2 * (S + GAP), pw = 5 * (S + GAP) - GAP, ph0 = 2 * (S + GAP) - GAP;
  const L = TILES.map((q) => { const ph = (((t - (q.i / NX) * 0.42 - (q.j / NY) * 0.16) % 1) + 1) % 1, a = 180 * ease(ph / 0.2) + 180 * ease((ph - 0.5) / 0.2); return {...q, a, lift: Math.abs(Math.sin((a * Math.PI) / 180)), x: ox + q.i * (S + GAP) + S / 2, y: oy + q.j * (S + GAP) + S / 2}; });
  return (
    <AbsoluteFill style={{background: '#b39d7c'}}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <defs>
          <radialGradient id="bg" cx="0.3" cy="0.2" r="1"><stop offset="0" stopColor="#e9dcc3" /><stop offset="1" stopColor="#a8906c" /></radialGradient>
          <radialGradient id="mo" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fffdf3" /><stop offset="1" stopColor="#e5c992" /></radialGradient>
          <linearGradient id="bev" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#0a0a20" stopOpacity="0.3" /></linearGradient><linearGradient id="edg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.5" stopColor="#fff" stopOpacity="0.06" /><stop offset="1" stopColor="#140c04" stopOpacity="0.5" /></linearGradient>
          <linearGradient id="pn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf7e8" /><stop offset="1" stopColor="#e2cfac" /></linearGradient><linearGradient id="hol" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3d2c18" /><stop offset="1" stopColor="#86704e" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#fff6dc" stopOpacity="0.3" /><stop offset="0.45" stopColor="#fff6dc" stopOpacity="0" /><stop offset="1" stopColor="#141028" stopOpacity="0.32" /></linearGradient>
          {Array.from({length: 8}, (_, k) => <clipPath key={k} id={`lc${k}`}><path d={lit(k, 54) || 'M0 0'} /></clipPath>)}
        </defs>
        <rect width={1920} height={1080} fill="url(#bg)" />
        {L.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y})`}><rect x={-88} y={-88} width={176} height={176} rx={16} fill="url(#hol)" />{[0, 1, 2].map((k) => <rect key={k} x={-88 + 6 + k * 3 + q.lift * 26} y={-88 + 9 + k * 4 + q.lift * 28} width={176 - q.lift * 70} height={176} rx={18} fill="#1e1206" opacity={0.17} />)}</g>)}
        {[0, 1, 2, 3].map((k) => <rect key={k} x={px + 5 + k * 5} y={py + 7 + k * 6} width={pw} height={ph0} rx={22} fill="#1e1206" opacity={0.13} />)}<rect x={px} y={py} width={pw} height={ph0} rx={20} fill="url(#pn)" /><rect x={px + 3} y={py + 3} width={pw - 6} height={ph0 - 6} rx={18} fill="none" stroke="url(#edg)" strokeWidth={6} /><rect x={px + 20} y={py + 20} width={pw - 40} height={ph0 - 40} rx={10} fill="none" stroke="#b99a62" strokeWidth={3} opacity={0.6} />
        {L.slice().sort((a, b) => a.lift - b.lift).map((q) => <g key={`${q.i}-${q.j}`} transform={`translate(${q.x} ${q.y})`}><Tile a={q.a} k={q.k} n={q.n} /></g>)}
        <rect width={1920} height={1080} fill="url(#lt)" opacity={0.85 + 0.15 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
