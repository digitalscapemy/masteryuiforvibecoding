import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Studio putih: kulit emas syiling dikupas sebagai satu pilin panjang yang bergantung, mendedahkan isi biru kosong berongga di dalamnya. */
const CX = 640, CY = 400, R = 262, TURN = 4.2;
const ez = (u: number) => u * u * (3 - 2 * u);
export const W094PeelCoin: React.FC = () => {
  const t = useT(), p = 0.14 + 0.78 * ez(0.5 - 0.5 * Math.cos(TAU * t)), A0 = -1.1, turns = TURN * p, aE = A0 + turns * TAU, bob = 9 * wave(t, 1, 0.1);
  // kulit berbaki: pilin lebar jalur w dari luar ke dalam
  const w = R / TURN, rad = (q: number) => R - (q / TAU) * w; // q = sudut terkumpul
  const Q = turns * TAU;
  const outer = Array.from({length: 121}, (_, i) => { const q = Q + (i / 120) * TAU, k = Math.max(0, Math.min(R, rad(q))); return [k * Math.cos(A0 + q), k * Math.sin(A0 + q)]; });
  const skin = 'M' + outer.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z';
  // reben terkupas: heliks bergantung dari hujung kupasan
  const rr = Math.max(0, rad(Q)), ex = rr * Math.cos(aE), ey = rr * Math.sin(aE), N = Math.round(26 + 150 * p), loops = 1 + 5.2 * p;
  const hx = Array.from({length: N + 1}, (_, i) => { const u = i / N, a = u * loops * TAU + 0.5 * wave(t, 1), g = Math.min(1, u * 5), rad2 = (46 + 24 * Math.sin(u * 3)) * g; return {x: ex + g * 190 * (1 - Math.max(0, 1 - u * 3) ** 2 * 0.4) * 0.9 + rad2 * Math.sin(a) + 16 * wave(t, 2, -u) * u, y: ey + 34 * g + u * (700 * p) * 0.86 + rad2 * 0.36 * Math.cos(a), z: Math.cos(a), u}; });
  const bw = w * 0.42;
  const quads = hx.slice(0, -1).map((a, i) => { const b = hx[i + 1], e = 1 - 0.4 * a.u; return {z: a.z, d: `M${a.x.toFixed(1)} ${(a.y - bw * e).toFixed(1)}L${b.x.toFixed(1)} ${(b.y - bw * e).toFixed(1)}L${b.x.toFixed(1)} ${(b.y + bw * e).toFixed(1)}L${a.x.toFixed(1)} ${(a.y + bw * e).toFixed(1)}Z`, i, l: 0.5 + 0.5 * Math.cos(a.u * loops * TAU + 0.9)}; });
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 34% 38%, #ffffff 0%, #eef3f8 52%, #d3deea 100%)'}}>
      <svg width={W} height={H}>
        <defs>
          <radialGradient id="w94g" gradientUnits="userSpaceOnUse" cx="-90" cy="-110" r="430"><stop offset="0" stopColor="#fff6c8" /><stop offset=".4" stopColor="#f6c850" /><stop offset="1" stopColor="#c2831e" /></radialGradient>
          <radialGradient id="w94i" gradientUnits="userSpaceOnUse" cx="60" cy="80" r="330"><stop offset="0" stopColor="#5f9fe0" /><stop offset=".6" stopColor="#2f6fb8" /><stop offset="1" stopColor="#173f78" /></radialGradient>
          <radialGradient id="w94s"><stop offset="0" stopColor="#5a789c" stopOpacity=".42" /><stop offset="1" stopColor="#5a789c" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx={CX + 40} cy={1000} rx={440} ry={46} fill="url(#w94s)" /><ellipse cx={CX + 200} cy={1000} rx={190} ry={24} fill="url(#w94s)" opacity={p} />
        <g transform={`translate(${CX} ${CY + bob})`}>
          {quads.filter((q) => q.z < 0).map((q) => <path key={q.i} d={q.d} fill={`hsl(38 ${50 + 20 * q.l}% ${50 + 16 * q.l}%)`} stroke={`hsl(38 ${50 + 20 * q.l}% ${50 + 16 * q.l}%)`} strokeWidth={1.6} />)}
          <circle r={R} cx={14} cy={10} fill="#173f78" /><circle r={R} fill="url(#w94i)" />
          {[0.86, 0.68, 0.5, 0.32].map((k, i) => <circle key={k} r={R * k} fill={['#2a66ad', '#235a9c', '#1c4c88', '#153d72'][i]} stroke="#7fb4ec" strokeOpacity={0.35} strokeWidth={3} />)}<circle r={R * 0.16} fill="#0c2850" />
          <path d={skin} fill="#0f2f5e" opacity={0.45} transform="translate(9 13)" /><path d={skin} fill="url(#w94g)" />
          <clipPath id="w94c"><path d={skin} /></clipPath><g clipPath="url(#w94c)"><circle r={R - 14} fill="none" stroke="#b9791a" strokeWidth={7} />{Array.from({length: 64}, (_, i) => <path key={i} transform={`rotate(${i * 5.625})`} d={`M0 ${-R + 3}v17`} stroke="#b9791a" strokeWidth={5} />)}<circle r={R * 0.74} fill="none" stroke="#b9791a" strokeWidth={6} /><path d="M0 -140L36 -48L134 -42L58 20L83 114L0 60L-83 114L-58 20L-134 -42L-36 -48Z" fill="#edb63c" stroke="#b9791a" strokeWidth={8} strokeLinejoin="round" /><path d={`M${-R * 0.82} ${-R * 0.34}A${R * 0.89} ${R * 0.89} 0 0 1 ${-R * 0.2} ${-R * 0.87}`} stroke="#fffdf0" strokeWidth={15} strokeLinecap="round" fill="none" /></g>
          <path d={skin} fill="none" stroke="#fff3c0" strokeWidth={5} strokeLinejoin="round" />
          {quads.filter((q) => q.z >= 0).map((q) => <path key={q.i} d={q.d} fill={`hsl(${42 + 4 * q.l} 88% ${46 + 30 * q.l}%)`} stroke={`hsl(${42 + 4 * q.l} 88% ${46 + 30 * q.l}%)`} strokeWidth={1.6} />)}
          <path d={'M' + hx.map((v) => `${v.x.toFixed(1)} ${(v.y - bw * (1 - 0.4 * v.u)).toFixed(1)}`).join('L')} fill="none" stroke="#fff6d2" strokeWidth={3} opacity={0.7} />
        </g>
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <circle key={i} cx={CX + ex + 80 + (i * 37) % 160} cy={CY + ey + 60 + u * u * 620} r={5 * (1 - u) + 1} fill="#e8b544" opacity={Math.min(1, u * 6) * (1 - u)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
