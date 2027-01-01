import React, {useMemo} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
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
const Rg: React.FC<{id: string; c: (string | [string, number])[]; x?: number; y?: number; r?: number; o?: number[]}> = ({id, c, x = 0.5, y = 0.5, r = 0.5, o}) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</radialGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0267TeosinteMaize: React.FC = () => {
  const t = useT();
  const dust = useMemo(() => { const r = mulberry32(8); return R(60).map((i) => <path key={i} d={`M${r() * W} ${r() * H}q${r() * 300 - 150} ${r() * 60 - 30} ${r() * 420 - 210} ${r() * 80 - 40}`} stroke="#fff" strokeOpacity={0.018 + r() * 0.025} strokeWidth={30 + r() * 80} strokeLinecap="round" fill="none" />); }, []);
  const ch = (d: string, c: string, w: number, k = 1) => <><path d={d} stroke={c} strokeWidth={w} strokeOpacity={0.9 * k} strokeDasharray="17 1.5 9 2.5 23 1" strokeLinecap="round" fill="none" /><path d={d} stroke={c} strokeWidth={w * 2.1} strokeOpacity={0.14 * k} strokeLinecap="round" fill="none" /></>;
  const Ear = ({g}: {g: number}) => { const L = lerp(90, 250, g), w = lerp(12, 54, g), rows = Math.round(lerp(6, 17, g)), cols = Math.round(lerp(1.5, 6, g)); let k = ''; for (let j = 0; j < rows; j++) { const v = (j + 0.5) / rows, ww = w * Math.sin(Math.PI * (0.18 + v * 0.72)) ** 0.5; for (let i = 0; i < cols; i++) { const x = (i + 0.5 - cols / 2) / cols * 2 * ww, y = -v * L, a = ww / cols * 0.8, b = L / rows * 0.4; k += `M${x - a} ${y}a${a} ${b} 0 1 0 ${a * 2} 0a${a} ${b} 0 1 0 ${-a * 2} 0`; } } return <g>{ch(k, g > 0.5 ? '#ffe38a' : '#f3d9a6', 3.4)}{ch(`M0 ${L * 0.16}C${-w * 2.6} ${-L * 0.1} ${-w * 2} ${-L * 0.6} ${-w * 1.2} ${-L * 0.86}C${-w * 1.3} ${-L * 0.4} ${-w * 0.9} ${-L * 0.1} 0 ${L * 0.16}C${w * 2.6} ${-L * 0.1} ${w * 2} ${-L * 0.6} ${w * 1.2} ${-L * 0.86}C${w * 1.3} ${-L * 0.4} ${w * 0.9} ${-L * 0.1} 0 ${L * 0.16}V${L * 0.3}`, '#9fe0a4', 4.5)}{R(5).map((i) => <g key={i}>{ch(`M0 ${-L}q${(i - 2) * 7} ${-22} ${(i - 2) * 15} ${-42 - wave(t, 2, i * 0.1) * 5}`, '#f5b0a0', 2.6)}</g>)}</g>; };
  return (
    <Svg bg="#1f4a3e">
      <defs><Rg id="b" c={['#2d6252', '#1f4a3e', '#12322a']} r={0.75} /></defs><rect width={W} height={H} fill="url(#b)" />{dust}
      <rect x={14} y={14} width={1892} height={1052} fill="none" stroke="#8a5a34" strokeWidth={28} /><rect x={30} y={30} width={1860} height={1020} fill="none" stroke="#5f3a20" strokeWidth={5} />
      {ch(sm(R(60).map((i) => { const a = i / 60 * TAU; return [960 + Math.cos(a) * 700, 560 + Math.sin(a) * 330]; }), true), '#ffffff', 3, 0.5)}
      {R(8).map((i) => { const u = fr(i / 8 + t / 8 * 2), a = Math.PI * 0.5 + 0.3 + u * (TAU - 0.0), g = u, x = 960 + Math.cos(a) * 700, y = 560 + Math.sin(a) * 330, o = Math.min(1, u * 14, (1 - u) * 14); return <g key={i} transform={`translate(${x} ${y + 70 + g * 30}) scale(${0.95 * (0.3 + 0.7 * o)}) rotate(${wave(t, 1, i / 2) * 4})`} opacity={o}><Ear g={g} /></g>; })}
      <g transform="translate(700 840)">{R(9).map((i) => { const a = (i - 4) * 9 + wave(t, 1, i * 0.1) * 3; return <g key={i} transform={`rotate(${a})`}>{ch(`M0 0C6 -120 0 -240 ${(i - 4) * 6} -400`, '#9fe0a4', 4)}{ch(`M${(i - 4) * 2} -180q${i % 2 ? 60 : -60} -50 ${i % 2 ? 110 : -110} 20`, '#9fe0a4', 3.5)}{ch(`M${(i - 4) * 6} -400l-14 -46M${(i - 4) * 6} -400l2 -56M${(i - 4) * 6} -400l18 -44`, '#f3d9a6', 3)}</g>; })}</g>
      <g transform="translate(1230 840)">{ch('M0 0C-6 -160 6 -330 0 -520', '#9fe0a4', 9)}{R(6).map((i) => { const s = i % 2 ? 1 : -1, y = -70 - i * 66, q = wave(t, 1, i * 0.13) * 12; return <g key={i}>{ch(`M0 ${y}C${s * 50} ${y - 90} ${s * 130} ${y - 100 + q} ${s * 190} ${y - 10 + q}C${s * 120} ${y - 50 + q} ${s * 50} ${y - 30} 0 ${y + 16}`, '#9fe0a4', 4)}</g>; })}{ch('M0 -520l-40 -70M0 -520l-18 -84M0 -520l6 -90M0 -520l30 -80', '#f3d9a6', 4)}<g transform="translate(18 -210) rotate(24) scale(.6)"><Ear g={1} /></g></g>
      {ch(`M880 640C940 600 1000 600 1052 636m0 0l-30 -4m30 4l-6 -30`, '#fff', 6, 0.5 + 0.5 * hold(t * 2, 0.1, 0.4, 0.6, 0.9))}{ch('M560 846C760 838 1140 852 1400 842', '#fff', 5, 0.7)}
    </Svg>
  );
};
