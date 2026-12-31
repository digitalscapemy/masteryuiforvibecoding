import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pandangan terurai aksonometrik telefon: enam lapisan membuka dan bercantum; cip hasad merah menyala di papan induk. */
const CX = 1230, U = [0.80, 0.40], V = [-0.80, 0.40];
const P = (u: number, v: number, z = 0) => `${(CX + u * U[0] + v * V[0]).toFixed(1)} ${(560 + u * U[1] + v * V[1] - z).toFixed(1)}`;
const plate = (a: number, b: number, w: number, d: number, r: number, z: number) => { const c = [[a + r, b], [a + w - r, b], [a + w, b], [a + w, b + r], [a + w, b + d - r], [a + w, b + d], [a + w - r, b + d], [a + r, b + d], [a, b + d], [a, b + d - r], [a, b + r], [a, b]].map(([u, v]) => P(u, v, z)); return `M${c[0]}L${c[1]}Q${c[2]} ${c[3]}L${c[4]}Q${c[5]} ${c[6]}L${c[7]}Q${c[8]} ${c[9]}L${c[10]}Q${c[11]} ${c[0]}Z`; };
const Slab: React.FC<{z: number; th: number; top: string; side: string; r?: number; a?: number; b?: number; w?: number; d?: number; o?: number}> = ({z, th, top, side, r = 46, a = -190, b = -390, w = 380, d = 780, o = 1}) => <g opacity={o}>{Array.from({length: Math.ceil(th / 3)}, (_, i) => <path key={i} d={plate(a, b, w, d, r, z - th + i * 3)} fill={side} />)}<path d={plate(a, b, w, d, r, z)} fill={top} /></g>;
const Bx: React.FC<{a: number; b: number; w: number; d: number; h: number; z: number; c: [string, string, string]}> = ({a, b, w, d, h, z, c}) => <g><path d={`M${P(a, b + d, z)}L${P(a + w, b + d, z)}L${P(a + w, b + d, z + h)}L${P(a, b + d, z + h)}Z`} fill={c[1]} /><path d={`M${P(a + w, b, z)}L${P(a + w, b + d, z)}L${P(a + w, b + d, z + h)}L${P(a + w, b, z + h)}Z`} fill={c[2]} /><path d={`M${P(a, b, z + h)}L${P(a + w, b, z + h)}L${P(a + w, b + d, z + h)}L${P(a, b + d, z + h)}Z`} fill={c[0]} /></g>;
const DK: [string, string, string] = ['#3a4350', '#222933', '#171c24'], SV: [string, string, string] = ['#e8edf3', '#aab4c2', '#8a95a5'], RD: [string, string, string] = ['#ff4257', '#b81731', '#8c0d24'];

export const Y325PhoneExploded: React.FC = () => {
  const t = useT(), e0 = 0.5 - 0.5 * Math.cos(Math.PI * 2 * t), e = e0 * e0 * (3 - 2 * e0), gap = 12 + 88 * e, z = (i: number) => (i - 2.5) * gap + 6 * wave(t, 1, i * 0.1), hot = 0.6 + 0.4 * wave(t, 6);
  return (
    <AbsoluteFill style={{background: '#eef1f5'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.64" cy="0.5" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#cfd7e1" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#4b5b72" stopOpacity="0.45" /><stop offset="1" stopColor="#4b5b72" stopOpacity="0" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff2c46" stopOpacity="0.8" /><stop offset="0.4" stopColor="#ff2c46" stopOpacity="0.25" /><stop offset="1" stopColor="#ff2c46" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff1ff" stopOpacity="0.85" /><stop offset="0.5" stopColor="#9fc6ea" stopOpacity="0.35" /><stop offset="1" stopColor="#ffffff" stopOpacity="0.6" /></linearGradient>
          <linearGradient id="sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5b6cff" /><stop offset="0.5" stopColor="#a15be0" /><stop offset="1" stopColor="#ff8b7a" /></linearGradient><linearGradient id="bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5e6b80" /><stop offset="1" stopColor="#333d4d" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${P(-900 + i * 150, -1100, -330)}L${P(-900 + i * 150, 1300, -330)}M${P(-1100, -900 + i * 150, -330)}L${P(1300, -900 + i * 150, -330)}`} stroke="#a9b6c6" strokeWidth={2} opacity={0.35} />)}
        <ellipse cx={CX} cy={900} rx={520 + 60 * (1 - e)} ry={150} fill="url(#sh)" />
        {/* garis panduan */}
        {[[-190, -390], [190, -390], [190, 390], [-190, 390]].map(([u, v], i) => <path key={i} d={`M${P(u, v, z(0))}L${P(u, v, z(5))}`} stroke="#7c8ba0" strokeWidth={2.5} strokeDasharray="10 9" strokeDashoffset={-t * 19 * 4} opacity={0.8 * e} />)}
        {/* 0 penutup belakang */}
        <Slab z={z(0)} th={18} top="url(#bk)" side="#262e3a" />
        <path d={plate(-150, -350, 150, 150, 40, z(0) + 1)} fill="#2a323e" />
        {/* 1 bingkai + papan induk */}
        <Slab z={z(1)} th={20} top="#c6cfda" side="#8b97a7" /><path d={plate(-174, -374, 348, 748, 34, z(1) + 1)} fill="#93a0b1" />
        {/* bateri */}
        <Bx a={-150} b={-30} w={200} d={360} h={14} z={z(1)} c={['#2f3947', '#1e2530', '#151a22']} /><path d={`M${P(-120, 120, z(1) + 15)}L${P(20, 120, z(1) + 15)}M${P(-120, 150, z(1) + 15)}L${P(-30, 150, z(1) + 15)}`} stroke="#6f7f95" strokeWidth={7} />
        {/* 2 papan litar */}
        <Slab z={z(2)} th={9} top="#1f7a5c" side="#0e4a37" a={-160} b={-360} w={320} d={340} r={20} /><Slab z={z(2)} th={9} top="#1f7a5c" side="#0e4a37" a={70} b={-30} w={90} d={390} r={16} />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M${P(-140 + (i % 5) * 60, -340 + i * 22, z(2) + 1)}L${P(-60 + (i % 5) * 44, -340 + i * 22, z(2) + 1)}L${P(-30 + (i % 5) * 34, -310 + i * 20, z(2) + 1)}`} stroke="#6fd3a4" strokeWidth={3} fill="none" opacity={0.7} />)}
        <Bx a={-140} b={-330} w={90} d={70} h={12} z={z(2)} c={SV} /><Bx a={40} b={-330} w={90} d={110} h={12} z={z(2)} c={DK} /><Bx a={-140} b={-120} w={70} d={70} h={12} z={z(2)} c={DK} /><Bx a={60} b={-90} w={70} d={44} h={10} z={z(2)} c={SV} /><Bx a={90} b={60} w={50} d={90} h={10} z={z(2)} c={SV} /><Bx a={90} b={200} w={50} d={50} h={10} z={z(2)} c={DK} />
        <circle cx={+P(-5, -190, z(2)).split(' ')[0]} cy={+P(-5, -190, z(2)).split(' ')[1]} r={230} fill="url(#rg)" opacity={hot * (0.4 + 0.6 * e)} />
        {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b], i) => <path key={i} d={`M${P(-5 + a * 60, -190 + b * 60, z(2) + 2)}L${P(-5 + a * 190, -190 + b * 160, z(2) + 2)}`} stroke="#ff4257" strokeWidth={7} strokeDasharray="16 12" strokeDashoffset={-t * 28 * 12} strokeLinecap="round" />)}
        <Bx a={-60} b={-245} w={110} d={110} h={20} z={z(2)} c={RD} /><path d={`M${P(-5, -225, z(2) + 21)}L${P(35, -150, z(2) + 21)}L${P(-45, -150, z(2) + 21)}Z`} fill="#fff" /><path d={`M${P(-5, -200, z(2) + 21)}L${P(-5, -178, z(2) + 21)}`} stroke="#d11f3a" strokeWidth={6} strokeLinecap="round" />
        {/* 3 kamera + plat perisai */}
        <g opacity={0.97}><Slab z={z(3)} th={7} top="#d9e0e8" side="#a3afbf" a={-178} b={40} w={356} d={330} r={26} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M${P(-150, 80 + i * 34, z(3) + 1)}L${P(150, 80 + i * 34, z(3) + 1)}`} stroke="#b6c1cf" strokeWidth={3} />)}</g>
        {[[-110, -310], [-110, -235]].map(([a, b], i) => <g key={i}>{[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={plate(a - 30, b - 30, 60, 60, 29, z(3) + k * 4)} fill={k < 5 ? '#2a323e' : '#495466'} />)}<path d={plate(a - 17, b - 17, 34, 34, 16, z(3) + 21)} fill="#0c1220" /><path d={plate(a - 9, b - 9, 14, 14, 7, z(3) + 21.5)} fill="#6fa7ff" /></g>)}
        {/* 4 paparan */}
        <Slab z={z(4)} th={9} top="#10141d" side="#0a0d13" /><path d={plate(-176, -376, 352, 752, 36, z(4) + 1)} fill="url(#sc)" />
        {Array.from({length: 20}, (_, i) => <path key={i} d={plate(-140 + (i % 4) * 76, -290 + Math.floor(i / 4) * 108, 52, 52, 14, z(4) + 1.5)} fill="#fff" opacity={0.42 + 0.3 * wave(t, 2, (i % 4) * 0.13 + Math.floor(i / 4) * 0.1)} />)}
        <path d={plate(-140, 280, 280, 60, 26, z(4) + 1.5)} fill="#fff" opacity={0.35} />
        {/* 5 kaca */}
        <Slab z={z(5)} th={6} top="url(#gl)" side="#8fb6d8" o={0.72} /><path d={plate(-190, -390, 380, 780, 46, z(5))} fill="none" stroke="#fff" strokeWidth={4} /><path d={`M${P(-150, -340, z(5) + 1)}L${P(-60, -340, z(5) + 1)}L${P(-150, 60, z(5) + 1)}Z`} fill="#fff" opacity={0.55} />
        {/* skru kecil */}
        {[[-230, -300, 0.4], [240, 330, 0.8], [-240, 280, 0.1]].map(([u, v, p], i) => { const [x, y] = P(u, v, 40 * wave(t, 1, p) + (z(3) * 0.7)).split(' ').map(Number); return <g key={i} transform={`translate(${x} ${y})`} opacity={e}><path d="M-7 0H7L5 30L0 36L-5 30Z" fill="#8b97a7" /><ellipse rx={15} ry={8} fill="#dfe5ec" /><path d="M-8 0H8" stroke="#5e6b80" strokeWidth={3.5} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
