import React from 'react';
import {H, TAU, useT, W} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Strobo: satu lompatan parabola; imej gema tertinggal dan pudar; cahaya kilat pada setiap pose. */
const N2 = 8, X0 = 250, X1 = 1680, AP = 470, BY2 = 850;
export const G0769GrasshopperStrobe: React.FC = () => {
  const t = useT();
  const PS = (u: number) => { const x = mix(X0, X1, u), y = BY2 - 4 * AP * u * (1 - u), a = Math.atan2(-4 * AP * (1 - 2 * u), X1 - X0) * 57.3; return [x, y, a * 0.85]; };
  const Gr = ({u, c, o, f}: {u: number; c: string; o: number; f: boolean}) => { const [x, y, a] = PS(u), k = u < 0.06 ? 1 - u / 0.06 : u > 0.93 ? (u - 0.93) / 0.07 : 0, w = u > 0.12 && u < 0.88 ? hp((u - 0.12) / 0.76) ** 0.5 : 0; const kn = [mix(-150, -40, k), mix(-6, -92, k)], ft = [mix(-270, -96, k), mix(36, 46, k)]; return <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={o} stroke={c} strokeLinecap="round" strokeLinejoin="round" fill={f ? '#0d2414' : 'none'}>{w > 0.02 && <g strokeWidth={3}><path d={`M20 -30C-20 ${-60 - 140 * w} -130 ${-90 - 150 * w} -190 ${-50 - 120 * w}C-170 ${-30 - 50 * w} -70 -26 0 -18Z`} fill={c} fillOpacity={0.18} />{[0.25, 0.5, 0.75].map((q) => <path key={q} d={`M12 -26Q${-60} ${-60 - 120 * w * q} ${-150 - 20 * q} ${-40 - 125 * w * q}`} opacity={0.7} fill="none" />)}</g>}
      <path d="M36 14l21 26l17 15M60 10l30 18l15 21" strokeWidth={6} fill="none" /><path d="M78 -34C40 -42 -20 -34 -80 -20C-130 -8 -160 4 -176 10C-120 24 0 30 70 16Z" strokeWidth={5} /><path d="M20 -32C-60 -38 -150 -24 -200 -6C-150 6 -60 4 24 -2Z" strokeWidth={4} fill={c} fillOpacity={f ? 0.3 : 0.08} />{R(5, (i) => <path key={i} d={`M${-20 - i * 28} ${6}q-4 ${9} 2 ${15 - i * 2}`} strokeWidth={3.5} fill="none" />)}<path d="M30 -36C50 -48 84 -44 88 -30L84 12C60 18 40 14 30 4Z" strokeWidth={5} /><path d="M84 -36C104 -50 130 -36 128 -8C124 14 104 22 88 12Z" strokeWidth={5} /><circle cx={108} cy={-22} r={9} fill={c} /><path d="M116 -38Q150 -76 200 -84M110 -40Q134 -84 176 -104" strokeWidth={4} fill="none" />
      <path d={`M0 4C${kn[0] * 0.4} ${kn[1] * 0.9 - 20} ${kn[0] * 0.8} ${kn[1] - 12} ${kn[0]} ${kn[1]}C${kn[0] * 0.7} ${kn[1] + 15} ${kn[0] * 0.3} ${kn[1] * 0.4 + 24} 0 4Z`} strokeWidth={5} fill={c} fillOpacity={f ? 0.5 : 0.12} /><path d={`M${kn[0]} ${kn[1]}L${ft[0]} ${ft[1]}l-26 5`} strokeWidth={7} fill="none" /></g>; };
  const q0 = fr(t + 0.42), pr = Math.min(1, q0 / 0.46), fd = 1 - ss(0.66, 0.97, q0);
  return (
    <Sv bg="#050a07">
      <defs><G id="b" r c={['#123a24', '#071510 1 .5', '#030605']} u="0.5 0.75 0.75" /><G id="f" r c={['#b6ff5a .5', '#b6ff5a 0']} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(5, (j) => <path key={j} d={`M0 ${BY2 + 46 - j * 140}H${W}`} stroke="#2f7a4a" strokeWidth={2} opacity={0.25} />)}{R(15, (i) => <path key={i} d={`M${i * 137} 200V900`} stroke="#2f7a4a" strokeWidth={2} opacity={0.2} />)}
      <path d={'M' + R(60, (i) => { const p = PS(i / 59); return `${p[0]} ${p[1]}`; }).join('L')} stroke="#b6ff5a" strokeWidth={3} strokeDasharray="4 15" strokeLinecap="round" fill="none" opacity={0.5} />
      {R(N2, (i) => { const u = i / (N2 - 1), on = pr >= u ? 1 : 0, age = Math.max(0, q0 - u * 0.46), fl = on * Math.exp(-age * 24), p = PS(u); return on && q0 > 0.004 ? <g key={i}><circle cx={p[0]} cy={p[1]} r={230} fill="url(#f)" opacity={fl * fd} /><Gr u={u} c={`hsl(${92 + i * 6},100%,${62 + 26 * fl}%)`} o={fd * (0.34 + 0.66 * fl)} f={false} /></g> : null; })}
      <Gr u={pr} c="#eaffb0" o={Math.min(1, q0 * 30) * fd} f />
      {/* rumput */}
      {R(120, (i) => { const x = (i * 197) % 1960 - 20, h = 50 + ((i * 71) % 130), a = 15 * Math.sin(TAU * (2 * t - x / 900)); return <path key={i} d={`M${x - 7} 1090C${x - 4} ${1060 - h * 0.5} ${x + a * 0.4} ${1040 - h} ${x + a} ${1010 - h}C${x + a * 0.5 + 6} ${1040 - h} ${x + 9} ${1060 - h * 0.5} ${x + 9} 1090Z`} fill={['#0f3a20', '#18552c', '#237a3a'][i % 3]} />; })}
      {R(20, (i) => { const u = fr(t + i * 0.381); return <circle key={i} cx={(i * 283) % W} cy={980 - 420 * u} r={3 + (i % 3)} fill="#b6ff5a" opacity={0.5 * hp(u)} />; })}
    </Sv>
  );
};
