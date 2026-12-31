import React from 'react';
import {AbsoluteFill} from 'remotion';
import {mulberry32, useT, wave} from '../lib';

/** CSS 3D: kiub ais lutsinar dengan beri beku berpusing terapung dalam ruang sejuk. Ruang teks kiri. */
type B = {x: number; y: number; z: number; k: number; s: number};
const CUBES = (() => { const r = mulberry32(23), P = [[1290, 520, 120, 300], [1640, 300, -120, 215], [1010, 210, -260, 170], [1690, 770, 0, 220], [1020, 850, -60, 205], [1370, 130, -420, 160], [1330, 950, -300, 170], [740, 560, -640, 150], [1860, 540, -520, 170], [700, 120, -820, 130], [660, 960, -760, 140]]; return P.map(([x, y, z, s], i) => ({x, y, z, s, a: r() * 360, b: r() * 360, d: i % 2 ? 1 : -1, p: r(), berries: Array.from({length: i === 0 ? 5 : 3}, (_, k): B => ({x: (r() - 0.5) * 0.46, y: (r() - 0.5) * 0.46, z: (r() - 0.5) * 0.46, k: (i + k) % 3, s: 0.24 + r() * 0.1})), cr: Array.from({length: 6}, () => [r() * 80, r() * 80, r() * 180, r()])})); })();
const Berry: React.FC<{k: number; q: number}> = ({k, q}) => (
  <svg viewBox="-60 -60 120 120" width={q} height={q} style={{display: 'block', overflow: 'visible'}}>
    {k === 0 ? <g><circle r={48} fill="url(#ib)" /><path d="M8 -4L16 8L28 4L22 16L30 26L16 24L10 36L4 24L-10 26L-2 14L-8 4L4 8Z" fill="#141c44" opacity={0.9} /><ellipse cx={-18} cy={-22} rx={14} ry={8} transform="rotate(-35 -18 -22)" fill="#dbe6ff" opacity={0.7} /></g>
      : k === 1 ? <g>{Array.from({length: 24}, (_, i) => { const a = i * 2.4, d = Math.sqrt(i / 24) * 40; return <g key={i}><circle cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={13} fill="#8a0f38" /><circle cx={Math.cos(a) * d - 1.6} cy={Math.sin(a) * d - 2.4} r={10.4} fill="#e83a62" /><circle cx={Math.cos(a) * d - 4} cy={Math.sin(a) * d - 5} r={3} fill="#ffd4de" /></g>; })}</g>
        : <g><circle r={44} fill="url(#ir)" /><ellipse cx={-16} cy={-18} rx={13} ry={7} transform="rotate(-35 -16 -18)" fill="#ffe4e4" opacity={0.85} /><path d="M4 -42C10 -54 20 -58 30 -58" stroke="#5a8a3a" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-6 -42Q4 -34 14 -42" stroke="#5a1018" strokeWidth={4} fill="none" /></g>}
  </svg>
);

export const F147BerryIceCubes: React.FC = () => {
  const t = useT(), r = mulberry32(4);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 68% 42%, #f4fcff 0%, #c9ebf8 34%, #86c4e2 72%, #4b8fbd 100%)', overflow: 'hidden'}}>
      <svg width={0} height={0} style={{position: 'absolute'}}><defs><radialGradient id="ib" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#8fa8ee" /><stop offset="0.5" stopColor="#3c4f9e" /><stop offset="1" stopColor="#151c4a" /></radialGradient><radialGradient id="ir" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ff8a84" /><stop offset="0.5" stopColor="#d3202f" /><stop offset="1" stopColor="#6a0a1c" /></radialGradient></defs></svg>
      {Array.from({length: 46}, (_, i) => { const x = r() * 1920, y = r() * 1080, k = 1 + Math.floor(r() * 2), p = r(), s = 3 + r() * 9, u = (p + t * k) % 1; return <div key={i} style={{position: 'absolute', left: x + wave(t, 1, p) * 24, top: 1100 - u * 1180, width: s, height: s, borderRadius: '50%', background: '#fff', opacity: 0.75 * Math.sin(Math.PI * u)}} />; })}
      <div style={{position: 'absolute', inset: 0, perspective: 1700, perspectiveOrigin: '62% 48%'}}>
        <div style={{position: 'absolute', inset: 0, transformStyle: 'preserve-3d'}}>
          {CUBES.map((c, i) => {
            const rx = -26 + wave(t, 1, c.p) * 13, ry = c.b + c.d * 360 * t, h = c.s / 2, F = [[0, 0], [90, 0], [180, 0], [270, 0], [0, 90], [0, -90]];
            return (
              <div key={i} style={{position: 'absolute', left: c.x - h, top: c.y - h + wave(t, 1, c.p + 0.3) * 20, width: c.s, height: c.s, transformStyle: 'preserve-3d', transform: `translateZ(${c.z}px) rotateZ(${wave(t, 1, c.p) * 9}deg) rotateX(${rx}deg) rotateY(${ry}deg)`}}>
                {c.berries.map((b, k) => { const q = b.s * c.s * 1.22; return <div key={k} style={{position: 'absolute', left: h - q / 2, top: h - q / 2, transform: `translate3d(${b.x * c.s}px, ${b.y * c.s}px, ${b.z * c.s}px) rotateY(${-ry}deg) rotateX(${-rx}deg)`}}><Berry k={b.k} q={q} /></div>; })}
                {F.map(([a, e], k) => (
                  <div key={k} style={{position: 'absolute', inset: 0, borderRadius: c.s * 0.1, transform: `rotateY(${a}deg) rotateX(${e}deg) translateZ(${h}px)`, border: `${c.s * 0.018}px solid rgba(255,255,255,.85)`, boxSizing: 'border-box', background: `linear-gradient(${125 + k * 34}deg, rgba(255,255,255,.62) 0%, rgba(222,244,253,.2) 26%, rgba(150,208,236,.13) 58%, rgba(255,255,255,.4) 100%)`, boxShadow: `inset 0 0 ${c.s * 0.16}px rgba(255,255,255,.6)`, overflow: 'hidden'}}>
                    {c.cr.slice(k % 3, (k % 3) + 3).map((q, j) => <div key={j} style={{position: 'absolute', left: `${q[0]}%`, top: `${q[1]}%`, width: c.s * (0.16 + q[3] * 0.24), height: c.s * 0.012, background: 'rgba(255,255,255,.75)', borderRadius: 9, transform: `rotate(${q[2]}deg)`}} />)}
                    <div style={{position: 'absolute', left: '12%', top: '10%', width: '46%', height: '9%', borderRadius: 99, background: 'rgba(255,255,255,.7)', transform: 'rotate(-6deg)'}} />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(228,246,253,.62) 0%, rgba(228,246,253,.3) 24%, rgba(228,246,253,0) 44%)'}} />
    </AbsoluteFill>
  );
};
