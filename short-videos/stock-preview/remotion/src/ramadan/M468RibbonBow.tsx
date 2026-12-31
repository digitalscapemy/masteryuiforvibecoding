import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Makro atas hadiah: reben satin champagne mengetat menjadi simpulan, kilau mengalir sepanjang kain. */
type Pt = [number, number];
const CX = 1080, CY = 470;
const sm = (x: number) => { const q = Math.min(1, Math.max(0, x)); return q * q * (3 - 2 * q); };
const bez = (a: Pt, b: Pt, c: Pt, d: Pt, q: number): Pt => { const m = 1 - q; return [m * m * m * a[0] + 3 * m * m * q * b[0] + 3 * m * q * q * c[0] + q * q * q * d[0], m * m * m * a[1] + 3 * m * m * q * b[1] + 3 * m * q * q * c[1] + q * q * q * d[1]]; };
const mix = (a: number[], b: number[], q: number) => a.map((v, i) => v + (b[i] - v) * q);
const DK = [122, 78, 40], MD = [214, 170, 112], LT = [255, 244, 214];
const satin = (v: number, d = 1) => { const q = Math.min(1, Math.max(0, v)), c = q < 0.55 ? mix(DK, MD, q / 0.55) : mix(MD, LT, (q - 0.55) / 0.45); return `rgb(${c.map((x) => Math.round(x * d)).join(' ')})`; };
/** Jalur kain antara dua tepi: kepingan melintang dengan kilau bergerak. */
const Strip: React.FC<{A: (q: number) => Pt; B: (q: number) => Pt; n: number; f: (q: number) => number; d?: number; edge?: boolean}> = ({A, B, n, f, d = 1, edge = true}) => {
  const s: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) { const a = A(i / n), b = A(Math.min(1, (i + 1.35) / n)), c = B(Math.min(1, (i + 1.35) / n)), e = B(i / n); s.push(<path key={i} d={`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}L${e[0].toFixed(1)} ${e[1].toFixed(1)}Z`} fill={satin(f(i / n), d)} />); }
  const ln = (F: (q: number) => Pt, k: number, G: (q: number) => Pt) => 'M' + Array.from({length: 41}, (_, i) => { const a = F(i / 40), b = G(i / 40); return `${(a[0] + (b[0] - a[0]) * k).toFixed(1)} ${(a[1] + (b[1] - a[1]) * k).toFixed(1)}`; }).join('L');
  return <g>{s}{edge && <g fill="none"><path d={ln(A, 0.05, B)} stroke="#fff6dc" strokeWidth={3} opacity={0.65} /><path d={ln(B, 0.05, A)} stroke="#6e431c" strokeWidth={3} opacity={0.45} />{[0.2, 0.35, 0.5, 0.65, 0.8].map((k) => <path key={k} d={ln(A, k, B)} stroke={k * 10 % 2 > 1 ? '#fff' : '#7a4c22'} strokeWidth={1.4} opacity={0.2} />)}</g>}</g>;
};
const star = (R: number, q = 0.72) => 'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';

export const M468RibbonBow: React.FC = () => {
  const t = useT(), g = 0.5 - 0.5 * Math.cos(TAU * (t + 0.42)), S = 0.52 + 0.5 * sm(g), b = 1 + 0.02 * wave(t, 3);
  const flow = (k: number, ph: number, sp = 3) => (q: number) => 0.5 + 0.34 * Math.sin(TAU * (k * q - sp * t + ph)) + 0.16 * Math.sin(TAU * (k * 2.3 * q + ph * 2));
  const loop = (s: number, up: number) => {
    const X = (x: number) => CX + s * x * S * b, Y = (y: number) => CY + y * S * b + up;
    const O = (q: number) => q < 0.5 ? bez([CX + s * 26, CY - 48], [X(190), Y(-300)], [X(640), Y(-330)], [X(660), Y(-50)], q * 2) : bez([X(660), Y(-50)], [X(676), Y(150)], [X(280), Y(120)], [CX + s * 30, CY + 52], q * 2 - 1);
    const I = (q: number) => q < 0.5 ? bez([CX + s * 34, CY - 20], [X(230), Y(-150)], [X(500), Y(-210)], [X(520), Y(-70)], q * 2) : bez([X(520), Y(-70)], [X(520), Y(30)], [X(260), Y(40)], [CX + s * 34, CY + 16], q * 2 - 1);
    const inn = 'M' + Array.from({length: 41}, (_, i) => I(i / 40).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
    return {O, I, inn};
  };
  const Ls = [loop(-1, 0), loop(1, -14)];
  const tail = (s: number) => { const len = 1.24 - 0.34 * sm(g), w = 74, ph = s > 0 ? 0.2 : 0.6, C = (q: number): Pt => bez([CX + s * 20, CY + 30], [CX + s * 130 * len, CY + 170], [CX + s * 130 * len + 40 * wave(t, 2, ph), CY + 330], [CX + s * 400 * len, CY + 470 * len + 14 * wave(t, 2, ph + 0.2)], q); const N = (q: number, d: number): Pt => { const a = C(Math.max(0, q - 0.01)), c = C(Math.min(1, q + 0.01)), dx = c[0] - a[0], dy = c[1] - a[1], l = Math.hypot(dx, dy) || 1, p = C(q), ww = d * w * (0.45 + 0.55 * sm(q * 3)); return [p[0] - (dy / l) * ww, p[1] + (dx / l) * ww]; }; return {A: (q: number) => N(q, -s), B: (q: number) => N(q, s), C}; };
  const Ts = [tail(-1), tail(1)];
  return (
    <AbsoluteFill style={{background: '#0d5a49'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="pa" cx=".3" cy=".2" r="1"><stop offset="0" stopColor="#2b9a7c" /><stop offset=".5" stopColor="#0f6b56" /><stop offset="1" stopColor="#063a31" /></radialGradient>
          <pattern id="pt" width={150} height={150} patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><g fill="none" stroke="#e8c98a" strokeWidth={2.4}><path d={star(58)} transform="translate(75 75)" /><path d={star(28)} transform="translate(75 75)" /><path d="M75 0V17M75 133V150M0 75H17M133 75H150" /></g></pattern>
          <radialGradient id="kn" cx=".38" cy=".3" r=".85"><stop offset="0" stopColor="#fff4d8" /><stop offset=".4" stopColor="#e6c188" /><stop offset="1" stopColor="#8a5a2c" /></radialGradient>
          <radialGradient id="vi" cx=".45" cy=".4" r=".8"><stop offset=".55" stopColor="#03201a" stopOpacity="0" /><stop offset="1" stopColor="#03201a" stopOpacity=".6" /></radialGradient>
          <filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="11" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#pa)" /><rect width={W} height={H} fill="url(#pt)" opacity={0.36} />
        <path d={`M0 ${CY - 60}H${W}V${CY + 84}H0ZM${CX - 60} 0H${CX + 86}V${H}H${CX - 60}Z`} fill="#02231c" opacity={0.35} transform="translate(8 12)" />
        <Strip A={(q) => [CX - 68, q * H]} B={(q) => [CX + 68, q * H]} n={110} f={flow(2.2, 0.1, 2)} d={0.93} /><Strip A={(q) => [q * W, CY - 68]} B={(q) => [q * W, CY + 68]} n={170} f={flow(3.2, 0.5, 2)} />
        <g fill="#01140f" opacity={0.55} filter="url(#bl)" transform="translate(26 40)">{Ls.map((l, i) => <path key={i} d={'M' + Array.from({length: 41}, (_, k) => l.O(k / 40).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} />)}{Ts.map((l, i) => <path key={'t' + i} d={'M' + Array.from({length: 21}, (_, k) => l.C(k / 20).map((v) => v.toFixed(1)).join(' ')).join('L')} stroke="#01140f" strokeWidth={130} fill="none" />)}</g>
        {Ts.map((l, i) => { const a = l.A(1), c = l.B(1), m = l.C(0.88); return <g key={i}><defs><clipPath id={'tc' + i}><path d={'M' + Array.from({length: 31}, (_, k) => l.A(k / 30).map((v) => v.toFixed(1)).join(' ')).join('L') + `L${a[0]} ${a[1]}L${m[0]} ${m[1]}L${c[0]} ${c[1]}L` + Array.from({length: 31}, (_, k) => l.B(1 - k / 30).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z'} /></clipPath></defs><g clipPath={`url(#tc${i})`}><Strip A={l.A} B={l.B} n={80} f={flow(1.7, i * 0.4)} /></g></g>; })}
        {Ls.map((l, i) => <g key={i}><path d={l.inn} fill="#6e431c" /><Strip A={(q) => { const p = l.I(q * 0.52); return p; }} B={(q) => { const p = l.I(1 - q * 0.48); return p; }} n={60} f={(q) => 0.1 + 0.32 * q + 0.12 * Math.sin(TAU * (1.4 * q - 3 * t))} d={0.8} edge={false} /><Strip A={l.O} B={l.I} n={120} f={flow(2.1, i * 0.37)} /></g>)}
        <g transform={`translate(${CX} ${CY}) rotate(${3 * wave(t, 1)}) scale(${1.06 - 0.1 * sm(g)} 1)`}><ellipse cx={10} cy={18} rx={84} ry={92} fill="#02120e" opacity={0.35} /><path d="M-66 -78C-20 -96 40 -94 72 -74C88 -30 88 34 70 78C24 96 -30 96 -70 76C-88 30 -86 -34 -66 -78Z" fill="url(#kn)" />{[-40, -14, 14, 42].map((x, i) => <path key={i} d={`M${x} ${-84 + Math.abs(x) * 0.12}C${x - 18} -30 ${x + 18} 30 ${x + 4} ${84 - Math.abs(x) * 0.1}`} stroke={i % 2 ? '#fff3d2' : '#7a4c22'} strokeWidth={i % 2 ? 9 : 7} strokeLinecap="round" fill="none" opacity={0.42 + 0.15 * wave(t, 3, i * 0.25)} />)}</g>
        <rect width={W} height={H} fill="url(#vi)" />
      </svg>
    </AbsoluteFill>
  );
};
