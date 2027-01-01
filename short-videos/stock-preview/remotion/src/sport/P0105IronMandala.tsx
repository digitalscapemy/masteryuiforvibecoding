import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** Mandala simetri 12/24: tiga gelang kayu besi berputar berlawanan, tee emas dan cincin titik; bola di pusat. */
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** Kepala kayu besi (muka menghala kanan), hosel di (0,0) ke atas. */
const IRON = 'M-9 -60L9 -60L10 -6C14 8 30 10 52 2C86 -12 118 -26 134 -22C146 -18 148 10 142 34C136 54 120 62 96 62L10 60C-10 60 -18 48 -16 30Z';
const Ir: React.FC<{s: number; g: string}> = ({s, g}) => <g transform={`scale(${s})`}><path d="M-6 -250H6L7 -50H-7Z" fill="url(#sf)" /><path d={IRON} fill={`url(#${g})`} stroke="#0a0a0d" strokeWidth={3} /><path d="M20 14C60 4 110 -14 130 -10C136 10 130 40 96 52L16 52Z" fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.5} />{A(6, (k) => <path key={k} d={`M34 ${12 + k * 7}H${116 - k * 2}`} stroke="#2c2f38" strokeWidth={2.4} />)}</g>;

export const P0105IronMandala: React.FC = () => {
  const t = useT();
  const g = 360 * t;
  return (
    <AbsoluteFill style={{background: '#0a0a0d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" r={0.75} c={['#2a2a34', '#131318', '#07070a']} /><LG id="ch" x={1} c={['#ffffff', '#aeb6c2', '#4a5160', '#e6eaf0', '#7a8292']} /><LG id="gd" x={1} c={['#fff3c4', '#e0b050', '#8a5f1c', '#f3d58e', '#a8762b']} /><LG id="sf" x={1} y={0} c={['#5a6070', '#f4f6fa', '#4a5160']} /><RG id="gl" c={['#ffdf9a66', '#ffdf9a00']} /></defs><rect width={W} height={H} fill="url(#b)" /><g transform="translate(960 540)"><circle r={560} fill="url(#gl)" />
          <g transform={`rotate(${-g / 12})`}>{A(24, (i) => <g key={i} transform={`rotate(${i * 15}) translate(0 -590) rotate(180)`}><Ir s={0.9} g="ch" /></g>)}</g><circle r={470} fill="none" stroke="#e0b050" strokeWidth={3} /><g transform={`rotate(${g / 6})`}>{A(48, (i) => <circle key={i} cx={Math.cos((i / 48) * TAU) * 470} cy={Math.sin((i / 48) * TAU) * 470} r={i % 4 ? 5 : 11} fill="url(#gd)" />)}</g>
          <g transform={`rotate(${g / 6})`}>{A(12, (i) => <g key={i} transform={`rotate(${i * 30}) translate(0 -400)`}><Ir s={1.05} g="ch" /></g>)}</g>
          <g transform={`rotate(${-g / 6})`}>{A(24, (i) => <path key={i} transform={`rotate(${i * 15}) translate(0 -300)`} d="M-15 -46Q0 -38 15 -46L6 -24L1.500 44H-1.500L-6 -24Z" fill={i % 2 ? 'url(#gd)' : '#f4f6fa'} />)}</g><circle r={246} fill="none" stroke="#e0b050" strokeWidth={4} /><circle r={236} fill="none" stroke="#f4f6fa" strokeWidth={1.5} />
          <g transform={`rotate(${g / 12})`}>{A(12, (i) => <g key={i} transform={`rotate(${i * 30}) translate(0 -214) rotate(180)`}><path d="M0 0C-34 -40 -22 -100 0 -120C22 -100 34 -40 0 0Z" fill="#15151c" stroke="url(#gd)" strokeWidth={5} transform="rotate(180)" /></g>)}</g></g>
        <circle cx={960} cy={540} r={124} fill="#0a0a0d" /><Ball x={960} y={540} r={112} a={t * TAU} c={['#ffffff', '#f3f1ea', '#b9b4a8', '#55504a']} /><circle cx={960} cy={540} r={122} fill="none" stroke="url(#gd)" strokeWidth={7} />{A(12, (i) => { const a = (i / 12) * TAU, k = pulse(t * 2, i / 12, 0.08); return <circle key={i} cx={960 + Math.cos(a) * 470} cy={540 + Math.sin(a) * 470} r={40 * k} fill="#fff6d8" opacity={k * 0.8} />; })}
      </svg>
    </AbsoluteFill>
  );
};
