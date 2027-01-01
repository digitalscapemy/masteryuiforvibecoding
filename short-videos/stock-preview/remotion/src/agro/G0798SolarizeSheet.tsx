import React, {useLayoutEffect, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; d(c); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H, display: 'block'}} />; };
/** Terma minimal: batas perspektif dilitupi plastik berkilat beralun; garisan haba naik; matahari berdenyut. */
export const G0798SolarizeSheet: React.FC = () => {
  const t = useT();
  const HY = 520, pj = (x: number, z: number, h = 0) => [960 + x / z, HY + (360 - h) / z];
  return (
    <div style={{position: 'absolute', inset: 0}}><Sv bg="#ffb35a">
      <defs><G id="b" c={['#ff7a2c', '#ffae4a 1 .55', '#ffe3a0']} /><G id="g" c={['#c9501c', '#8a2f14']} /><G id="s" r c={['#fffbe0', '#fff0a8 1 .6', '#ffd84a']} /></defs>
      <rect width={W} height={HY + 10} fill="url(#b)" />{[3, 2, 1].map((i) => <circle key={i} cx={960} cy={330} r={150 + i * 90 + 15 * wave(t, 2, i * 0.15)} fill="#fff0a8" opacity={0.17} />)}<circle cx={960} cy={330} r={150} fill="url(#s)" />
      <path d={wl(-10, W + 10, 80, (x) => 486 - 46 * Math.abs(Math.sin(x / 340 + 0.6)) - 9 * Math.sin(x / 70)) + 'V560H-10Z'} fill="#d9642c" /><path d={wl(-10, W + 10, 80, (x) => 510 - 24 * Math.abs(Math.sin(x / 200))) + 'V560H-10Z'} fill="#b84a20" />
      <rect y={HY} width={W} height={570} fill="url(#g)" />{R(13, (i) => { const x = (i - 6) * 420 - 210; return <path key={i} d={pa([pj(x - 36, 0.5), pj(x + 36, 0.5), pj(x + 14, 30), pj(x - 14, 30)])} fill="#6f2410" opacity={0.6} />; })}
    </Sv>
    <div style={{position: 'absolute', inset: 0}}><Cv d={(c) => { c.clearRect(0, 0, W, H); const ZS = R(95, (i) => 0.46 * 1.047 ** i), NV = 16;
      for (let k = 0; k < 11; k++) { const X = (k - 5) * 420, q = (v: number, i: number) => { const L = i / 2, e = 11 * Math.sin(TAU * (2 * t + L / 8 + v * 0.8)) * (1 - Math.abs(v)) + 7 * Math.sin(TAU * (3 * t - L / 5 + v * 2)); return pj(X + v * 150, ZS[i], 66 * (1 - v ** 4) + e * (Math.abs(v) < 0.95 ? 1 : 0)); };
        for (const s of [-1, 1]) { c.fillStyle = '#8a3a18'; c.beginPath(); [pj(X + s * 146, 0.5), pj(X + s * 190, 0.5), pj(X + s * 190, 30), pj(X + s * 146, 30)].forEach((p, n) => n ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.fill(); }
        for (let i = ZS.length - 2; i >= 0; i--) for (let j = 0; j < NV; j++) { const a = j / NV * 2 - 1, b = a + 2 / NV, P = [q(a, i), q(b, i), q(b, i + 1), q(a, i + 1)]; if (P[0][0] > W + 200 || P[1][0] < -200) continue; const L = i / 2, v = (a + b) / 2, sl = Math.sin(TAU * (2 * t + L / 8 + v * 0.8) + 1.1) * 0.55 + Math.sin(TAU * (3 * t - L / 5 + v * 2) + 0.6) * 0.45, l = 64 + 12 * sl - 11 * v + Math.min(12, L * 0.4), sp = ss(0.5, 1, sl) * 34; c.fillStyle = `hsl(${26 + 10 * sl},${78 - sp}%,${Math.min(98, l + sp)}%)`; c.strokeStyle = c.fillStyle; c.lineWidth = 1; c.beginPath(); P.forEach((p, n) => n ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); c.stroke(); } } }} /></div>
    <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}>
      {/* haba */}
      {R(15, (i) => { const u = fr(t * 2 + i * 0.381), x = 90 + i * 126, y = 760 - 430 * u + (i % 3) * 50; return <path key={i} d={'M' + R(13, (k) => `${x + 21 * Math.sin(k * 0.9 - TAU * t * 2 + i)} ${y - k * 15}`).join('L')} stroke="#fff6d3" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.6 * hp(u)} />; })}
      {R(10, (i) => { const k = Math.max(0, wave(t, 3, i * 0.27)) ** 4 * (20 + (i % 3) * 15), x = 130 + ((i * 383) % 1700), y = 610 + ((i * 127) % 400); return <path key={i} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#fff" />; })}
    </svg></div>
  );
};
