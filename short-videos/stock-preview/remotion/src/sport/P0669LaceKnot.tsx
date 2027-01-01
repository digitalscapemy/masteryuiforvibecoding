import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, hold, lerp, mix, seq, Sv} from './P0601StartCorral';

type P = number[];
const smp = (p: P[], n: number) => { const o: P[] = []; for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * (p.length - 1), k = Math.min(p.length - 2, Math.floor(u)), f = u - k, g = (q: number) => p[clamp(q, 0, p.length - 1)], a = g(k - 1), b = g(k), c = g(k + 1), d = g(k + 2); o.push([0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * f + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * f * f + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * f * f * f))); } return o; };
// hujung kiri dan kanan: longgar -> riben
const LO = [[820, 430], [760, 470], [690, 540], [640, 640], [600, 740], [560, 850], [500, 950], [430, 1040]], LB = [[820, 430], [930, 480], [800, 440], [560, 350], [420, 440], [560, 570], [800, 510], [960, 500]];
const TL = [[960, 500], [880, 560], [800, 660], [760, 760], [700, 850], [640, 930], [600, 1000], [560, 1060]];
const mir = (a: P[]) => a.map(([x, y]) => [1920 - x, y]), m2 = (a: P[], b: P[], k: number) => a.map((q, i) => [lerp(q[0], b[i][0], k), lerp(q[1], b[i][1], k)]);
/** Tali kasut mengikat riben sendiri, makro atas lidah kasut. */
export const P0669LaceKnot: React.FC = () => {
  const t = fr(useT() + 0.45), k = ease(hold(t, 0.05, 0.38, 0.7, 0.97)), sway = (p: P[], d: number) => p.map(([x, y], i) => [x + 9 * d * Math.sin(TAU * (2 * t + i * 0.13)) * (i / 7), y + 7 * Math.sin(TAU * (t + i * 0.1)) * (i / 7)]);
  const Lace = ({p, w = 44, id}: {p: P[]; w?: number; id: string}) => { const q = smp(p, 74), d = 'M' + q.map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L'); return <g key={id} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#6b1f1b" strokeWidth={w + 6} opacity={0.3} transform="translate(8 14)" /><path d={d} stroke="#b9c0cc" strokeWidth={w} /><path d={d} stroke="#ffffff" strokeWidth={w - 9} /><path d={d} stroke="#dfe4ec" strokeWidth={w - 9} strokeDasharray="3 9" strokeLinecap="butt" /><path d={d} stroke="#ff8a73" strokeWidth={5} strokeDasharray="13 9" strokeLinecap="butt" /></g>; };
  const L = sway(m2(LO, LB, k), -1), R = sway(m2(mir(LO), mir(LB), k), 1), tl = sway(m2(TL.map(([x, y], i) => [lerp(820, x, 0) - i * 30, 430 + i * 20 + y * 0]), TL, k), -1);
  return (
    <Sv>
      <defs><G id="u" a={[0, 0, 1, 1]} s={[[0, '#ff8e78'], [0.5, '#f0604d'], [1, '#c83d33']]} /><G id="tg" s={[[0, '#e0503f'], [1, '#ff8c76']]} /><G id="v" r a={[0.5, 0.5, 0.72]} s={[[0.4, '#4a0f10', 0], [1, '#4a0f10', 0.5]]} /><pattern id="k" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><path d="M0 9Q4.5 2 9 9T18 9" stroke="#fff" strokeWidth={2} fill="none" opacity={0.2} /><circle cx={9} cy={15} r={2.4} fill="#7d1d1a" opacity={0.35} /></pattern></defs>
      <rect width={W} height={H} fill="url(#u)" /><rect width={W} height={H} fill="url(#k)" />
      <path d="M700 -20C690 120 720 320 790 470C850 560 1070 560 1130 470C1200 320 1230 120 1220 -20Z" fill="url(#tg)" /><path d="M700 -20C690 120 720 320 790 470C850 560 1070 560 1130 470C1200 320 1230 120 1220 -20" stroke="#7d1d1a" strokeWidth={10} fill="none" opacity={0.35} /><path d="M736 -20C728 120 756 300 818 440C870 510 1050 510 1102 440C1164 300 1192 120 1184 -20" stroke="#ffd2c6" strokeWidth={5} fill="none" strokeDasharray="17 11" />
      {/* lubang dan silang tali */}
      {[[-1, 655, 50], [1, 1265, 50], [-1, 672, 190], [1, 1248, 190], [-1, 712, 330], [1, 1208, 330]].map(([, x, y], i) => <g key={i}><circle cx={x + 3} cy={y + 5} r={33} fill="#5d1414" opacity={0.35} /><circle cx={x} cy={y} r={32} fill="#e7ecf3" /><circle cx={x - 4} cy={y - 5} r={27} fill="#fff" /><circle cx={x} cy={y} r={18} fill="#3b0d0e" /></g>)}
      {[[655, 50, 1248, 190], [1265, 50, 672, 190], [672, 190, 1208, 330], [1248, 190, 712, 330]].map(([a, b, c, d], i) => <Lace key={i} id={`x${i}`} p={[[a, b], [lerp(a, c, 0.33), lerp(b, d, 0.33) - 10], [lerp(a, c, 0.66), lerp(b, d, 0.66) + 10], [c, d]]} />)}
      <Lace id="a" p={[[712, 330], [760, 380], [800, 415], [820, 430]]} /><Lace id="b" p={[[1208, 330], [1160, 380], [1120, 415], [1100, 430]]} />
      <g opacity={clamp(k * 2.5 - 0.4)}><Lace id="c" p={tl} /><Lace id="d" p={mir(tl)} /></g>
      <Lace id="e" p={L} /><Lace id="f" p={R} />
      {/* hujung plastik */}
      {[tl, mir(tl)].map((q, i) => { const a = q[7], b = q[6], g = (Math.atan2(a[1] - b[1], a[0] - b[0]) * 180) / Math.PI; return <g key={i} transform={`translate(${a[0]} ${a[1]}) rotate(${g})`} opacity={clamp(k * 2.5 - 0.4)}><rect x={-10} y={-17} width={76} height={34} rx={14} fill={mix('#ffd34d', '#ffffff', 0.1)} /><rect x={-4} y={-11} width={64} height={9} rx={4} fill="#fff" opacity={0.7} /></g>; })}
      <g transform={`translate(960 492) scale(${ease(clamp(k * 1.6 - 0.5))})`}><path d="M-70 -44Q0 -66 70 -44Q92 0 70 46Q0 66 -70 46Q-92 0 -70 -44Z" fill="#6b1f1b" opacity={0.3} transform="translate(6 12)" /><path d="M-70 -44Q0 -66 70 -44Q92 0 70 46Q0 66 -70 46Q-92 0 -70 -44Z" fill="#fff" stroke="#b9c0cc" strokeWidth={4} />{seq(13, (i) => <path key={i} d={`M${-66 + i * 11} ${-45 - 6 * Math.sin((i / 12) * Math.PI)}V${46 + 6 * Math.sin((i / 12) * Math.PI)}`} stroke="#dfe4ec" strokeWidth={3} />)}<path d="M-78 2Q0 16 78 2" stroke="#ff8a73" strokeWidth={6} strokeDasharray="13 8" fill="none" /></g>
      <ellipse cx={500 + 260 * wave(t, 1)} cy={260} rx={620} ry={250} fill="#fff" opacity={0.06} /><rect width={W} height={H} fill="url(#v)" />
    </Sv>
  );
};
