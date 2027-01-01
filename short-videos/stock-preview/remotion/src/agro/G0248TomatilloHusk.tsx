import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0248TomatilloHusk: React.FC = () => {
  const t = useT();
  const T = ({x, y, s, a, ph}: {x: number; y: number; s: number; a: number; ph: number}) => { const k = hold(t + ph, 0.05, 0.36, 0.58, 0.9); const pet = (i: number, back: boolean) => { const c = [(i - 2) * 1, 0][0], th = c * (16 + k * 32), L = 300 - k * 24, w = 74 + k * 14, col = [['#e9d9a4', '#c9b476'], ['#d8c284', '#b39a58'], ['#f4e8bf', '#d4c08a'], ['#cdb573', '#a88d4c'], ['#e3d095', '#bda565']][i]; return <g key={`${i}${back}`} transform={`rotate(${th})`}><path d={`M0 0L${-w} ${L * 0.46}L0 ${L}Z`} fill={back ? '#a58a4e' : col[0]} /><path d={`M0 0L${w} ${L * 0.46}L0 ${L}Z`} fill={back ? '#8c733c' : col[1]} /><path d={`M${-w} ${L * 0.46}L0 ${L * 0.3}L${w} ${L * 0.46}`} stroke="#fff6d8" strokeOpacity={back ? 0.15 : 0.4} strokeWidth={2.5} fill="none" /><path d={`M${-w} ${L * 0.46}L${-w * 0.1} ${L * 0.66}L0 ${L}Z`} fill="#fff" opacity={back ? 0.05 : 0.18} /></g>; };
    return <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, ph) * 3}) scale(${s})`}><ellipse cx={24} cy={330} rx={150 + k * 60} ry={22} fill="#021f22" opacity={0.4} />
      {[0, 4].map((i) => pet(i, true))}<g transform={`translate(0 ${168 + k * 6})`}><circle r={104} fill="url(#fr)" /><path d="M-104 0A104 104 0 0 1 -30 -100L10 -30Z" fill="#d8f58a" opacity={0.55} /><path d="M10 -30L96 -40A104 104 0 0 1 60 85Z" fill="#4f8f22" opacity={0.5} /><path d="M10 -30L60 85A104 104 0 0 1 -60 85Z" fill="#7fbf3a" opacity={0.45} /><path d="M-66 -36L-36 -72L-20 -58L-50 -22Z" fill="#fbffdf" opacity={0.8} /></g>
      <g opacity={1}>{[1, 3].map((i) => <g key={i} transform={`translate(${(i - 2) * k * 52} ${-k * 4}) rotate(${(i - 2) * k * -34 * -1})`}>{pet(i, false)}</g>)}<g transform={`translate(0 ${k * 30}) scale(1 ${1 - k * 1.62})`}>{pet(2, false)}</g></g>
      <path d="M-20 4L0 -22L20 4L0 22Z" fill="#7a9a3a" /><path d="M0 -14L-12 -96L6 -92L10 -10Z" fill="#5f7f2c" /></g>; };
  return (
    <Svg bg="#0d4a50">
      <defs><Rg id="fr" c={['#c8ee6e', '#84c238', '#3f7a1a']} x={0.36} y={0.3} r={0.8} /><Rg id="v" c={['#1f7c80', '#0d4a50', '#062c32']} x={0.36} y={0.45} r={0.8} /></defs><rect width={W} height={H} fill="url(#v)" />
      {R(9).map((j) => R(15).map((i) => { const u = 0.5 + 0.5 * wave(t, 1, (i + j) / 12); return <path key={`${i}${j}`} d={`M${i * 140 - (j % 2) * 70} ${j * 121}l70 121h-140Z`} fill={(i + j) % 2 ? '#fff' : '#000'} opacity={0.015 + 0.03 * u} />; }))}
      <T x={640} y={270} s={1.32} a={0} ph={0.3} /><T x={250} y={480} s={0.85} a={6} ph={0.55} /><T x={1060} y={500} s={0.9} a={-6} ph={0.02} />
    </Svg>
  );
};
