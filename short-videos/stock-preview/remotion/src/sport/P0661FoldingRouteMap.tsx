import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, hold, lerp, mix, pl, seq, Sv} from './P0601StartCorral';

const NP = 6, PW = 232, PH = 620, r = mulberry32(361);
const BLK = seq(70, () => ({u: r() * (NP - 0.25), v: 0.05 + r() * 0.86, w: 0.1 + r() * 0.2, h: 0.03 + r() * 0.07, c: ['#f6e6c0', '#ecd6a4', '#cfe3b6'][Math.floor(r() * 3)]}));
const RT = [[0.35, 0.82], [0.9, 0.66], [1.3, 0.74], [1.75, 0.5], [2.25, 0.34], [2.8, 0.42], [3.1, 0.64], [3.7, 0.74], [4.2, 0.56], [4.7, 0.6], [5.2, 0.34], [5.62, 0.2]];
/** Peta kertas lipat akordion membuka dan menutup; laluan terlukis. */
export const P0661FoldingRouteMap: React.FC = () => {
  const t = fr(useT() + 0.42), o = 0.16 + 0.84 * hold(t, 0.02, 0.24, 0.78, 0.98), d = clamp((t - 0.24) / 0.34) * (t < 0.78 ? 1 : 1 - ease((t - 0.78) / 0.08));
  const th = lerp(1.38, 0.16, ease(o)), dx = PW * Math.cos(th), dy = PW * Math.sin(th) * 0.3, X0 = 960 - (dx * NP) / 2, Y0 = 250;
  const P = (u: number, v: number) => { const i = Math.min(NP - 1, Math.floor(u)), f = u - i, up = i % 2 ? 1 - f : f; return [X0 + u * dx, Y0 + up * dy + v * PH]; };
  const n = RT.length - 1, at = (q: number) => { const k = Math.min(n - 0.001, q * n), i = Math.floor(k); return P(lerp(RT[i][0], RT[i + 1][0], k - i), lerp(RT[i][1], RT[i + 1][1], k - i)); };
  const pts = seq(120, (i) => at((i / 119) * d)), tip = at(d);
  const Pin = ({x, y, c, s}: {x: number; y: number; c: string; s: number}) => <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={14} cy={3} rx={24} ry={8} fill="#3a2416" opacity={0.3} /><path d="M0 0C-12 -30 -38 -46 -38 -76A38 38 0 0 1 38 -76C38 -46 12 -30 0 0Z" fill={c} /><path d="M0 0C12 -30 38 -46 38 -76A38 38 0 0 0 8 -113C24 -84 20 -40 0 0Z" fill="#000" opacity={0.14} /><circle cy={-76} r={15} fill="#fff" /></g>;
  return (
    <Sv>
      <defs><G id="w" s={[[0, '#a8744a'], [1, '#7a4c2c']]} /><G id="v" r a={[0.5, 0.45, 0.75]} s={[[0.3, '#2a150a', 0], [1, '#2a150a', 0.55]]} /></defs>
      <rect width={W} height={H} fill="url(#w)" />{seq(6, (i) => <g key={i}><rect y={i * 180} width={W} height={178} fill={i % 2 ? '#8f5e39' : '#9c6840'} opacity={0.6} />{seq(7, (k) => <path key={k} d={`M0 ${i * 180 + 18 + k * 23}C500 ${i * 180 + 6 + k * 26} 1200 ${i * 180 + 36 + k * 20} 1920 ${i * 180 + 16 + k * 23}`} stroke="#5f3a20" strokeWidth={1.8} fill="none" opacity={0.35} />)}<rect y={i * 180 + 178} width={W} height={4} fill="#4c2d18" opacity={0.6} /></g>)}
      <path d={pl([...seq(NP + 1, (i) => { const q = P(i === NP ? NP - 1e-6 : i, 0); return [q[0] + 18, q[1] + 26]; }), ...seq(NP + 1, (i) => { const q = P(NP - i === NP ? NP - 1e-6 : NP - i, 1); return [q[0] + 18, q[1] + 30]; })])} fill="#2a150a" opacity={0.4} />
      {seq(NP, (i) => { const e = i + 1 - 1e-6, q = [P(i, 0), P(e, 0), P(e, 1), P(i, 1)], dk = i % 2 ? 0.05 : 0.06 + 0.26 * (th / 1.4); return (
        <g key={i}>
          <path d={pl(q)} fill={mix('#fbf1d8', '#a98b5e', dk)} />
          {/* sungai, taman, jalan */}
          <path d={pl([P(i, 0.28 + 0.09 * Math.sin(i * 1.3)), P(e, 0.28 + 0.09 * Math.sin((i + 1) * 1.3)), P(e, 0.37 + 0.09 * Math.sin((i + 1) * 1.3)), P(i, 0.37 + 0.09 * Math.sin(i * 1.3))])} fill={mix('#8fcbe0', '#3d7389', dk)} />
          {BLK.filter((b) => Math.floor(b.u) === i && b.u + b.w < i + 0.98).map((b, k) => <path key={k} d={pl([P(b.u, b.v), P(b.u + b.w, b.v), P(b.u + b.w, b.v + b.h), P(b.u, b.v + b.h)])} fill={mix(b.c, '#8b6c40', dk)} stroke="#d9bd85" strokeWidth={1.5} />)}
          {[0.14, 0.5, 0.83].map((v) => <path key={v} d={pl([P(i, v), P(e, v)], false)} stroke="#fff" strokeWidth={9} />)}{[0.34, 0.76].map((u) => <path key={u} d={pl([P(i + u, 0), P(i + u, 1)], false)} stroke="#fff" strokeWidth={7} />)}
          <path d={pl([P(i, 0), P(i + 0.05, 0), P(i + 0.05, 1), P(i, 1)])} fill={i % 2 ? '#fff' : '#6b4c22'} opacity={i % 2 ? 0.35 : 0.18} />
        </g>); })}
      <path d={pl(seq(120, (i) => at(i / 119)), false)} stroke="#b9936a" strokeWidth={6} fill="none" strokeDasharray="4 14" strokeLinecap="round" />
      {d > 0.002 && <><path d={pl(pts, false)} stroke="#8f1d1d" strokeWidth={17} fill="none" opacity={0.25} transform="translate(2 5)" strokeLinejoin="round" strokeLinecap="round" /><path d={pl(pts, false)} stroke="#e23b32" strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" /></>}
      <Pin x={at(0)[0]} y={at(0)[1]} c="#2f8f5b" s={1} /><Pin x={at(1)[0]} y={at(1)[1]} c="#2f6fb3" s={0.25 + 0.85 * ease((d - 0.9) / 0.1)} />
      <circle cx={tip[0]} cy={tip[1]} r={17 + 4 * wave(t, 8)} fill="#fff" stroke="#e23b32" strokeWidth={8} opacity={d > 0.01 && d < 0.995 ? 1 : 0} />
      {/* pensel + kompas di meja */}
      <g transform="translate(330 960) rotate(-8)"><rect x={-150} y={2} width={320} height={26} fill="#2a150a" opacity={0.3} /><rect x={-160} y={-14} width={270} height={26} fill="#f0b63a" /><rect x={-160} y={-14} width={270} height={9} fill="#ffd879" /><path d="M110 -14L160 -1L110 12Z" fill="#f3dcb4" /><path d="M146 -5L160 -1L146 3Z" fill="#333" /><rect x={-190} y={-14} width={30} height={26} rx={6} fill="#e2786e" /></g>
      <rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
