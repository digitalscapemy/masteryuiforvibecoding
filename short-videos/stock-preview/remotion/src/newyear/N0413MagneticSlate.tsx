import React from 'react';
import {useT, wave} from '../lib';
import {along, dig, ez, fr, LG, lerp, P2, RG, Svg} from './N0401Kit';

/** Papan magnet: gelangsar lalu memadam serbuk besi, pen merah menulis 2027 → padam → 2028. */
const B = {x: 470, y: 190, w: 980, h: 540};
const mk = (s: string) => [...s].map((c, i) => dig('R', c, 560 + i * 214, 300, 150, 300));
const A7 = mk('2027'), A8 = mk('2028'), P7 = A7.map((d) => along(d, 60)), P8 = A8.map((d) => along(d, 60));
export const N0413MagneticSlate: React.FC = () => {
  const t = fr(useT() + 0.55);
  const w7 = ez(t, 0.9, 1) , e1 = ez(t, 0.08, 0.2), w8 = ez(t, 0.22, 0.48), e2 = ez(t, 0.8, 0.89);
  const sweep = e1 * (1 - ez(t, 0.2, 0.26)) + e2 * (1 - ez(t, 0.9, 0.96)), sx = B.x + B.w * sweep;
  const pr = (k: number, i: number) => Math.min(1, Math.max(0, k * 4 - i));
  const ink = (D: string[], k: number, from: number) => <g clipPath={from > 0 ? 'url(#er)' : undefined}>{D.map((d, i) => { const u = pr(k, i); return u > 0 && <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength={1} strokeDasharray={`${u} 2`} stroke="#39415a" strokeWidth={34} /><path d={d} pathLength={1} strokeDasharray={`${u} 2`} stroke="#1d2235" strokeWidth={22} /></g>; })}</g>;
  const wr = t < 0.5 ? w8 : w7, on = (w8 > 0 && w8 < 1) || (w7 > 0 && w7 < 1), q = Math.min(3, Math.floor(wr * 4)), pt: P2 = (t < 0.5 ? P8 : P7)[q][Math.min(59, Math.floor((wr * 4 - q) * 60))];
  const k = on ? 1 : 0, home: P2 = [1570, 300], near = Math.max(hN(t, 0.2, 0.22, 0.48, 0.52), hN(t, 0.88, 0.9, 0.995, 1.03), t < 0.03 ? 1 - ez(t, 0, 0.03) : 0);
  const tgt: P2 = k ? pt : t > 0.47 && t < 0.6 ? P8[3][59] : t < 0.05 ? P7[3][59] : t < 0.5 ? P8[0][0] : P7[0][0], px = lerp(home[0], tgt[0], near), py = lerp(home[1], tgt[1], near) - 70 * Math.sin(Math.PI * near) * (k ? 0 : 1);
  return (
    <Svg bg="#e8c892">
      <defs><LG i="wd" s={['#edd2a2', '#dcb67c']} v={[0, 0, 1, 1]} /><LG i="rd" s={['#ff5b4f', '#d62a2a']} v={[0, 0, 1, 1]} /><LG i="sc" s={['#dfe5e4', '#c5cecd']} v={[0, 0, 1, 1]} /><LG i="ye" s={['#ffd95a', '#f0a91c']} /><pattern id="hx" width={18} height={31.2} patternUnits="userSpaceOnUse"><path d="M9 0L18 5.2V15.6L9 20.8L0 15.6V5.2ZM9 20.8V31.2" fill="none" stroke="#9aa8a7" strokeWidth={1.6} /></pattern><RG i="sh" s={['#5a3b12/0.5', '#5a3b12/0']} />
        <clipPath id="er"><rect x={sx} y={B.y} width={B.w} height={B.h} /></clipPath></defs>
      <rect width={1920} height={1080} fill="url(#wd)" />{[180, 360, 540, 720, 900].map((y, i) => <g key={y}><path d={`M0 ${y}H1920`} stroke="#b98d52" strokeWidth={5} /><path d={`M0 ${y - 90}Q700 ${y - 120 + i * 9} 1920 ${y - 84}`} stroke="#c99e63" strokeWidth={3} fill="none" opacity={0.6} /></g>)}
      <rect x={370} y={110} width={1210} height={880} rx={110} fill="#5a3b12" opacity={0.35} transform="translate(22 30)" /><rect x={370} y={110} width={1210} height={880} rx={110} fill="url(#rd)" /><rect x={392} y={130} width={1166} height={836} rx={94} fill="none" stroke="#ff938a" strokeWidth={8} opacity={0.6} />
      <rect x={B.x - 24} y={B.y - 24} width={B.w + 48} height={B.h + 48} rx={34} fill="#a81c20" /><rect x={B.x} y={B.y} width={B.w} height={B.h} rx={18} fill="url(#sc)" /><rect x={B.x} y={B.y} width={B.w} height={B.h} rx={18} fill="url(#hx)" />
      {t < 0.21 && ink(A7, 1, e1)}{t >= 0.21 && t < 0.895 && ink(A8, w8, t > 0.79 ? e2 : 0)}{t >= 0.895 && ink(A7, w7, 0)}
      <path d={`M${B.x} ${B.y + 18}Q${B.x} ${B.y} ${B.x + 18} ${B.y}H${B.x + 520}L${B.x + 130} ${B.y + B.h}H${B.x}Z`} fill="#fff" opacity={0.18} />
      <rect x={B.x - 10} y={800} width={B.w + 20} height={30} rx={15} fill="#8f1519" /><g transform={`translate(${Math.min(sx, B.x + B.w - 40) + 20} 815)`}><rect x={-6} y={-620} width={12} height={606} fill="#7d8a89" opacity={sweep > 0.002 && sweep < 0.998 ? 0.35 : 0} /><rect x={-58} y={-42} width={116} height={84} rx={28} fill="#6b1013" opacity={0.5} transform="translate(5 9)" /><rect x={-58} y={-42} width={116} height={84} rx={28} fill="url(#ye)" />{[-22, 0, 22].map((x) => <path key={x} d={`M${x} -20V20`} stroke="#c9820b" strokeWidth={8} strokeLinecap="round" />)}</g>
      {[[560, 915, 0], [960, 915, 1], [1360, 915, 2]].map(([x, y, s]) => <g key={s} transform={`translate(${x} ${y}) rotate(${6 * wave(t, 1, s / 3)})`} fill={['#3fb1e8', '#ffd23f', '#58c46a'][s]} stroke="#00000033" strokeWidth={4}>{s === 0 ? <circle r={34} /> : s === 1 ? <path d="M0 -40L11 -12L40 -10L18 9L25 38L0 22L-25 38L-18 9L-40 -10L-11 -12Z" /> : <rect x={-31} y={-31} width={62} height={62} rx={10} />}</g>)}
      <path d={`M1560 760Q1690 ${700 + 30 * wave(t, 1)} ${px + 150} ${py - 190}`} stroke="#3fb1e8" strokeWidth={10} fill="none" /><g transform={`translate(${px} ${py}) rotate(38)`}><ellipse cx={30} cy={40} rx={40} ry={18} fill="url(#sh)" /><path d="M0 0L-15 -46H15Z" fill="#2b2f40" /><rect x={-24} y={-250} width={48} height={208} rx={18} fill="#3fb1e8" /><rect x={-24} y={-110} width={48} height={26} fill="#1f84b8" /><rect x={-13} y={-236} width={10} height={180} rx={5} fill="#b6e6ff" opacity={0.8} /></g>
    </Svg>
  );
};
const hN = (t: number, a: number, b: number, c: number, d: number) => ez(t, a, b) * (1 - ez(t, c, d));
