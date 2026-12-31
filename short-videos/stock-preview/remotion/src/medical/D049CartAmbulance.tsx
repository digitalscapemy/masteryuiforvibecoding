import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const L = <T,>(n: number, seed: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const mix = (a: string, b: string, k: number) => { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
/** Palang tumpul: pusat x,y, separuh lebar r, separuh tebal w. */
const plus = (x: number, y: number, r: number, w = r * 0.36) => `M${x - w} ${y - r}h${2 * w}v${r - w}h${r - w}v${2 * w}h${w - r}v${r - w}h${-2 * w}v${w - r}h${w - r}v${-2 * w}h${r - w}z`;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Lukisan krayon: basikal roda tiga ambulans di jalan kampung sawah; pedal dan roda berputar bersama rantai. */
const wob = (seed: number, pts: [number, number][], j: number) => { const r = mulberry32(seed); return pts.map((p) => [p[0] + (r() - 0.5) * j, p[1] + (r() - 0.5) * j] as [number, number]); };
const SC = (seed: number, x0: number, y0: number, x1: number, y1: number, n: number, sl: number) => L(n, seed, (r) => { const y = y0 + r() * (y1 - y0), x = x0 + r() * (x1 - x0), l = 30 + r() * 90; return `M${x.toFixed(0)} ${y.toFixed(0)}l${(l * Math.cos(sl)).toFixed(0)} ${(l * Math.sin(sl) + r() * 6).toFixed(0)}`; }).join('');
const SKY = SC(1, 0, 0, W, 560, 330, -0.12), GR1 = SC(3, 0, 610, W, 800, 260, 0.05), RD = SC(5, 0, 846, W, 1075, 230, 0.03);
export const D049CartAmbulance: React.FC = () => {
  const t = useT(), a = t * 360 * 5, s1 = mod(t) * W, bob = 3 * wave(t, 10), K = '#3a3350', fr = Math.floor(t * 40 + 0.001) % 2;
  const Cr: React.FC<{p: [number, number][]; c: string; id: number; close?: boolean}> = ({p, c, id, close = true}) => <g><path d={P(wob(id, p, 5))} fill={c} stroke={c} strokeWidth={5} strokeLinejoin="round" /><path d={(close ? P(wob(id + 40 + fr, p, 7)) : 'M' + wob(id + 40 + fr, p, 7).map((q) => q.join(' ')).join('L'))} fill="none" stroke={K} strokeWidth={5} strokeLinejoin="round" opacity={0.85} /></g>;
  const Wh: React.FC<{x: number; r: number; k: number}> = ({x, r, k}) => <g transform={`translate(${x} ${-r})`}><circle r={r - 5} fill="none" stroke={K} strokeWidth={13} /><circle r={r + 2} fill="none" stroke="#6b5f88" strokeWidth={4} strokeDasharray="22 7" /><g transform={`rotate(${a * k})`}>{N(12).map((i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0 0V${-r + 10}`} stroke="#8f86a8" strokeWidth={3} />)}<circle cy={-r * 0.55} r={9} fill="#ffc93c" /></g><circle r={12} fill="#e8604c" /></g>;
  const px = -30, py = -118, q = (a * 0.0174533), fx = px + 46 * Math.cos(q), fy = py + 46 * Math.sin(q);
  return (
    <Sv bg="#fbf6e8">
      <defs><pattern id="wx" width={260} height={260} patternUnits="userSpaceOnUse">{L(230, 9, (r, i) => <circle key={i} cx={r() * 260} cy={r() * 260} r={1 + r() * 2.4} fill="#fbf6e8" opacity={0.35 + r() * 0.35} />)}</pattern></defs>
      <rect width={W} height={600} fill="#bfe4ef" /><path d={SKY} stroke="#7fc4dd" strokeWidth={9} strokeLinecap="round" opacity={0.5} />
      <g transform="translate(1540 200)"><circle r={86} fill="#ffc93c" /><circle r={86} fill="none" stroke="#f49a2c" strokeWidth={8} strokeDasharray="40 9" transform={`rotate(${t * 49 * 7.347})`} />{N(12).map((i) => <path key={i} transform={`rotate(${i * 30 + t * 30})`} d="M0 -112V-150" stroke="#f49a2c" strokeWidth={13} strokeLinecap="round" />)}</g>
      {[[200, 150, 1], [1000, 110, 0.8], [1800, 230, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${mod(x / 2500 - t) * 2500 - 280} ${y}) scale(${s})`}><path d="M-150 30Q-170 -20 -110 -26Q-90 -80 -20 -60Q40 -90 70 -40Q140 -50 150 20Q100 44 -150 30Z" fill="#fff" stroke="#9fb8cc" strokeWidth={6} strokeLinejoin="round" /></g>)}
      <path d="M0 600L180 420L360 540L560 380L800 570L1040 440L1260 560L1500 400L1720 540L1920 460V640H0Z" fill="#8fb8a0" stroke="#5e8f7c" strokeWidth={7} strokeLinejoin="round" /><path d={L(60, 6, (r) => `M${r() * 1920} ${500 + r() * 90}l30 -34`).join('')} stroke="#5e8f7c" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
      <rect y={596} width={W} height={260} fill="#a8d468" /><path d={GR1} stroke="#6fae42" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${-s1} 0)`}>{[0, W].map((o) => <g key={o} transform={`translate(${o} 0)`}>
        {[[240, 0], [1240, 1]].map(([x, k]) => <g key={x} transform={`translate(${x} 700)`}><Cr id={x} p={[[-110, 0], [-110, -110], [110, -110], [110, 0]]} c={k ? '#f6b26b' : '#e8987a'} /><Cr id={x + 1} p={[[-150, -100], [-96, -196], [96, -196], [150, -100]]} c={k ? '#5b86b8' : '#b5573f'} /><Cr id={x + 2} p={[[-26, 0], [-26, -72], [26, -72], [26, 0]]} c="#7a4a34" /><Cr id={x + 3} p={[[50, -36], [50, -78], [90, -78], [90, -36]]} c="#ffe28a" /><path d="M-90 0V34M90 0V34M0 0V34" stroke={K} strokeWidth={9} /></g>)}
        {[620, 900, 1640].map((x, i) => <g key={x} transform={`translate(${x} 720) rotate(${2 * wave(t, 2, i / 3)})`}><path d="M0 0Q-14 -120 12 -250" stroke="#9a6b45" strokeWidth={19} fill="none" strokeLinecap="round" />{[-160, -120, -75, -30, 15].map((g, j) => <path key={j} transform={`translate(12 -250) rotate(${g + 4 * wave(t, 3, j / 5)})`} d="M0 0Q60 -44 128 8Q60 -8 0 12Z" fill="#4f9a48" stroke="#2f6b3a" strokeWidth={5} strokeLinejoin="round" />)}</g>)}
      </g>)}</g>
      <g transform={`translate(${-mod(t * 2) * W} 0)`}>{[0, W].map((o) => N(48).map((i) => <path key={`${o}${i}`} d={`M${o + i * 40} 856q${-6 + 5 * wave(t, 3, i / 12)} -30 ${-14 + 8 * wave(t, 3, i / 12)} -58M${o + i * 40} 856q2 -34 ${4 + 8 * wave(t, 3, i / 12)} -70M${o + i * 40} 856q10 -26 ${20 + 8 * wave(t, 3, i / 12)} -52`} stroke={i % 2 ? '#5ea83c' : '#88c44e'} strokeWidth={7} fill="none" strokeLinecap="round" />))}</g>
      <rect y={850} width={W} height={230} fill="#dcb482" /><path d={RD} stroke="#b98a58" strokeWidth={11} strokeLinecap="round" opacity={0.5} /><g transform={`translate(${-mod(t * 4) * W} 0)`}>{[0, W].map((o) => N(14).map((i) => <ellipse key={`${o}${i}`} cx={o + i * 137 + (i % 3) * 30} cy={960 + ((i * 41) % 90)} rx={15 + (i % 4) * 5} ry={9} fill="#a57848" />))}</g>
      <path d="M560 976Q900 1000 1330 974" stroke="#8a6540" strokeWidth={26} strokeLinecap="round" opacity={0.45} fill="none" />
      <g transform="translate(950 970)">
        <Wh x={330} r={98} k={1} /><Wh x={-250} r={98} k={1} />
        <g transform={`translate(0 ${bob})`}>
          <path d={`M330 -98L270 -300M270 -300L330 -330M290 -250L${px} ${py}M${px} ${py}L-60 -260M-60 -236L282 -262M${px} ${py}L-250 -98`} stroke="#2a8f7a" strokeWidth={17} strokeLinecap="round" fill="none" /><path d="M-110 -274Q-60 -292 -14 -268L-60 -254Z" fill={K} stroke={K} strokeWidth={8} strokeLinejoin="round" /><path d="M250 -300Q262 -330 334 -332" stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={318} cy={-272} r={21} fill="#ffe28a" stroke={K} strokeWidth={5} />
          <path d={`M${px} ${py - 28}L-250 -114M${px} ${py + 28}L-250 -82`} stroke={K} strokeWidth={5} strokeDasharray="11 6" strokeDashoffset={-t * 17 * 40} /><circle cx={px} cy={py} r={29} fill="none" stroke={K} strokeWidth={8} /><path d={`M${fx} ${fy}L${2 * px - fx} ${2 * py - fy}`} stroke={K} strokeWidth={10} /><path d={`M${fx - 24} ${fy}h48M${2 * px - fx - 24} ${2 * py - fy}h48`} stroke="#e8604c" strokeWidth={13} strokeLinecap="round" />
          <Cr id={11} p={[[-460, -170], [-460, -400], [-120, -400], [-150, -170]]} c="#fffdf6" /><Cr id={12} p={[[-490, -390], [-450, -450], [-130, -450], [-90, -390]]} c="#2fa183" /><Cr id={13} p={[[-460, -170], [-460, -214], [-144, -214], [-150, -170]]} c="#ffc93c" />
          <path d="M-400 -370H-260V-270H-400Z" fill="#bfe4ef" stroke={K} strokeWidth={5} /><path d="M-390 -280L-350 -360M-360 -280L-320 -360" stroke="#fff" strokeWidth={8} opacity={0.8} /><path d={plus(-196, -314, 40)} fill="#2fa183" stroke="#1d6b57" strokeWidth={4} />
          <path d={`M-440 -450V-520`} stroke={K} strokeWidth={7} /><path d={`M-440 -520Q-490 ${-530 + 12 * wave(t, 5)} -540 ${-514 + 14 * wave(t, 5, 0.8)}V${-474 + 14 * wave(t, 5, 0.8)}Q-490 ${-488 + 12 * wave(t, 5)} -440 -478Z`} fill="#e8604c" stroke={K} strokeWidth={5} strokeLinejoin="round" /><circle cx={-290} cy={-466} r={20} fill={mix('#3b86d6', '#c9ecff', 0.5 + 0.5 * wave(t, 10))} stroke={K} strokeWidth={5} />
        </g><path d={`M-250 -98L-300 -168`} stroke={K} strokeWidth={12} /><circle cx={-250} cy={-98} r={14} fill="#e8604c" />
      </g>
      <rect width={W} height={H} fill="url(#wx)" />
    </Sv>
  );
};
