import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const pa = (p: number[][], z = 'Z') => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + z;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Obor-obor lut cahaya: loceng berdenyut, lengan mulut beralun, hanyut ke jaring sangkar. */
const r = mulberry32(38), JF = R(17, (i) => ({x: r(), y: 90 + r() * 560, s: 0.28 + 0.85 * (i / 17) ** 1.5, p: r(), h: 250 + r() * 90, a: -14 + r() * 28})), PL = R(90, () => [r() * W, r() * H, r(), r()]);
export const G0738JellyBloom: React.FC = () => {
  const t = useT();
  const Jel = (j: typeof JF[0], i: number) => { const u = fr(j.x + t * (i < 9 ? 1 : 1)), x = mix(W + 260, -260, u), b = Math.sin(TAU * (t * 3 + j.p)), y = j.y + 24 * Math.sin(TAU * (t * 3 + j.p) - 0.8) + 30 * wave(t, 1, j.p), w = 120 - 20 * b, h = 104 + 17 * b, C = (l: number, a: number) => `hsla(${j.h},95%,${l}%,${a})`;
    return <g key={i} transform={`translate(${x} ${y}) rotate(${j.a - 9}) scale(${j.s})`} strokeLinecap="round"><ellipse rx={260} ry={250} cy={60} fill={`url(#g${i % 3})`} opacity={0.35} />
      {R(13, (k) => { const q = (k / 12) * 2 - 1, L = 330 + ((k * 67) % 150); return <path key={k} d={`M${q * w * 0.9} 6` + R(7, (n) => { const v = (n + 1) / 7; return `L${q * w * (0.9 - 0.25 * v) + 30 * v * Math.sin(TAU * (t * 3 + j.p - v * 1.1) + k * 0.5)} ${6 + L * v}`; }).join('')} stroke={C(80, 0.55)} strokeWidth={3.4} fill="none" strokeLinejoin="round" />; })}
      {[-1, 0, 1].map((k) => { const e = R(13, (n) => { const v = n / 12; return [k * 30 + (16 + 26 * v) * Math.sin(TAU * (t * 3 + j.p - v * 1.3) + k), 10 + 270 * v]; }); return <path key={k} d={pa([...e.map((p, n) => [p[0] - (19 + 8 * Math.sin(n * 2.4 + TAU * t * 3)) * (1 - n / 13), p[1]]), ...[...e].reverse().map((p, n) => [p[0] + (19 + 8 * Math.cos(n * 2.1 + TAU * t * 3)) * (n / 13), p[1]])])} fill={C(84, 0.4)} stroke={C(92, 0.5)} strokeWidth={2.5} />; })}
      <path d={`M${-w} 8C${-w * 1.02} ${-h * 0.8} ${-w * 0.5} ${-h * 1.25} 0 ${-h * 1.25}C${w * 0.5} ${-h * 1.25} ${w * 1.02} ${-h * 0.8} ${w} 8${R(8, (k) => `Q${w * (1 - (k + 0.5) / 4)} ${26 + 8 * b} ${w * (1 - (k + 1) / 4)} 8`).join('')}Z`} fill={`url(#j${i % 3})`} stroke={C(90, 0.85)} strokeWidth={5} /><path d={`M${-w * 0.66} -6C${-w * 0.6} ${-h * 0.8} ${w * 0.6} ${-h * 0.8} ${w * 0.66} -6Q0 -24 ${-w * 0.66} -6Z`} fill={C(78, 0.3)} />{[-0.5, -0.17, 0.17, 0.5].map((q) => <ellipse key={q} cx={q * w} cy={-h * 0.56} rx={17} ry={24} fill="none" stroke={C(94, 0.8)} strokeWidth={6} transform={`rotate(${q * 50} ${q * w} ${-h * 0.56})`} />)}{R(9, (k) => <path key={k} d={`M${(k / 4 - 1) * w * 0.9} 0Q${(k / 4 - 1) * w * 0.66} ${-h * 0.7} ${(k / 4 - 1) * w * 0.14} ${-h * 1.16}`} stroke={C(94, 0.3)} strokeWidth={3} fill="none" />)}<path d={`M${-w * 0.66} ${-h * 0.7}Q${-w * 0.4} ${-h * 1.08} 0 ${-h * 1.12}`} stroke="#fff" strokeWidth={8} fill="none" opacity={0.7} /></g>; };
  const nx = (y: number, q: number) => 60 + q * 72 + 24 * Math.sin(TAU * (y / 1300 - t) + q * 0.2);
  return (
    <Sv bg="#0a0830">
      <defs><G id="b" c={['#3a2a8c', '#1a1458 1 .45', '#070522']} />{[['#b48cff', '#6a3fe0'], ['#8fb8ff', '#3f5fe0'], ['#ff9fe6', '#a83fc9']].map(([a, c], i) => <React.Fragment key={i}><G id={`j${i}`} c={[a + ' .35', c + ' .5 .6', a + ' .85']} /><G id={`g${i}`} r c={[a + ' .6', a + ' 0']} /></React.Fragment>)}</defs>
      <rect width={W} height={H} fill="url(#b)" />{R(6, (i) => <path key={i} d={`M${360 + i * 260 + 50 * wave(t, 1, i * 0.2)} -10h120l${-170 - i * 20} 1110h-280z`} fill="#a99bff" opacity={0.05} />)}{PL.map((p, i) => <circle key={i} cx={p[0]} cy={p[1] + 18 * wave(t, 1, p[2])} r={1.5 + p[3] * 3} fill="#d9d0ff" opacity={0.2 + 0.4 * wave(t, 2, p[2])} />)}
      {JF.slice(0, 9).map(Jel)}
      {/* jaring sangkar */}
      <g stroke="#b9c9f0" fill="none" opacity={0.55}>{R(6, (q) => <path key={q} d={'M' + R(20, (i) => `${nx(i * 58, q)} ${i * 58}`).join('L')} strokeWidth={4} />)}{R(18, (i) => <path key={i} d={'M' + R(7, (q) => `${nx(i * 64, q - 1)} ${i * 64 + 9 * Math.sin(q + TAU * t)}`).join('L')} strokeWidth={4} />)}</g><path d={'M' + R(20, (i) => `${nx(i * 58, 5)} ${i * 58}`).join('L')} stroke="#ffd27a" strokeWidth={11} fill="none" opacity={0.85} />
      {JF.slice(9).map((j, i) => Jel(j, i + 9))}
    </Sv>
  );
};
