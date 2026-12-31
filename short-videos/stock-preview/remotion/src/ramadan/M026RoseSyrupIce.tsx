import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Segelas air sirap ros: ketul ais jatuh, tenggelam, timbul dan mencair; sirap pekat berpusar dari bawah. */
const CX = 690, TOP = 210, BOT = 960, SURF = 356;
const hw = (y: number) => 214 - (y - TOP) * 0.075; // separuh lebar dalaman
const smooth = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const ICE = [{x: -84, s: 1.05, r: 14, p: 0}, {x: 70, s: 0.92, r: -22, p: 0.2}, {x: -8, s: 1, r: 40, p: 0.4}, {x: 104, s: 0.84, r: 8, p: 0.6}, {x: -112, s: 0.9, r: -35, p: 0.8}];
const BUB = (() => { const r = mulberry32(5); return Array.from({length: 44}, () => ({x: (r() - 0.5) * 340, p: r(), k: 1 + Math.floor(r() * 3), s: 2.5 + r() * 7, w: r()})); })();
const DEW = (() => { const r = mulberry32(8); return Array.from({length: 70}, () => ({x: r() * 2 - 1, y: r(), s: 2.5 + r() * r() * 11})); })();
const SEL = (() => { const r = mulberry32(18); return Array.from({length: 40}, () => ({x: (r() - 0.5) * 380, y: r(), p: r(), a: r() * 180})); })();

const Ice: React.FC<{x: number; y: number; s: number; r: number; o?: number}> = ({x, y, s, r, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <path d="M-62 -34Q-62 -46 -50 -50L4 -66Q12 -68 20 -64L58 -42Q66 -36 66 -26V28Q66 38 56 43L6 64Q-2 67 -10 63L-54 40Q-62 36 -62 26Z" fill="#dff1ff" fillOpacity={0.62} stroke="#8fb6d8" strokeWidth={4} strokeOpacity={0.75} />
    <path d="M-62 -34Q-62 -46 -50 -50L4 -66Q12 -68 20 -64L58 -42Q66 -36 60 -30L6 -10Q0 -8 -6 -11Z" fill="#fff" opacity={0.75} /><path d="M2 -8L64 -32V28Q66 38 56 43L2 66Z" fill="#7fb0d8" opacity={0.42} />
    <path d="M-52 -26L-8 -4V50M8 -2V52M14 -8L56 -24" stroke="#fff" strokeWidth={5} opacity={0.8} fill="none" strokeLinecap="round" /><path d="M-50 -6V20" stroke="#fff" strokeWidth={9} opacity={0.95} strokeLinecap="round" /><circle cx={34} cy={14} r={6} fill="#fff" opacity={0.8} /><circle cx={24} cy={32} r={3.5} fill="#fff" opacity={0.8} />
  </g>
);
const Rose: React.FC<{x: number; y: number; s: number; r: number}> = ({x, y, s, r}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r})`}>{[[96, '#f58aa6', 7], [76, '#ee6a8d', 6], [56, '#e14c76', 5], [36, '#c9345f', 4]].map(([R, c, n], i) => <g key={i} transform={`rotate(${i * 27})`}>{Array.from({length: n as number}, (_, k) => <path key={k} transform={`rotate(${(k * 360) / (n as number)})`} d={`M0 0C${-(R as number) * 0.7} ${-(R as number) * 0.3} ${-(R as number) * 0.62} ${-(R as number)} 0 ${-(R as number)}C${(R as number) * 0.62} ${-(R as number)} ${(R as number) * 0.7} ${-(R as number) * 0.3} 0 0Z`} fill={c as string} stroke="#fff" strokeOpacity={0.25} strokeWidth={3} />)}</g>)}<path d="M-14 4C-12 -16 14 -16 14 2C12 14 -4 12 -4 2" stroke="#8d1c42" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
);

export const M026RoseSyrupIce: React.FC = () => {
  const t = useT();
  // riak permukaan dicetus setiap ais (5 kali)
  const q = (t * 5 + 0.55) % 1, hit = Math.max(0, q - 0.12), amp = 5 + (q > 0.12 ? 24 * Math.exp(-hit * 6) : 0);
  const surf = (x: number) => SURF + amp * Math.sin(x / 42 + TAU * t * 5) * 0.6 + 4 * Math.sin(x / 80 - TAU * t * 2);
  let liq = ''; for (let x = -230; x <= 230; x += 10) liq += `${x > -230 ? 'L' : 'M'}${CX + x} ${surf(x).toFixed(1)}`;
  const inner = `M${CX - hw(TOP)} ${TOP}L${CX - hw(BOT) + 0} ${BOT - 66}Q${CX - hw(BOT)} ${BOT - 26} ${CX - hw(BOT) + 40} ${BOT - 26}H${CX + hw(BOT) - 40}Q${CX + hw(BOT)} ${BOT - 26} ${CX + hw(BOT)} ${BOT - 66}L${CX + hw(TOP)} ${TOP}Z`;
  return (
    <AbsoluteFill style={{background: '#ffd9df'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9e6" /><stop offset="1" stopColor="#ffb9c8" /></linearGradient>
          <linearGradient id="lq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9fb8" /><stop offset="0.45" stopColor="#f55c86" /><stop offset="1" stopColor="#b90f49" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a0a34" stopOpacity="0.5" /><stop offset="0.18" stopColor="#fff" stopOpacity="0.2" /><stop offset="0.5" stopColor="#fff" stopOpacity="0" /><stop offset="0.86" stopColor="#7a0a34" stopOpacity="0.05" /><stop offset="1" stopColor="#7a0a34" stopOpacity="0.55" /></linearGradient>
          <radialGradient id="dew" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#ff9cb4" stopOpacity="0.35" /></radialGradient>
          <linearGradient id="caus" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff5c88" stopOpacity="0.55" /><stop offset="1" stopColor="#ff5c88" stopOpacity="0" /></linearGradient>
          <clipPath id="g"><path d={inner} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={CX} cy={560} r={520} fill="#fff" opacity={0.35} /><circle cx={CX} cy={560} r={410 + 8 * wave(t, 1)} fill="#fff" opacity={0.35} />
        <path d="M0 880H1920V1080H0Z" fill="#ff9db3" /><path d="M0 880H1920" stroke="#fff" strokeWidth={5} opacity={0.6} />
        {/* bayang + kaustik merah */}
        <path d={`M${CX - 150} ${BOT - 8}L${CX + 190} ${BOT - 14}L${CX + 860 + 14 * wave(t, 2)} ${BOT + 76}L${CX + 340} ${BOT + 110}Z`} fill="url(#caus)" /><path d={`M${CX + 40} ${BOT}Q${CX + 380} ${BOT + 6 + 14 * wave(t, 3)} ${CX + 660} ${BOT + 64}Q${CX + 400} ${BOT + 40} ${CX + 40} ${BOT}Z`} fill="#fff" opacity={0.6} />
        <ellipse cx={CX} cy={BOT} rx={210} ry={22} fill="#a51545" opacity={0.45} />
        <Rose x={330} y={940} s={1.05} r={wave(t, 1) * 5} /><Rose x={190} y={1020} s={0.7} r={30 + wave(t, 1, 0.3) * 5} /><path d="M420 990C470 950 540 966 560 1004C510 1030 450 1026 420 990Z" fill="#4f9a62" /><path d="M424 991C470 984 520 990 556 1003" stroke="#b8e4b0" strokeWidth={4} fill="none" />
        {/* ais jatuh di belakang bibir */}
        <path d={inner} fill="#fff" opacity={0.28} />
        <g clipPath="url(#g)">
          <path d={`${liq}V${BOT}H${CX - 230}Z`} fill="url(#lq)" />
          {/* sirap pekat berpusar */}
          {[0, 1, 2, 3].map((k) => { let a = '', b = ''; for (let i = 0; i <= 40; i++) { const u = i / 40, y = BOT - 30 - u * 520, w = (0.3 + 0.7 * Math.sin(Math.PI * u)) * 150, ph = TAU * (u * 1.5 - t * 2 + k / 4), th = 26 * (1 - u) * (0.6 + 0.4 * Math.cos(ph)); a += `${i ? 'L' : 'M'}${(CX + w * Math.sin(ph) - th).toFixed(1)} ${y.toFixed(1)}`; b = `L${(CX + w * Math.sin(ph) + th).toFixed(1)} ${y.toFixed(1)}` + b; } return <path key={k} d={a + b + 'Z'} fill={k % 2 ? '#8e0537' : '#ffb3c6'} opacity={k % 2 ? 0.5 : 0.4} />; })}
          {SEL.map((s, i) => { const y = 520 + ((s.y + t * (i % 2 ? 1 : -1) + 2) % 1) * 410, f = Math.sin(Math.PI * ((y - 520) / 410)); return <ellipse key={i} cx={CX + s.x + 16 * wave(t, 2, s.p)} cy={y} rx={8 * f} ry={5 * f} transform={`rotate(${s.a} ${CX + s.x} ${y})`} fill="#4b0a24" opacity={0.75} />; })}
          {BUB.map((b, i) => { const u = (t * b.k + b.p) % 1; return <circle key={i} cx={CX + b.x * (1 - 0.1 * u) + 10 * Math.sin(TAU * (u * 2 + b.w))} cy={BOT - 40 - u * (BOT - SURF - 60)} r={b.s * Math.min(1, u * 6, (1 - u) * 8)} fill="none" stroke="#fff" strokeWidth={2.6} opacity={0.75} />; })}
          <path d={liq} stroke="#ffe3ea" strokeWidth={10} fill="none" opacity={0.9} />
        </g>
        {/* ais */}
        {ICE.map((c, i) => {
          const u = (((t - c.p) % 1) + 1.11) % 1; let y: number, s = c.s, r = c.r, x = CX + c.x;
          if (u < 0.09) { const v = u / 0.09; y = -110 + (SURF + 70) * v * v; r += (1 - v) * 130; } else { const v = (u - 0.09) / 0.91, dep = 250 * Math.exp(-v * 7) * Math.sin(Math.min(1, v * 9) * Math.PI / 2 + v * 14) ; y = SURF - 40 + (dep + 40 * smooth(v * 10)) + 12 + 8 * wave(t, 5, i * 0.2) * smooth(v * 4); s *= 1 - smooth((v - 0.35) / 0.65) * 0.999; r += 14 * Math.sin(v * 16) * Math.exp(-v * 2.4) + 5 * wave(t, 2, i * 0.3) * smooth(v * 4); x += 14 * Math.sin(v * 7) * Math.exp(-v * 2); }
          return <Ice key={i} x={x} y={y} s={s * 0.98} r={r} />;
        })}
        {/* percikan */}
        {q > 0.12 && q < 0.6 && Array.from({length: 9}, (_, i) => { const v = hit / 0.48, k = Math.floor(t * 5 + 0.55), c = ICE[((k % 5) + 5) % 5], a = -Math.PI / 2 + (i - 4) * 0.24; return <circle key={i} cx={CX + c.x * 0.8 + Math.cos(a) * 250 * v} cy={SURF + Math.sin(a) * (230 + (i % 3) * 50) * v + 380 * v * v} r={(11 - (i % 3) * 2.4) * (1 - v)} fill="#f55c86" stroke="#fff" strokeWidth={2.5} />; })}
        {/* kaca */}
        <path d={inner} fill="url(#sh)" /><path d={`M${CX - hw(TOP) - 13} ${TOP - 6}L${CX - hw(BOT) - 13} ${BOT - 50}Q${CX - hw(BOT) - 12} ${BOT} ${CX - hw(BOT) + 36} ${BOT}H${CX + hw(BOT) - 36}Q${CX + hw(BOT) + 12} ${BOT} ${CX + hw(BOT) + 13} ${BOT - 50}L${CX + hw(TOP) + 13} ${TOP - 6}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" opacity={0.95} />
        <path d={`M${CX - 172} 300L${CX - 138} 800`} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.65} /><path d={`M${CX - 128} 310L${CX - 112} 560`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} /><path d={`M${CX + 172} 400L${CX + 152} 740`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
        {DEW.map((d, i) => { const y = 420 + d.y * 470; return <ellipse key={i} cx={CX + d.x * (hw(y) - 4)} cy={y} rx={d.s} ry={d.s * 1.2} fill="url(#dew)" opacity={0.85} />; })}
        {/* titis embun menggelincir */}
        {[[-0.62, 0.1], [0.5, 0.55]].map(([k, p], i) => { const u = (t + p) % 1, y = 440 + smooth(u) * 430, s = Math.sin(Math.PI * u); return <g key={i}><path d={`M${CX + k * hw(y)} ${y - 90 * s}V${y}`} stroke="#fff" strokeWidth={6 * s} opacity={0.4} strokeLinecap="round" /><ellipse cx={CX + k * hw(y)} cy={y} rx={11 * s} ry={15 * s} fill="url(#dew)" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
