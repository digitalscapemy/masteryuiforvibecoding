import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** 2028 berdiri di ufuk laut dengan pantulan: pantulan beriak. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const RG: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number; u?: boolean}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5, u}) => {
  const l = stp(s);
  return <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits={u ? 'userSpaceOnUse' : 'objectBoundingBox'}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</radialGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 250, 230, 330, 110, 2, 0.45), D = dp(Y.flat());

export const N0822SeaReflection: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2b2f63'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#2b2f63 #6a4a86:0.35 #e0706f:0.72 #ffc48f" /><LG id="w" s="#f79a7a #a8557a:0.3 #3a3468:0.75 #1f2048" /><LG id="f" s="#fff6e0 #ffd6b0" u={[0, 230, 0, 600]} /><RG id="g" s="#ffe3bd@0.9 #ffb38a@0.35:0.4 #ffb38a@0" /></defs>
<rect {...R(W, 624)} fill="url(#s)" /><ellipse cx={960} cy={620} rx={1000} ry={270} fill="url(#g)" opacity={0.85 + 0.15 * wave(t, 1)} />{rnd(6, 60).map((s, i) => <circle key={i} cx={s[0] * W} cy={s[1] * 260} r={1 + s[2] * 1.8} fill="#fff" opacity={0.2 + 0.6 * pulse(t, s[3], 0.1)} />)}{[0, 1, 2, 3].map((i) => <rect key={i} x={md(i * 0.27 + t) * 2700 - 600} y={130 + i * 92} width={360 + i * 80} height={9 + i * 2} rx={8} fill="#ffd3c0" opacity={0.28} />)}
<rect y={620} width={W} height={460} fill="url(#w)" /><path d="M0 622L140 604L300 616L470 598L640 620ZM1380 620L1520 600L1660 612L1800 594L1920 608V622Z" fill="#7a4674" opacity={0.8} />
<g>{rep(38, (i) => { const y = 622 + i * 9 + i * i * 0.05, k = i / 38, dx = (6 + k * 46) * Math.sin(TAU * (t * 3 - i * 0.21)) + (2 + k * 16) * Math.sin(TAU * (t * 5 - i * 0.43)); return <g key={i}><clipPath id={`c${i}`}><rect x={0} y={y} width={W} height={9.6 + i * 0.1} /></clipPath><g clipPath={`url(#c${i})`}><path d={D} transform={`translate(${dx} 1210) scale(1 -1.02)`} fill="none" stroke="#ffe3c4" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" opacity={0.8 * (1 - k) ** 1.2} /></g></g>; })}</g>
{rep(64, (i) => { const y = 632 + ((i * 53) % 440), q = (y - 620) / 440, x = (i * 353) % 1920, l = (40 + (i % 5) * 26) * (0.5 + q * 1.5); return <path key={i} d={`M${x + 34 * wave(t, 1, i * 0.1) - l / 2} ${y}q${l / 2} ${-3 - q * 7} ${l} 0`} stroke={i % 3 ? '#ffd9c2' : '#5b3f7a'} strokeWidth={2 + q * 5} strokeLinecap="round" fill="none" opacity={0.28 + 0.3 * wave(t, 2, i * 0.17)} />; })}
<path d={D} fill="none" stroke="#5b2f5a" strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" transform="translate(7 6)" opacity={0.5} /><path d={D} fill="none" stroke="url(#f)" strokeWidth={62} strokeLinecap="round" strokeLinejoin="round" /><path d={D} fill="none" stroke="#fff" strokeWidth={5} transform="translate(-15 -16)" opacity={0.85} strokeLinecap="round" />
<rect y={612} width={W} height={18} fill="#ffe3c4" opacity={0.35} />{rep(4, (i) => { const k = pulse(t, i * 0.23 + 0.1, 0.1); return <ellipse key={i} cx={[425, 800, 1130, 1480][i]} cy={628} rx={170} ry={7 + 5 * k} fill="#fff6e0" opacity={0.3 + 0.5 * k} />; })}
      </svg>
    </AbsoluteFill>
  );
};
