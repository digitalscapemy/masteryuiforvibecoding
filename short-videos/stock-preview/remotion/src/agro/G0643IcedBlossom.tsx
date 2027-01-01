import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Kristal bersegi: kuntum merah jambu dalam kepingan ais; ais menebal, kilau menyapu, titis di hujung. */
const FL = [[1160, 420, 1.35, 10], [1480, 620, 1.05, -20], [1420, 250, 0.9, 40], [960, 640, 0.95, 65]], r = mulberry32(36);
const FC = FL.map(() => R(16, (i) => ({a: (i / 16) * TAU + (r() - 0.5) * 0.2, q: 168 + r() * 40, l: r()})));
const SN = R(150, () => ({x: r() * W, p: r(), s: 2 + r() * 4, k: 1 + Math.floor(r() * 3)}));
export const G0643IcedBlossom: React.FC = () => {
  const t = useT();
  const ic = 0.5 - 0.5 * Math.cos(TAU * t), br = 'M1960 860C1760 800 1660 720 1500 660C1380 610 1280 520 1180 470C1080 470 1000 560 940 680M1430 630C1440 500 1420 380 1425 280';
  return (
    <Sv bg="#0e2350">
      <defs><G id="b" r c={['#3f6fb8', '#1c3c7c', '#0a1a40']} u="0.68 0.42 0.85" /><G id="pt" r c={['#fff5f8', '#ffc7d8 1 .6', '#f08fb0']} u="0.5 0.85 0.9" /><G id="ic" c={['#f2fbff .9', '#a9d8f7 .5', '#dff4ff .8']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(16, (i) => <circle key={i} cx={(i * 373) % W} cy={(i * 211) % H} r={40 + (i % 5) * 34} fill={i % 2 ? '#6fa4e0' : '#b9dcff'} opacity={0.07 + 0.03 * wave(t, 1, i * 0.2)} />)}
      {SN.map((s, i) => { const u = fr(t * s.k + s.p); return <circle key={i} cx={s.x + 20 * Math.sin(u * 6 + i)} cy={-20 + 1120 * u} r={s.s} fill="#eaf6ff" opacity={0.55} />; })}
      <path d={br} stroke="#9fd0f2" strokeWidth={54 + 18 * ic} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.5} /><path d={br} stroke="#4a2c33" strokeWidth={28} strokeLinecap="round" fill="none" /><path d={br} stroke="#8a5a5c" strokeWidth={9} strokeLinecap="round" fill="none" transform="translate(-4 -7)" /><path d={br} stroke="#f2fbff" strokeWidth={8} strokeDasharray="90 46" strokeLinecap="round" fill="none" transform={`translate(-8 ${-26 - 7 * ic})`} opacity={0.85} />
      {/* tirus ais */}
      {[[1880, 850], [1790, 824], [1700, 768], [1590, 716], [1350, 590], [1280, 534], [1070, 500], [1010, 570]].map(([x, y], i) => { const L = (70 + (i % 3) * 40) * (0.6 + 0.4 * ic), u = fr(t * 2 + i * 0.23); return <g key={i}><path d={`M${x - 17} ${y + 4}L${x - 3} ${y + L}L${x} ${y + L + 10}L${x + 4} ${y + L}L${x + 17} ${y + 4}Z`} fill="url(#ic)" stroke="#ffffff" strokeWidth={2.5} /><path d={`M${x - 6} ${y + 10}L${x - 1} ${y + L * 0.8}`} stroke="#fff" strokeWidth={4} opacity={0.8} /><circle cx={x} cy={y + L + 12 + 420 * Math.max(0, u - 0.5) ** 2 * 4} r={7 * ss(0.1, 0.5, u) * (1 - ss(0.9, 1, u))} fill="#dff4ff" /></g>; })}
      {FL.map(([x, y, s, a], n) => { const k = 0.9 + 0.13 * ic; return <g key={n} transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
        {R(5, (i) => <g key={i} transform={`rotate(${i * 72})`}><path d="M0 -14C-70 -40 -84 -120 -34 -152C-16 -162 -6 -150 0 -138C6 -150 16 -162 34 -152C84 -120 70 -40 0 -14Z" fill="url(#pt)" stroke="#e07f9f" strokeWidth={2} /><path d="M0 -24V-118M-10 -30Q-34 -70 -32 -120M10 -30Q34 -70 32 -120" stroke="#e88fab" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
        <circle r={25} fill="#b9d86a" />{R(18, (i) => <g key={i} transform={`rotate(${i * 20})`}><path d={`M0 -20V${-50 - (i % 3) * 8}`} stroke="#fdf3d0" strokeWidth={3} /><circle cy={-54 - (i % 3) * 8} r={6} fill="#f5b83a" /></g>)}
        {/* facet ais */}
        {FC[n].map((f, i) => { const g = FC[n][(i + 1) % 16], p = (q: typeof f, m: number) => `${(Math.cos(q.a) * q.q * m * k).toFixed(1)} ${(Math.sin(q.a) * q.q * m * k).toFixed(1)}`, sh = 0.5 + 0.5 * Math.sin(TAU * (t * 2 - i / 16 - n * 0.2)); return <g key={i}><path d={`M${p(f, 1)}L${p(g, 1)}L${p(g, 0.62)}L${p(f, 0.62)}Z`} fill="#dff4ff" opacity={(0.1 + 0.32 * f.l + 0.28 * sh ** 3) * (0.55 + 0.45 * ic)} /><path d={`M${p(f, 0.62)}L${p(g, 0.62)}L0 0Z`} fill="#ffffff" opacity={(0.03 + 0.13 * f.l + 0.2 * sh ** 4) * (0.5 + 0.5 * ic)} /><path d={`M${p(f, 1)}L${p(g, 1)}M${p(f, 1)}L${p(f, 0.62)}L${p(g, 0.62)}`} stroke="#ffffff" strokeWidth={2.4} fill="none" opacity={0.75} /></g>; })}</g>; })}
      {R(22, (i) => { const k = Math.max(0, wave(t, 2, i * 0.27)) ** 2, x = 900 + ((i * 149) % 820), y = 130 + ((i * 97) % 680); return <path key={i} d={`M${x} ${y - 26 * k}L${x + 4 * k} ${y - 4 * k}L${x + 26 * k} ${y}L${x + 4 * k} ${y + 4 * k}L${x} ${y + 26 * k}L${x - 4 * k} ${y + 4 * k}L${x - 26 * k} ${y}L${x - 4 * k} ${y - 4 * k}Z`} fill="#fff" />; })}
    </Sv>
  );
};
