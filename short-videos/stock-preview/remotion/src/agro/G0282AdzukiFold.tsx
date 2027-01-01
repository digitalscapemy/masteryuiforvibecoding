import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const sm = (p: number[][], z = false) => {
  const n = p.length, q = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]), f = (v: number) => v.toFixed(1);
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const [a, b, c, e] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; d += `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (e[0] - b[0]) / 6)} ${f(c[1] - (e[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}`; }
  return z ? d + 'Z' : d;
};
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0282AdzukiFold: React.FC = () => {
  const t = useT(), k = hold(t + 0.3, 0.08, 0.34, 0.6, 0.88);
  const be = R(16).map((i) => { const a = (i / 16 + t) * TAU; return {x: Math.cos(a) * 470, y: Math.sin(a) * 118, z: Math.sin(a), a, i}; }).sort((p, q) => p.z - q.z);
  const Be = ({q}: {q: typeof be[0]}) => <g transform={`translate(${1260 + q.x} ${690 + q.y - 130 - Math.abs(wave(t, 2, q.i / 8)) * 26}) rotate(${q.i * 40 + t * 360}) scale(${0.8 + q.z * 0.24})`}><path d="M-38 2C-40 -26 -14 -34 6 -30C32 -28 44 -10 40 8C34 30 6 32 -14 28C-30 26 -38 16 -38 2Z" fill="url(#be)" /><path d="M-6 -27Q8 -23 20 -25" stroke="#fff3e6" strokeWidth={6} strokeLinecap="round" fill="none" /><path d="M-26 -6C-24 -16 -16 -21 -10 -22" stroke="#ffb8a8" strokeWidth={5} strokeLinecap="round" opacity={0.8} fill="none" /></g>;
  return (
    <Svg bg="#e9e5d2">
      <defs><Lg id="w" c={['#f2efdf', '#e3dec6']} /><Rg id="be" c={['#d8523f', '#9b1f26', '#530d16']} x={0.36} y={0.28} r={0.85} /><Rg id="bn" c={['#ffffff', '#fbf6ea', '#dccfb6']} x={0.4} y={0.2} r={0.9} /><Rg id="pa" c={['#a8323a', '#6b1420', '#3f0a14']} x={0.5} y={0.3} r={0.8} /><pattern id="ta" width={14} height={14} patternUnits="userSpaceOnUse"><rect width={14} height={14} fill="#b9bd85" /><path d="M0 4H14M0 11H14" stroke="#a3a870" strokeWidth={3} /></pattern></defs>
      <rect width={W} height={H} fill="url(#w)" /><circle cx={1260} cy={430} r={330} fill="#c83c34" opacity={0.92} />
      <path d="M0 800H1920V1080H0Z" fill="url(#ta)" /><path d="M0 800H1920V812H0Z" fill="#8b905a" /><path d="M560 800L380 1080H440L606 800Z" fill="#4c5a3a" />
      <ellipse cx={1270} cy={930} rx={470} ry={70} fill="#4c5a3a" opacity={0.35} /><path d="M800 860C830 960 1690 960 1720 860Z" fill="#3a3f42" /><ellipse cx={1260} cy={858} rx={460} ry={74} fill="#555c60" /><ellipse cx={1260} cy={854} rx={420} ry={60} fill="#464c50" />
      {be.filter((q) => q.z < 0).map((q) => <Be key={q.i} q={q} />)}
      <ellipse cx={1260} cy={862} rx={330} ry={42} fill="#22262a" opacity={0.5} />
      <g transform="translate(1260 860)"><g transform={`translate(${-k * 84} 0) rotate(${-k * 15} -200 0)`}><path d="M0 0H-230C-310 -20 -310 -150 -230 -220C-160 -280 -60 -296 0 -296Z" fill="url(#bn)" />{R(5).map((i) => <path key={i} d={`M-4 -${292 - i * 5}C${-50 - i * 30} ${-280 + i * 20} ${-90 - i * 30} ${-240 + i * 26} ${-110 - i * 32} ${-190 + i * 30}`} stroke="#cdbf9f" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} />)}{k > 0.01 ? <><ellipse cy={-148} rx={k * 62} ry={146} fill="#fffaf0" /><ellipse cx={2} cy={-136} rx={k * 46} ry={104} fill="url(#pa)" />{R(9).map((i) => <ellipse key={i} cx={Math.cos(i * 2.4) * 30 * k} cy={-136 + Math.sin(i * 2.4) * 72} rx={13 * k} ry={11} fill="#c4414a" opacity={0.7} />)}</> : null}</g>
        <g transform={`scale(-1 1) translate(${-k * 84} 0) rotate(${-k * 15} -200 0)`}><path d="M0 0H-230C-310 -20 -310 -150 -230 -220C-160 -280 -60 -296 0 -296Z" fill="url(#bn)" />{R(5).map((i) => <path key={i} d={`M-4 -${292 - i * 5}C${-50 - i * 30} ${-280 + i * 20} ${-90 - i * 30} ${-240 + i * 26} ${-110 - i * 32} ${-190 + i * 30}`} stroke="#cdbf9f" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} />)}{k > 0.01 ? <><ellipse cy={-148} rx={k * 62} ry={146} fill="#fffaf0" /><ellipse cx={2} cy={-136} rx={k * 46} ry={104} fill="url(#pa)" />{R(9).map((i) => <ellipse key={i} cx={Math.cos(i * 2.1) * 30 * k} cy={-136 + Math.sin(i * 2.1) * 72} rx={13 * k} ry={11} fill="#c4414a" opacity={0.7} />)}</> : null}</g></g>
      {R(4).map((i) => { const q = fr(t * 2 + i / 4); return <path key={i} d={sm(R(7).map((j) => [1200 + i * 42 + Math.sin(j * 0.9 + q * 5 + i) * 26, 560 - q * 200 - j * 32]))} stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" opacity={Math.sin(q * Math.PI) * 0.5 * (0.25 + k * 0.75)} />; })}
      {be.filter((q) => q.z >= 0).map((q) => <Be key={q.i} q={q} />)}
    </Svg>
  );
};
