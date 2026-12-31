import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cukilan garis putih atas hitam (scratchboard): batu kisar berputar, syiling masuk, habuk emas gugur ke mangkuk. */
const K = '#15100c', OC = '#e0a03a', CR = '#f2e3c2', X = 1140;
const wedge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${x} ${y}L${x + c * l * 0.4 - s * w} ${y + s * l * 0.4 + c * w}L${x + c * l} ${y + s * l}L${x + c * l * 0.4 + s * w} ${y + s * l * 0.4 - c * w}Z`; };
const cut = (n: number, seed: number, f: (i: number, q: () => number) => string) => { const q = mulberry32(seed); return Array.from({length: n}, (_, i) => f(i, q)).join(''); };
const RAY = cut(230, 3, (i, q) => { const a = q() * TAU, d = 480 + q() * 900; return wedge(X + Math.cos(a) * d, 480 + Math.sin(a) * d, a, 60 + q() * 150, 1.6 + q() * 2.8); });
const FLO = cut(240, 4, (i, q) => { const y = 930 + q() * 140; return wedge(q() * W, y, (q() - 0.5) * 0.1, 60 + q() * 190, 1.5 + q() * 3.4); });
const NS = 46, r = mulberry32(6), JIT = Array.from({length: NS}, () => r());
/** Batu bulat senget: muka atas elips (rx, ry), tebal h. Alur berputar ikut fasa. */
const Stone: React.FC<{y: number; rx: number; ry: number; h: number; a: number; top?: boolean}> = ({y, rx, ry, h, a, top}) => (
  <g>
    <path d={`M${X - rx} ${y}V${y + h}A${rx} ${ry} 0 0 0 ${X + rx} ${y + h}V${y}Z`} fill={K} stroke={CR} strokeWidth={7} strokeLinejoin="round" />
    {Array.from({length: NS}, (_, i) => { const q = a + (i / NS) * TAU, s = Math.sin(q), c = Math.cos(q); return s > 0.02 ? <path key={i} d={wedge(X + c * rx, y + s * ry + 10 + JIT[i] * h * 0.3, Math.PI / 2, h * (0.4 + JIT[(i + 7) % NS] * 0.35), 2 + s * 4.4 * (c < 0.1 ? 1.25 : 0.6))} fill={CR} /> : null; })}
    <ellipse cx={X} cy={y} rx={rx} ry={ry} fill={K} stroke={CR} strokeWidth={7} />
    {top && Array.from({length: NS}, (_, i) => { const q = a + (i / NS) * TAU, k0 = 0.42 + JIT[i] * 0.12, k1 = 0.8 + JIT[(i + 3) % NS] * 0.13, dx = Math.cos(q) * rx, dy = Math.sin(q) * ry, l = Math.hypot(dx * (k1 - k0), dy * (k1 - k0)); return <path key={i} d={wedge(X + dx * k0, y + dy * k0, Math.atan2(dy, dx), l, 3.4 + (i % 3))} fill={CR} />; })}
    {top && <><ellipse cx={X} cy={y} rx={rx * 0.32} ry={ry * 0.32} fill={K} stroke={CR} strokeWidth={6} /><ellipse cx={X} cy={y + 5} rx={rx * 0.22} ry={ry * 0.2} fill={OC} opacity={0.85} /></>}
  </g>
);
const Coin: React.FC<{x: number; y: number; s: number; a: number; e: number}> = ({x, y, s, a, e}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s} ${s * e})`}><circle r={46} fill={K} /><circle r={42} fill={OC} /><circle r={30} fill="none" stroke={K} strokeWidth={5} /><path d="M0 -20L6 -6L20 -6L9 3L13 17L0 8L-13 17L-9 3L-20 -6L-6 -6Z" fill={K} /></g>;

export const W137MillstoneCoins: React.FC = () => {
  const t = useT(), a = TAU * t, ha = a + 0.4, TY = 520, hx = X + Math.cos(ha) * 268, hy = TY + Math.sin(ha) * 86, back = Math.sin(ha) < 0;
  const handle = <g><path d={`M${hx - 13} ${hy + 6}L${hx - 9} ${hy - 150}H${hx + 9}L${hx + 13} ${hy + 6}Z`} fill={K} stroke={CR} strokeWidth={6} strokeLinejoin="round" /><path d={wedge(hx - 3, hy - 140, Math.PI / 2, 130, 3)} fill={CR} /><ellipse cx={hx} cy={hy - 160} rx={25} ry={30} fill={OC} stroke={K} strokeWidth={5} /></g>;
  return (
    <AbsoluteFill style={{background: K}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill={K} />
        <circle cx={X} cy={480} r={450} fill={OC} /><circle cx={X} cy={480} r={450} fill="none" stroke={K} strokeWidth={16} strokeDasharray="34 12" /><path d={cut(110, 9, (i, q) => { const m = q() * TAU, d = 380 + q() * 60; return wedge(X + Math.cos(m) * d, 480 + Math.sin(m) * d, m + Math.PI, 40 + q() * 90, 3); })} fill={K} />
        <path d={RAY} fill={CR} opacity={0.75} />
        {/* rasuk bangsal */}
        <path d={`M0 0H${W}V54H0Z`} fill={K} stroke={CR} strokeWidth={6} /><path d={cut(80, 11, (i, q) => wedge(q() * W, 8 + q() * 40, 0, 80 + q() * 170, 2.4))} fill={CR} />{[70, 1830].map((x) => <g key={x}><path d={`M${x - 42} 54H${x + 42}V940H${x - 42}Z`} fill={K} stroke={CR} strokeWidth={6} /><path d={cut(40, x, (i, q) => wedge(x - 32 + q() * 64, 80 + q() * 700, Math.PI / 2, 60 + q() * 130, 2.4))} fill={CR} /></g>)}
        <path d={`M0 930H${W}V1080H0Z`} fill={K} /><path d={`M0 930H${W}`} stroke={CR} strokeWidth={8} /><path d={FLO} fill={CR} />
        {/* alas kayu */}
        <path d={`M${X - 330} 780H${X + 330}L${X + 380} 960H${X - 380}Z`} fill={K} stroke={CR} strokeWidth={8} strokeLinejoin="round" /><path d={cut(80, 14, (i, q) => { const u = q(); return wedge(X - 340 + u * 660, 796 + q() * 60, Math.PI / 2 + (0.5 - u) * 0.5, 50 + q() * 70, 3); })} fill={CR} />
        <path d={`M${X - 470} 744C${X - 480} 830 ${X + 480} 830 ${X + 470} 744L${X + 430} 726H${X - 430}Z`} fill={K} stroke={CR} strokeWidth={8} /><ellipse cx={X} cy={734} rx={466} ry={96} fill={K} stroke={CR} strokeWidth={8} /><ellipse cx={X} cy={738} rx={420} ry={80} fill={OC} />{Array.from({length: 60}, (_, i) => { const m = (i / 60) * TAU + a; return Math.sin(m) > -0.4 ? <path key={i} d={wedge(X + Math.cos(m) * 372, 738 + Math.sin(m) * 69, m * 0.2, 16, 4)} fill={K} /> : null; })}
        <Stone y={640} rx={330} ry={98} h={74} a={-0.4} />
        {/* syiling terhimpit */}
        {Array.from({length: 11}, (_, i) => { const m = a * 1 + (i / 11) * TAU, s = Math.sin(m); return s > 0 ? <ellipse key={i} cx={X + Math.cos(m) * 322} cy={634 + s * 96} rx={31} ry={9} fill={OC} stroke={K} strokeWidth={4} /> : null; })}
        {back && handle}<Stone y={TY} rx={322} ry={104} h={104} a={a} top />
        {/* syiling jatuh ke lubang */}
        {Array.from({length: 5}, (_, i) => { const u = (t * 5 + i / 5) % 1, y = -60 + u * u * (TY + 60); return <Coin key={i} x={X + (1 - u) * (i % 2 ? 60 : -60)} y={y} s={1 - Math.max(0, u - 0.86) * 4} a={u * 300 * (i % 2 ? 1 : -1)} e={0.55 + 0.45 * Math.abs(Math.cos(u * 7 + i))} />; })}
        {!back && handle}
        {/* habuk gugur dari bibir dulang */}
        <path d={`M${X - 470} 744l-60 24l8 26l66 -12Z`} fill={K} stroke={CR} strokeWidth={7} strokeLinejoin="round" />
        {Array.from({length: 46}, (_, i) => { const u = (t * 4 + i / 46) % 1; return <circle key={i} cx={X - 520 - u * 30 + Math.sin(i * 9) * (6 + u * 16)} cy={786 + u * 128} r={3 + (i % 4) * 1.7} fill={OC} />; })}
        <g transform={`translate(${X - 554} 932)`}><path d="M-130 -44C-130 40 -80 74 0 74S130 40 130 -44Z" fill={K} stroke={CR} strokeWidth={8} strokeLinejoin="round" /><path d={cut(26, 17, (i, q) => { const u = q(); return wedge(-104 + u * 160, -26 + q() * 26, 1.3 + (0.5 - u) * 0.8, 40 + q() * 34, 3); })} fill={CR} /><ellipse cy={-44} rx={130} ry={24} fill={K} stroke={CR} strokeWidth={8} /><path d="M-106 -46C-70 -90 -20 -104 6 -104S80 -90 106 -46C70 -30 -70 -30 -106 -46Z" fill={OC} /><path d={cut(20, 18, (i, q) => wedge(-60 + q() * 110, -84 + q() * 36, 0.4, 16, 3))} fill={K} /></g>
        <circle r={0} cx={wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
