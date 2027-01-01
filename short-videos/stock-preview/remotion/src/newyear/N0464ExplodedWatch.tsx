import React from 'react';
import {TAU, useT} from '../lib';
import {ez, fr, LG, lerp, Svg} from './N0401Kit';

/** Jam terurai isometrik: 9 lapisan bulat pada satu paksi condong; jarak mengembang dan menutup; gear berpusing ikut nisbah. */
const gear = (n: number, r: number, h: number) => Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, s = TAU / n, p = (q: number, R: number) => `${(R * Math.cos(a + q * s)).toFixed(1)} ${(R * Math.sin(a + q * s)).toFixed(1)}`; return `${i ? 'L' : 'M'}${p(0, r)}L${p(0.15, r + h)}L${p(0.4, r + h)}L${p(0.55, r)}`; }).join('') + 'Z';
const G1 = gear(36, 96, 10), G2 = gear(24, 58, 9), G3 = gear(30, 74, 9), G4 = gear(15, 34, 8);
export const N0464ExplodedWatch: React.FC = () => {
  const t = fr(useT() + 0.5), o = 0.1 + 0.9 * (ez(t, 0.04, 0.4) - ez(t, 0.66, 0.98)), R = 250;
  const at = (k: number) => `translate(${1010 + (k - 4) * 158 * o} ${560 - (k - 4) * 62 * o}) matrix(0.5 0.28 0 1 0 0)`;
  const disc = (r: number, c: string, e: string, th = 14) => <>{Array.from({length: 6}, (_, i) => <circle key={i} r={r} cx={-(6 - i) * th * 0.34} cy={(6 - i) * th * 0.03} fill={e} />)}<circle r={r} fill={c} /></>;
  const cog = (d: string, x: number, y: number, a: number, c: string, r: number) => <g transform={`translate(${x} ${y})`}><path d={d} fill="#3a2a12" transform={`translate(-5 3) rotate(${a})`} /><g transform={`rotate(${a})`}><path d={d} fill={c} stroke="#6b4a14" strokeWidth={2} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={r * 0.55 * Math.cos((i * TAU) / 4)} cy={r * 0.55 * Math.sin((i * TAU) / 4)} r={r * 0.22} fill="#dfe4ea" stroke="#6b4a14" strokeWidth={2} />)}</g><circle r={r * 0.18} fill="#d8344a" stroke="#fff" strokeWidth={2} /></g>;
  const L: React.ReactNode[] = [
    <g key={0}>{disc(R + 22, 'url(#st)', '#6b7480', 22)}<circle r={R - 30} fill="none" stroke="#8a949f" strokeWidth={5} />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={(R - 6) * Math.cos((a * TAU) / 360)} cy={(R - 6) * Math.sin((a * TAU) / 360)} r={10} fill="#5d6671" />)}</g>,
    <g key={1}>{disc(R - 12, 'url(#br)', '#8a6420', 10)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M${-220 + i * 44} ${-Math.sqrt(238 ** 2 - (-220 + i * 44) ** 2)}V${Math.sqrt(238 ** 2 - (-220 + i * 44) ** 2)}`} stroke="#fff3c9" strokeWidth={12} opacity={0.3} />)}{[[-90, -60], [80, 90], [60, -120], [-70, 120]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={15} fill="#d8344a" stroke="#fff" strokeWidth={3} />)}</g>,
    <g key={2}><circle r={104} cx={-96} cy={64} fill="#4a5460" /><circle r={104} cx={-90} cy={60} fill="url(#st)" />{[90, 74, 58, 42, 28].map((r, i) => <circle key={r} cx={-90} cy={60} r={r * (0.94 + 0.06 * Math.sin(TAU * 2 * t + i))} fill="none" stroke="#3f5d8a" strokeWidth={5} />)}<circle cx={-90} cy={60} r={16} fill="#d9a840" /></g>,
    <g key={3}>{cog(G1, -60, -30, 360 * t, '#e3b64e', 96)}{cog(G2, 92, -86, -540 * t, '#f0cf7a', 58)}{cog(G3, 74, 76, -720 * t + 6, '#d9a840', 74)}{cog(G4, -66, 118, -864 * t, '#f0cf7a', 34)}</g>,
    <g key={4}><path d={`M${-R + 30} -40Q-120 -190 40 -${R - 30}Q150 -180 90 -100Q0 -40 -40 60Q-60 190 -150 170Q-240 90 ${-R + 30} -40Z`} fill="#6b7480" transform="translate(-6 4)" /><path d={`M${-R + 30} -40Q-120 -190 40 -${R - 30}Q150 -180 90 -100Q0 -40 -40 60Q-60 190 -150 170Q-240 90 ${-R + 30} -40Z`} fill="url(#st)" />{[[-150, 20], [20, -150], [-120, 130]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r={15} fill="#3f6fd0" /><path d={`M${x - 10} ${y}h20`} stroke="#fff" strokeWidth={4} /></g>)}<g transform="translate(116 60)"><circle r={88} fill="none" stroke="#e3b64e" strokeWidth={15} /><g transform={`rotate(${70 * Math.sin(TAU * 8 * t)})`}><path d="M-84 0H84M0 -84V84" stroke="#e3b64e" strokeWidth={10} /></g><circle r={11} fill="#d8344a" /></g></g>,
    <g key={5}>{disc(R - 8, 'url(#di)', '#c9ced6', 8)}{Array.from({length: 12}, (_, i) => <path key={i} d={`M0 ${-R + 26}V${-R + (i % 3 ? 58 : 76)}`} stroke="#22304a" strokeWidth={i % 3 ? 8 : 15} transform={`rotate(${i * 30})`} />)}{Array.from({length: 60}, (_, i) => <path key={i} d={`M0 ${-R + 14}v8`} stroke="#22304a" strokeWidth={2.5} transform={`rotate(${i * 6})`} />)}<circle cy={100} r={54} fill="none" stroke="#9aa6b6" strokeWidth={3} /><circle r={9} fill="#22304a" /></g>,
    <g key={6}>{[[-50, 118, 14, '#22304a'], [60, 178, 10, '#22304a']].map(([a, l, w, c]) => <path key={a} d={`M${-w} 30L${-(w as number) * 0.4} ${-l}H${(w as number) * 0.4}L${w} 30Z`} fill={c as string} transform={`rotate(${a})`} />)}<path d="M-3 60L-1.5 -200H1.5L3 60Z" fill="#d8344a" transform={`rotate(${360 * t})`} /><circle r={16} fill="#22304a" /><circle r={6} fill="#d8344a" /></g>,
    <g key={7}><circle r={R + 4} fill="none" stroke="#8a6420" strokeWidth={34} transform="translate(-9 1)" /><circle r={R + 4} fill="none" stroke="url(#br)" strokeWidth={34} /><circle r={R + 4} fill="none" stroke="#fff3c9" strokeWidth={4} opacity={0.8} /></g>,
    <g key={8}><circle r={R - 2} fill="#cfe8f6" opacity={0.3} /><circle r={R - 2} fill="none" stroke="#ffffff" strokeWidth={9} opacity={0.9} /><path d="M-170 -130L-60 -220L120 130L40 210Z" fill="#fff" opacity={0.3} /></g>];
  return (
    <Svg bg="#e9edf2">
      <defs><LG i="bg" s={['#f7f9fb', '#dde3ea@0.6', '#c4cdd8']} v={[0, 0, 1, 1]} /><LG i="st" s={['#f2f5f8', '#aeb8c3@0.5', '#dfe5eb']} v={[0, 0, 1, 1]} /><LG i="br" s={['#fbe6a8', '#d9a840@0.5', '#f2cf7c']} v={[0, 0, 1, 1]} /><LG i="di" s={['#ffffff', '#e9edf3']} v={[0, 0, 1, 1]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <ellipse key={k} cx={1010 + (k - 4) * 158 * o + 30} cy={920 - (k - 4) * 62 * o * 0.35} rx={150} ry={26} fill="#4a5a70" opacity={0.1} />)}
      <path d={`M${1010 - 4.9 * 158 * o} ${560 + 4.9 * 62 * o}L${1010 + 4.9 * 158 * o} ${560 - 4.9 * 62 * o}`} stroke="#d8344a" strokeWidth={4} strokeDasharray="16 12" opacity={Math.max(0, o - 0.12)} />
      {L.map((e, k) => <g key={k} transform={at(k)}>{e}</g>)}{0 * lerp(0, 1, 0)}
    </Svg>
  );
};
