import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Fasad kristal: baji ais bersegi berkilau, garis cair turun naik, kapas kutub berayun, gelembung naik. */
const r = mulberry32(88), WD = [[330, 150, 470], [900, 210, 600], [1500, 170, 520]].map(([x, w, d]) => ({x, w, d, f: R(11, (j) => R(3, () => r()))}));
export const G0688PermafrostWedge: React.FC = () => {
  const t = useT();
  const th = 560 + 46 * (0.5 - 0.5 * Math.cos(TAU * t)), gy = (x: number) => 430 + 22 * Math.cos(((x - 330) / 585) * TAU) + 5 * Math.sin(x / 30);
  return (
    <Sv bg="#cfe3ee">
      <defs><G id="sk" c={['#8fb9d6', '#d9eaf1 1 .7', '#fbeedd']} /><G id="fz" c={['#5f6f86', '#44526a', '#2c364a']} /><G id="ac" c={['#7a5a3c', '#5a3f2a']} /></defs>
      <rect width={W} height={H} fill="url(#sk)" /><circle cx={1480} cy={250} r={64} fill="#fff8e6" /><circle cx={1480} cy={250} r={120} fill="#fff8e6" opacity={0.35} />
      <path d="M0 400L220 300L380 360L620 270L840 370L1100 290L1330 372L1560 300L1760 360L1920 310V470H0Z" fill="#b3cbdb" />
      {/* tanah beku */}
      <path d={wl(-10, W + 10, 80, gy) + 'V1090H-10Z'} fill="url(#fz)" />{R(7, (i) => <path key={i} d={wl(-10, W + 10, 60, (x) => 620 + i * 68 + 9 * Math.sin(x / 120 + i * 2))} stroke="#8fa6c0" strokeWidth={4} strokeDasharray={`${30 + i * 9} ${26 + (i % 3) * 20}`} strokeLinecap="round" opacity={0.35} fill="none" />)}
      {R(60, (i) => <path key={i} d={pa(R(5, (k) => [((i * 197) % W) + Math.cos(k * 1.257 + i) * (9 + (i % 4) * 7), 640 + ((i * 89) % 430) + Math.sin(k * 1.257 + i) * (7 + (i % 4) * 5)]))} fill={i % 2 ? '#73839c' : '#36425a'} opacity={0.7} />)}
      {/* baji ais bersegi */}
      {WD.map((w, n) => { const at = (u: number, v: number) => [w.x + u * w.w * (1 - v) ** 0.8 + 10 * Math.sin(v * 9 + n), 556 + v * w.d]; return <g key={n}>{w.f.map((row, j) => { const a = j / 11, b = (j + 1) / 11, pts = (v: number) => [-0.5, -0.16, 0.18, 0.5].map((u) => at(u + (u > -0.5 && u < 0.5 ? 0.1 * Math.sin(v * 23 + n) : 0), v)), A = pts(a), B = pts(b); return row.map((q, k) => { const sh = Math.max(0, Math.sin(TAU * (t * 2 - j * 0.07 - k * 0.11 - n * 0.3))) ** 4; return <g key={`${j}${k}`}><path d={pa([A[k], A[k + 1], B[k]])} fill={`hsl(${198 + q * 14} ${60 - q * 14}% ${66 + q * 16 + sh * 18}%)`} /><path d={pa([A[k + 1], B[k + 1], B[k]])} fill={`hsl(${204 + q * 10} 56% ${54 + q * 18 + sh * 26}%)`} /></g>; }); })}<path d={pa([...R(12, (j) => at(-0.5, j / 11)), ...R(12, (j) => at(0.5, 1 - j / 11))])} fill="none" stroke="#eefaff" strokeWidth={5} strokeLinejoin="round" />{R(6, (j) => <circle key={j} cx={w.x + 24 * Math.sin(j * 2.1)} cy={620 + j * 60} r={6 + (j % 3) * 3} fill="none" stroke="#fff" strokeWidth={3} opacity={0.7} />)}</g>; })}
      {/* lapisan aktif */}
      <path d={wl(-10, W + 10, 80, gy) + wl(W + 10, -10, 80, (x) => th + 10 * Math.sin(x / 90) + 6 * Math.sin(x / 31)).replace('M', 'L') + 'Z'} fill="url(#ac)" /><path d={wl(-10, W + 10, 80, (x) => th + 10 * Math.sin(x / 90) + 6 * Math.sin(x / 31))} stroke="#8fe0f5" strokeWidth={9} fill="none" /><path d={wl(-10, W + 10, 80, (x) => th + 10 * Math.sin(x / 90) + 6 * Math.sin(x / 31) + 3)} stroke="#fff" strokeWidth={4} fill="none" strokeDasharray="40 60" strokeDashoffset={-t * 100 * 2} strokeLinecap="round" />
      {R(56, (i) => <ellipse key={i} cx={(i * 173) % W} cy={480 + ((i * 53) % 60)} rx={8 + (i % 4) * 4} ry={5 + (i % 3) * 3} fill={i % 2 ? '#94704e' : '#3f2b1b'} opacity={0.7} />)}
      {R(30, (i) => { const u = fr(t * 3 + i * 0.381), x = (i * 67 + 20) % W; return <path key={i} d={`M${x} ${th + 14 + 70 * u * u}q-7 12 0 17q7 -5 0 -17z`} fill="#bff0fb" opacity={1 - u} />; })}
      {R(20, (i) => { const u = fr(t * 2 + i * 0.381), x = [330, 900, 1500][i % 3] + ((i * 37) % 90) - 45; return <circle key={i} cx={x + 9 * Math.sin(u * 9)} cy={600 - 190 * u} r={(5 + (i % 3) * 3) * hp(u)} fill="none" stroke="#fff6d9" strokeWidth={3.5} opacity={0.9} />; })}
      {/* rumput + kapas */}
      {R(110, (i) => { const x = i * 17.6, s = 7 * wave(t, 2, -x / 800), h = 22 + (i % 4) * 9; return <path key={i} d={`M${x} ${gy(x) + 4}q${s * 0.3} ${-h * 0.6} ${s} ${-h}`} stroke={i % 3 ? '#8a8a3c' : '#c07a34'} strokeWidth={6} strokeLinecap="round" fill="none" />; })}
      {R(24, (i) => { const x = 40 + i * 80 + ((i * 31) % 40), h = 66 + (i % 4) * 20, s = 14 * wave(t, 2, -x / 800); return <g key={i}><path d={`M${x} ${gy(x)}Q${x} ${gy(x) - h * 0.6} ${x + s} ${gy(x) - h}`} stroke="#6f7a3c" strokeWidth={4} fill="none" />{R(5, (k) => <circle key={k} cx={x + s + Math.cos(k * 1.257) * 9} cy={gy(x) - h - 6 + Math.sin(k * 1.257) * 9} r={11} fill="#ffffff" opacity={0.92} />)}</g>; })}
    </Sv>
  );
};
