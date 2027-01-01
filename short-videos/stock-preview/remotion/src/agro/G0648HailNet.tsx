import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Garis fizik: setiap bebola jatuh, jaring melendut dan menolak balik; pokok pear selamat di bawah. */
const r = mulberry32(58), BL = R(15, (i) => ({x: 90 + i * 124 + (r() - 0.5) * 50, p: r(), k: 2 + (i % 2), s: 17 + r() * 15, h: 240 + r() * 120})), POST = [0, 480, 960, 1440, 1920];
/** fasa: 0-0.34 jatuh, 0.34-0.5 sentuh, selebihnya lantun + pudar */
const hit = (u: number) => u < 0.34 ? 0 : u < 0.5 ? hp((u - 0.34) / 0.16) : u < 0.8 ? -0.34 * Math.exp(-(u - 0.5) * 9) * Math.sin((u - 0.5) * 50) : 0;
const Y0 = (x: number) => 500 + 20 * Math.sin((Math.PI * (x % 480)) / 480) ** 2;
export const G0648HailNet: React.FC = () => {
  const t = useT();
  const U = BL.map((b) => fr(t * b.k + b.p));
  const sag = (x: number) => BL.reduce((s, b, i) => s + 62 * hit(U[i]) * Math.exp(-(((x - b.x) / 62) ** 2)), 0) * Math.min(1, Math.abs(Math.sin((Math.PI * x) / 480)) * 2);
  const ny = (x: number, o = 0) => Y0(x) + sag(x) + o;
  const S = {stroke: '#14181c', fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const XS = R(81, (i) => i * 24), NY = XS.map((x) => ny(x));
  return (
    <Sv bg="#f7f8f5">
      <defs><G id="b" c={['#dfe4e6', '#f7f8f5 1 .45', '#ffffff']} /><G id="ic" r c={['#ffffff', '#e9eff2', '#a9b6bd']} u="0.35 0.3 0.8" /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(13, (i) => <path key={i} d={`M${-100 + i * 180} 60q40 -46 90 -14q40 -40 90 0`} {...S} strokeWidth={5} opacity={0.35} transform={`translate(${24 * wave(t, 1, i * 0.1)} ${(i % 3) * 26})`} />)}
      {/* pokok pear */}
      {R(8, (i) => { const x = 120 + i * 240, sw = 2 * wave(t, 1, i * 0.2); return <g key={i} transform={`translate(${x} 950) rotate(${sw * 0.4})`}><path d="M-9 0C-5 -80 -8 -130 -4 -210M9 0C6 -80 6 -130 4 -210M-4 -120C-40 -140 -66 -150 -90 -190M4 -150C36 -170 60 -180 84 -226M-2 -200C-20 -240 -30 -260 -36 -300M3 -200C14 -240 20 -270 22 -310" {...S} strokeWidth={6} />{R(20, (k) => { const a = k * 2.4, q = 24 + Math.sqrt(k) * 27, lx = Math.cos(a) * q * 0.94, ly = -226 + Math.sin(a) * q * 0.72; return <g key={k} transform={`translate(${lx} ${ly}) rotate(${k * 47 + 5 * wave(t, 2, k * 0.1)})`}><path d="M0 0Q16 -20 44 0Q16 20 0 0M6 0H36" {...S} strokeWidth={4} fill={k % 3 ? '#ffffff' : '#8fd05a'} /></g>; })}{[[-62, -150], [56, -168], [-14, -214], [26, -256], [-44, -250]].map(([a, b], k) => <g key={k} transform={`translate(${a} ${b}) rotate(${5 * wave(t, 2, k * 0.2 + i * 0.1)})`}><path d="M0 -6V6" {...S} strokeWidth={4} /><path d="M-7 6C-10 20 -22 26 -20 42C-18 58 18 58 20 42C22 26 10 20 7 6Z" {...S} strokeWidth={5} fill="#8fd05a" /></g>)}</g>; })}
      <path d="M0 952H1920" {...S} strokeWidth={8} />{R(40, (i) => <path key={i} d={`M${i * 49 + 10} ${972 + (i % 4) * 16}h${14 + (i % 3) * 12}`} {...S} strokeWidth={4} opacity={0.5} />)}
      {POST.map((x, i) => <g key={i}><path d={`M${x} 952V480`} {...S} strokeWidth={17} /><path d={`M${x} 952V480`} {...S} stroke="#fff" strokeWidth={7} /><path d={`M${x - 20} 480H${x + 20}`} {...S} strokeWidth={10} /></g>)}
      {/* jaring: 4 lapis benang condong + benang menegak */}
      {[0, 11, 22, 33].map((o, k) => <path key={k} d={'M' + XS.map((x, i) => `${x} ${(NY[i] * (1 - k * 0.0) + o - (NY[i] - Y0(x)) * k * 0.14).toFixed(1)}`).join('L')} {...S} strokeWidth={k ? 3 : 7} />)}
      {XS.map((x, i) => <path key={i} d={`M${x} ${NY[i].toFixed(1)}l12 33M${x + 12} ${NY[i].toFixed(1)}l-12 33`} {...S} strokeWidth={2.6} />)}
      {/* ais batu */}
      {BL.map((b, i) => { const u = U[i], con = ny(b.x) - b.s, y = u < 0.34 ? mix(-60, Y0(b.x) - b.s, (u / 0.34) ** 1.7) : u < 0.5 ? con : con - b.h * 4 * ((u - 0.5) / 0.9) * (1 - (u - 0.5) / 0.9) * 1.3, x = b.x + (u > 0.5 ? (u - 0.5) * 110 * (i % 2 ? 1 : -1) : 0), o = 1 - ss(0.82, 1, u), sq = u > 0.34 && u < 0.5 ? 1 - 0.16 * hp((u - 0.34) / 0.16) : 1; return <g key={i} opacity={o}>{u < 0.34 && [-10, 0, 10].map((d) => <path key={d} d={`M${b.x + d} ${y - b.s - 12}v${-50 * (u / 0.34)}`} {...S} strokeWidth={3.5} opacity={0.5} />)}<g transform={`translate(${x} ${y}) scale(${2 - sq} ${sq}) rotate(${u * 200})`}><path d={pa(R(8, (k) => [Math.cos(k * 0.785 + i) * b.s * (0.9 + 0.2 * ((k * 7 + i) % 3) / 2), Math.sin(k * 0.785 + i) * b.s * (0.9 + 0.2 * ((k * 5 + i) % 3) / 2)]))} fill="url(#ic)" {...{stroke: '#14181c', strokeWidth: 5, strokeLinejoin: 'round'}} /><path d={`M${-b.s * 0.4} ${-b.s * 0.3}l${b.s * 0.4} ${b.s * 0.2}l${b.s * 0.3} ${-b.s * 0.3}`} {...S} strokeWidth={3} /></g>{u > 0.34 && u < 0.56 && [-1, 1].map((d) => <path key={d} d={`M${b.x + d * (b.s + 12)} ${con + b.s - 12}l${d * 30 * ((u - 0.34) / 0.2)} ${-22}`} stroke="#5fae2e" strokeWidth={6} strokeLinecap="round" opacity={1 - (u - 0.34) / 0.22} />)}</g>; })}
    </Sv>
  );
};
