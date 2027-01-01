import React from 'react';
import {H, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
/** Riso: tangki dari belakang, palang hos titis, jalur gelap memanjang menuju penonton. */
const G2 = '#2f8f5b', B2 = '#6b3a1c', P = '#f3ead6', HX = R(21, (i) => (i - 10) * 84), HY = 560;
export const G0683DribbleBar: React.FC = () => {
  const t = useT();
  const px = (x: number, u: number) => 960 + x * (1 + 1.75 * u), py = (u: number) => HY + 530 * u ** 1.25;
  return (
    <Sv bg={P}>
      <defs><pattern id="h1" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6" cy="6" r="3.1" fill={G2} /></pattern><pattern id="h2" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)"><circle cx="6" cy="6" r="3.6" fill={B2} /></pattern><pattern id="h3" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><circle cx="6" cy="6" r="4.9" fill={G2} /></pattern></defs>
      <circle cx={1480} cy={230} r={130} fill={B2} opacity={0.85} /><circle cx={1486} cy={226} r={130} fill="url(#h1)" />
      <path d={wl(-10, W + 10, 40, (x) => 470 - 40 * Math.abs(Math.sin(x / 210)) - 20 * Math.sin(x / 90)) + 'V600H-10Z'} fill="url(#h1)" /><path d={wl(-10, W + 10, 40, (x) => 530 - 18 * Math.abs(Math.sin(x / 150 + 1))) + 'V600H-10Z'} fill="url(#h3)" />
      <rect y={HY} width={W} height={540} fill={G2} />
      {/* barisan rumput antara jalur */}
      {HX.map((x, i) => <g key={i}>{R(13, (j) => { const u = ((j + fr(t * 4)) / 11), k = 1 + 1.75 * u, X = px(x + 42, u), Y = py(u), s = 3 * wave(t, 3, i * 0.13 + u); return <path key={j} d={`M${X} ${Y}l${(-13 + s) * k} ${-22 * k}l${9 * k} ${12 * k}l${(4 + s) * k} ${-30 * k}l${6 * k} ${28 * k}l${(13 + s) * k} ${-16 * k}z`} fill={j % 2 === Math.floor(t * 4) % 2 ? P : P} opacity={0.9 * Math.min(1, u * 9)} />; })}</g>)}
      {/* jalur cecair */}
      {HX.map((x, i) => <g key={i}><path d={`M${px(x - 7, 0)} ${HY}L${px(x - 15, 1.02)} ${py(1.02)}H${px(x + 15, 1.02)}L${px(x + 7, 0)} ${HY}Z`} fill={B2} />{R(8, (j) => { const u = (j + fr(t * 4)) / 8, k = 1 + 1.75 * u; return <path key={j} d={`M${px(x - 7, u)} ${py(u)}q${7 * k} ${7 * k} ${14 * k} 0`} stroke={P} strokeWidth={3 * k} fill="none" opacity={0.6 * Math.min(1, u * 8)} strokeLinecap="round" />; })}</g>)}
      {/* tangki belakang */}
      <path d="M700 470V300Q700 150 960 150Q1220 150 1220 300V470Q1220 500 1190 500H730Q700 500 700 470Z" fill={G2} transform="translate(9 7)" opacity={0.55} /><path d="M700 470V300Q700 150 960 150Q1220 150 1220 300V470Q1220 500 1190 500H730Q700 500 700 470Z" fill={P} stroke={B2} strokeWidth={11} /><path d="M1030 158Q1206 176 1206 300V486H1090Q1130 320 1030 158Z" fill="url(#h2)" /><circle cx={960} cy={320} r={100} fill={P} stroke={B2} strokeWidth={10} /><circle cx={960} cy={320} r={72} fill="none" stroke={B2} strokeWidth={7} />{R(8, (i) => <circle key={i} cx={960 + Math.cos(i * 0.785) * 86} cy={320 + Math.sin(i * 0.785) * 86} r={6} fill={B2} />)}<path d="M960 262V378M902 320H1018" stroke={B2} strokeWidth={10} strokeLinecap="round" fill="none" transform={`rotate(${16 * wave(t, 2)} 960 320)`} />
      {[[740, 236], [1180, 236]].map(([x, y], i) => <rect key={i} x={x - 20} y={y} width={40} height={26} rx={9} fill={Math.floor(t * 20 + i) % 2 ? B2 : G2} />)}
      {[650, 1270].map((x, i) => <g key={i}><rect x={x - 54} y={374} width={108} height={220} rx={36} fill={B2} />{R(7, (k) => <path key={k} d={`M${x - 48} ${384 + fr((k + t * 14) / 7) * 196}l48 14l48 -14`} stroke={P} strokeWidth={6} fill="none" />)}</g>)}
      {/* palang + hos */}
      <path d="M50 444H1870" stroke={B2} strokeWidth={28} strokeLinecap="round" /><path d="M50 438H1870" stroke={P} strokeWidth={6} /><path d="M60 444L640 360M1860 444L1280 360" stroke={B2} strokeWidth={11} />{[500, 1420].map((x) => <g key={x}><rect x={x - 48} y={396} width={96} height={64} rx={14} fill={G2} stroke={B2} strokeWidth={9} /><circle cx={x} cy={428} r={15} fill={P} /></g>)}
      {HX.map((x, i) => { const s = 7 * wave(t, 2, i * 0.09), X = 960 + x; return <g key={i} fill="none" strokeLinecap="round"><path d={`M${X} 452C${X} 500 ${X + s} 520 ${X} ${HY + 8}`} stroke={B2} strokeWidth={17} /><path d={`M${X - 3} 456C${X - 3} 500 ${X + s - 3} 520 ${X - 3} ${HY - 4}`} stroke={P} strokeWidth={4} opacity={0.7} /><path d={`M${X} ${HY + 4}v22`} stroke={B2} strokeWidth={11} strokeDasharray="12 7" strokeDashoffset={-t * 19 * 16} /></g>; })}
      <rect width={W} height={H} fill="url(#h1)" opacity={0.07} />
    </Sv>
  );
};
