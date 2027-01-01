import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W} from '../lib';

/** empat pintu terbuka melimpahkan cahaya 2-0-2-8: pintu buka berturutan. */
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
const dp = (ls: Pt[][]) => ls.map((l) => 'M' + l.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')).join('');
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Gw: React.FC<{x: number; y: number; r: number; c: string; o?: number}> = ({x, y, r, c, o = 0.6}) => {
  const id = "g" + React.useId().replace(/\W/g, "");
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.4" stopColor={c} stopOpacity={o * 0.35} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><circle cx={x} cy={y} r={r} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const Y = ['2', '0', '2', '8'].map((d) => dp(dig(d, 120, 230, 2.1, 0.46).map((l) => l.map(([x, y]) => [x - 60, y] as Pt))));

export const N0805FourDoorways: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#10284a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="w" s="#16335c #0e2240" /><LG id="f" s="#0c1c36 #1a3a66" /><LG id="l" s="#fff6d0 #ffd25a" /><LG id="b" s="#ffd86a@0.85 #ffd86a@0" /><LG id="d" s="#2f5f96 #1f4470" a={0} /></defs><rect {...R(W, H)} fill="url(#w)" />{rep(25, (i) => <path key={i} d={`M${i * 80} 0V760`} stroke="#1c3f6e" strokeWidth={3} opacity={0.6} />)}<path d="M0 760H1920V1080H0Z" fill="url(#f)" /><path d="M0 752H1920V772H0Z" fill="#2a5286" />
{Y.map((d, i) => { const k = env(t + 0.62, 0.02 + i * 0.07, 0.15, 0.8 + i * 0.02, 0.11), x = 330 + i * 420, w = 130 * (1 - k * 0.9); return <g key={i}><path d={`M${x - 130} 772L${x - 130 - 150 * k} 1080H${x + 130 + 150 * k}L${x + 130} 772Z`} fill="url(#b)" opacity={k * 0.8} /><Gw x={x} y={500} r={420} c="#ffd25a" o={0.4 * k} /><path d={`M${x - 158} 772V220H${x + 158}V772Z`} fill="#0a1830" /><rect x={x - 130} y={248} width={260} height={524} fill="#050e1e" /><rect x={x - 130} y={248} width={260} height={524} fill="url(#l)" opacity={ss(0, 0.35, k)} /><g opacity={ss(0.15, 0.6, k)}><path d={d} transform={`translate(${x} 400)`} fill="none" stroke="#e0762a" strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} /><path d={d} transform={`translate(${x - 4} 394)`} fill="none" stroke="#123a6e" strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" /></g>
{[-1, 1].map((s) => <g key={s} transform={`translate(${x + s * 130} 0)`}><path d={`M0 248L${-s * w} ${248 + 26 * k}V${772 + 40 * k}L0 772Z`} fill="url(#d)" stroke="#0a1830" strokeWidth={5} />{w > 30 && [0, 1, 2].map((q) => <path key={q} d={`M${-s * w * 0.18} ${278 + q * 164 + 5 * k}L${-s * w * 0.84} ${278 + q * 164 + 22 * k}V${410 + q * 164 + 26 * k}L${-s * w * 0.18} ${410 + q * 164 + 8 * k}Z`} fill="none" stroke="#8fb8e0" strokeWidth={5} opacity={0.5} />)}<circle cx={-s * (w - 14)} cy={520 + 20 * k} r={8} fill="#ffd25a" /></g>)}
{rep(7, (q) => { const u = md(t * 2 + q / 7 + i * 0.1); return <circle key={q} cx={x + (q - 3) * 34 * (1 + u)} cy={760 - u * 420} r={3 + (q % 3) * 2} fill="#fff0b0" opacity={k * Math.sin(Math.PI * u) * 0.9} />; })}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
