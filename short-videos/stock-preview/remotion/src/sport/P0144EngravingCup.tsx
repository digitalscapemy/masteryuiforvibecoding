import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Piala emas berputar: ukiran laurel dan bola muncul di hujung mata pengukir, percikan dan serbuk logam. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (v: number) => ((v % 1) + 1) % 1;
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
/** Motif ukiran di sekeliling badan piala: sudut a (rad), y relatif. */
const MO = (() => { const o: {a: number; y: number; k: string; s: number}[] = []; for (let i = 0; i < 48; i++) o.push({a: (i / 48) * TAU, y: 26 * Math.sin((i / 48) * TAU * 6), k: 'l', s: i % 2 ? 1 : -1}); for (let i = 0; i < 6; i++) o.push({a: ((i + 0.25) / 6) * TAU, y: -8, k: i % 2 ? 'b' : 'f', s: 1}); return o.sort((p, q) => p.a - q.a); })();

export const P0144EngravingCup: React.FC = () => {
  const t = useT();
  const CX = 820, CY = 430, RX = 400, rot = TAU * t, TA = 0.95, sh = fr(t) * 500;
  return (
    <AbsoluteFill style={{background: '#0e0a08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.4} cy={0.45} r={0.8} c={['#4a3018', '#1c120a', '#080504']} /><linearGradient id="g" gradientUnits="userSpaceOnUse" x1={CX - RX} x2={CX + RX} y1="0" y2="0">{[['#5a3a0c', 0], ['#c98f2a', 0.12], ['#fff0b4', 0.3], ['#e0a93a', 0.45], ['#a8731c', 0.62], ['#ffe08a', 0.8], ['#8a5a14', 0.92], ['#4a2e08', 1]].map(([k, o]) => <stop key={o} offset={o} stopColor={String(k)} />)}</linearGradient><LG id="d" c={['#ffffff44', '#00000000', '#00000088']} /><LG id="st" x={1} y={0} c={['#5f6a74', '#f4f8fa', '#7f8b96', '#2f383f']} /><RG id="sp" c={['#fffbe0', '#ffc95a99', '#ff9a2e00']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(12, (i) => <circle key={i} cx={(i * 397) % W} cy={80 + ((i * 181) % 900)} r={30 + (i % 4) * 22} fill="#ffb84a" opacity={0.05 + 0.03 * wave(t, 1, i * 0.2)} />)}
        <ellipse cx={CX} cy={1040} rx={420} ry={40} fill="#000" opacity={0.6} />{[-1, 1].map((s) => <g key={s} transform={`translate(${CX} 0) scale(${s} 1)`}><path d="M380 210Q600 170 610 330Q600 520 340 600" stroke="#5a3a0c" strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M380 210Q600 170 610 330Q600 520 340 600" stroke="#e0a93a" strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M386 202Q590 170 600 330" stroke="#fff0b4" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
        <path d={`M${CX - 400} 130Q${CX - 410} 560 ${CX - 130} 740H${CX + 130}Q${CX + 410} 560 ${CX + 400} 130Z`} fill="url(#g)" /><path d={`M${CX - 400} 130Q${CX - 410} 560 ${CX - 130} 740H${CX + 130}Q${CX + 410} 560 ${CX + 400} 130Z`} fill="url(#d)" /><ellipse cx={CX} cy={130} rx={408} ry={66} fill="#e0a93a" /><ellipse cx={CX} cy={134} rx={380} ry={54} fill="#5a3a0c" /><ellipse cx={CX} cy={146} rx={360} ry={40} fill="#8a5a14" /><path d={`M${CX - 408} 130A408 66 0 0 0 ${CX + 408} 130V156A408 66 0 0 1 ${CX - 408} 156Z`} fill="url(#g)" /><path d={`M${CX - 60} 740H${CX + 60}L${CX + 46} 850H${CX - 46}Z`} fill="url(#g)" /><ellipse cx={CX} cy={792} rx={80} ry={22} fill="url(#g)" /><path d={`M${CX - 46} 846Q${CX - 200} 870 ${CX - 220} 950H${CX + 220}Q${CX + 200} 870 ${CX + 46} 846Z`} fill="url(#g)" /><path d={`M${CX - 270} 950H${CX + 270}V1040H${CX - 270}Z`} fill="#26160c" /><path d={`M${CX - 270} 950H${CX + 270}V964H${CX - 270}Z`} fill="#6b4424" />
        {[262, 560].map((y, j) => A(40, (i) => { const a = (i / 40) * TAU + rot, z = Math.cos(a), R = j ? 352 : 396; return z > 0.05 && <ellipse key={`${j}${i}`} cx={CX + Math.sin(a) * R} cy={y + z * 40} rx={9 * z} ry={9} fill="#6b4408" opacity={0.85} />; }))}
        {MO.map((m, i) => { const a = m.a + rot, z = Math.cos(a); if (z < 0.06) return null; const ca = ((a % TAU) + TAU) % TAU, ang = ca > Math.PI ? ca - TAU : ca, R = 388 - Math.abs(m.y) * 0.1, x = CX + Math.sin(a) * R, y = CY + 20 + m.y + z * 40, old = fr((ang - TA) / TAU), o = ang > TA ? ss(0, 0.06, (ang - TA) / TAU) * 0.15 : 1; void old; void o; const vis = ang < TA ? 0 : 1; const fade = ang < TA ? 1 - ss(TA - 0.06, TA, ang) * 0 : 0; void vis; void fade; const on = ang >= TA ? 0.12 : 1; return <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${z.toFixed(3)} 1)`} opacity={on}>{m.k === 'l' ? <g transform={`rotate(${m.s * 24})`}><path d="M0 0Q-26 -34 0 -74Q26 -34 0 0Z" transform={m.s > 0 ? undefined : 'scale(1 -1)'} fill="#6b4408" /><path d="M2 -4Q-18 -34 2 -66" transform={m.s > 0 ? undefined : 'scale(1 -1)'} stroke="#fff3c4" strokeWidth={4} fill="none" opacity={0.8} /></g> : m.k === 'b' ? <g><circle r={56} fill="#6b4408" /><circle cx={3} cy={3} r={50} fill="#e9b84a" /><path d={dimples(48, 0.3, 0, 90)} fill="#6b4408" opacity={0.75} /></g> : <g><path d="M-6 62V-70H6V62Z" fill="#6b4408" /><path d="M6 -70L72 -44L6 -18Z" fill="#6b4408" /><ellipse cy={64} rx={42} ry={8} fill="#6b4408" /><path d="M7 -64L60 -44" stroke="#fff3c4" strokeWidth={4} /></g>}</g>; })}
        <path d={`M${CX - 300 + 0 * sh} 190Q${CX - 320} 460 ${CX - 150} 660`} stroke="#fffbe0" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.35} />
        {(() => { const x = CX + Math.sin(TA) * 388, y = CY + 20 + 26 * Math.sin((TA - rot) * 6) + Math.cos(TA) * 40, j = 2 * wave(t, 60); return <g><circle cx={x} cy={y} r={120} fill="url(#sp)" opacity={0.75 + 0.2 * wave(t, 20)} />{A(44, (i) => { const r = mulberry32(i + 2), u = fr(t * (6 + (i % 4)) + r()), a = -0.9 + r() * 1.9, v = 220 + r() * 420; return <path key={i} d={`M${x + Math.cos(a) * v * u} ${y + Math.sin(a) * v * u + 420 * u * u}l${Math.cos(a) * 22 * (1 - u)} ${Math.sin(a) * 22 * (1 - u) + 14 * u}`} stroke={i % 3 ? '#ffd27a' : '#fffbe0'} strokeWidth={4 * (1 - u) + 1} strokeLinecap="round" opacity={1 - u} />; })}<g transform={`translate(${x + j} ${y}) rotate(18)`}><path d="M0 0L26 -12H90V12H26Z" fill="url(#st)" /><path d="M90 -24H240V24H90Z" fill="url(#st)" />{A(7, (i) => <path key={i} d={`M${106 + i * 18} -24V24`} stroke="#2f383f" strokeWidth={5} />)}<path d="M240 -44H700V44H240Q226 0 240 -44Z" fill="#26303a" /><path d="M244 -36H700V-20H244Z" fill="#5f6f7f" /><path d="M700 -36H1100V36H700Z" fill="url(#st)" /><circle cx={320} cy={10} r={10} fill="#5dff9a" opacity={0.6 + 0.4 * wave(t, 5)} /></g></g>; })()}
      </svg>
    </AbsoluteFill>
  );
};
