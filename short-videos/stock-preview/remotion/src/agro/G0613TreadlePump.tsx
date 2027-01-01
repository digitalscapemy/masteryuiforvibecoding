import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** Line art biru: dua pedal buluh bergilir, omboh naik turun, air keluar ke alur sawah. */
const B = '#163a8c', L = '#7fa6e8';
export const G0613TreadlePump: React.FC = () => {
  const t = useT();
  const a = 7 * wave(t, 5), S = {fill: 'none', stroke: B, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const PX = 330, PY = 640; // engsel pedal kiri bawah
  const Ped = (s: number, dy: number, o: number) => { const an = (-15 + s * a) * (Math.PI / 180), e = [PX + Math.cos(an) * 700, PY + dy + Math.sin(an) * 700], m = [PX + Math.cos(an) * 430, PY + dy + Math.sin(an) * 430]; return {e, m, el: <g key={dy} opacity={o}><path d={`M${PX} ${PY + dy}L${e}`} stroke={B} strokeWidth={34} strokeLinecap="round" /><path d={`M${PX} ${PY + dy}L${e}`} stroke="#fff" strokeWidth={21} strokeLinecap="round" />{R(6, (i) => { const k = (i + 0.7) / 6.4, x = PX + Math.cos(an) * 700 * k, y = PY + dy + Math.sin(an) * 700 * k; return <path key={i} d={`M${x + 3} ${y - 15}L${x - 3} ${y + 15}`} {...S} strokeWidth={5} />; })}<rect x={-66} y={-44} width={132} height={22} rx={9} transform={`translate(${PX + Math.cos(an) * 610} ${PY + dy + Math.sin(an) * 610}) rotate(${-15 + s * a})`} fill="#fff" {...S} /></g>}; };
  const p1 = Ped(1, 0, 1), p2 = Ped(-1, -36, 1);
  const Cyl = (m: number[], x: number, k: number, o: number) => <g key={x}><path d={`M${m[0]} ${m[1]}V${740}`} stroke={B} strokeWidth={9} /><path d={`M${x - 44} 690V880H${x + 44}V690`} fill="#fff" {...S} /><path d={`M${x - 44} 690a44 12 0 0 0 88 0a44 12 0 0 0 -88 0`} fill="#fff" {...S} /><rect x={x - 37} y={764 + o * 34} width={74} height={20} rx={5} fill={B} /><path d={`M${x} ${764 + o * 34}V${m[1] + 12}`} stroke={B} strokeWidth={9} /><path d={wl(x - 40, x + 40, 12, (q) => 806 + o * 34 + 3 * Math.sin(TAU * (q / 40 + 5 * t))) + 'V876H' + (x - 40) + 'Z'} fill={L} opacity={0.45} /></g>;
  return (
    <Sv bg="#ffffff">
      <defs><G id="b" r c={['#ffffff', '#ffffff', '#e6eefb']} u="0.5 0.45 0.8" /></defs>
      <rect width={W} height={H} fill="url(#b)" />
      {/* bukit jauh + awan */}
      <path d="M0 560C160 480 280 540 420 500S760 420 920 500S1300 540 1480 480S1780 470 1920 520" {...S} strokeWidth={3.5} stroke={L} /><g transform={`translate(${20 * wave(t, 1)} 0)`}><path d="M1180 250q-10 -50 46 -50q20 -52 76 -32q48 -24 66 24q56 -4 48 58z" {...S} strokeWidth={4} stroke={L} /></g>
      {/* rangka buluh */}
      <path d="M560 900V250M1010 900V250M520 300H1050M540 330L1030 620M1030 330L540 620" {...S} strokeWidth={20} /><path d="M560 900V250M1010 900V250M520 300H1050M540 330L1030 620M1030 330L540 620" {...S} stroke="#fff" strokeWidth={9} />
      {[[560, 300], [1010, 300]].map(([x, y], i) => <path key={i} d={`M${x - 20} ${y - 18}l40 36m-40 -24l40 36m0 -48l-40 36`} {...S} strokeWidth={4} />)}
      {p2.el}{Cyl(p2.m, 728, 1, wave(t, 5) * 0.9)}{Cyl(p1.m, 818, 1, -wave(t, 5) * 0.9)}{p1.el}
      <path d={`M${PX - 46} 900V590M${PX + 40} 900V590M${PX - 64} 616H${PX + 60}`} {...S} strokeWidth={15} /><circle cx={PX} cy={PY - 16} r={13} fill="#fff" {...S} />
      {/* tali takal */}
      <path d={`M${p2.e[0] - 30} ${p2.e[1]}L${p2.e[0] - 40} 352M${p1.e[0] - 24} ${p1.e[1]}L${p1.e[0] + 10} 352`} {...S} strokeWidth={4} /><g transform={`translate(${(p1.e[0] + p2.e[0]) / 2 - 24} 340) rotate(${a * 9})`}><circle r={34} fill="#fff" {...S} /><path d="M0 -34V34M-34 0H34" {...S} strokeWidth={4} /><circle r={7} fill={B} /></g>
      {/* muncung + air */}
      <path d="M862 800H1060L1080 826V850H862" fill="#fff" {...S} />{[0, 1, 2].map((i) => <path key={i} d={`M1078 ${830 + i * 7}C1130 ${828 + i * 8} ${1150 - i * 6} 880 ${1156 - i * 8} 938`} {...S} stroke={i === 1 ? L : B} strokeWidth={6} strokeDasharray="46 18" strokeDashoffset={-t * 64 * 15} />)}
      {/* tanah, alur, padi */}
      <path d="M40 900H1120C1130 950 1180 972 1260 972H1900" {...S} /><path d={wl(1130, 1900, 60, (x) => 944 + 5 * Math.sin(TAU * (x / 154 - 4 * t)))} {...S} stroke={L} strokeWidth={6} />{[0, 1, 2].map((i) => { const u = fr(t * 4 + i / 3); return <ellipse key={i} cx={1154} cy={944} rx={12 + 80 * u} ry={3 + 10 * u} {...S} strokeWidth={4} opacity={1 - u} />; })}
      {R(7, (i) => { const x = 1250 + i * 102, s = 7 * wave(t, 2, i * 0.13); return <path key={i} d={`M${x} 972Q${x - 6} 900 ${x - 34 + s} 836M${x} 972Q${x} 890 ${x + 4 + s} 800M${x} 972Q${x + 8} 900 ${x + 40 + s} 846M${x} 972Q${x - 12} 920 ${x - 56 + s} 880M${x} 972Q${x + 14} 924 ${x + 62 + s} 892`} {...S} strokeWidth={5.5} />; })}
      {R(20, (i) => <path key={i} d={`M${70 + i * 52} ${924 + (i % 3) * 26}h${14 + (i % 4) * 8}`} {...S} strokeWidth={4} stroke={L} />)}
      <path d="M773 880V1060M740 1010H806M740 1040H806" {...S} /><path d="M773 1050V890" stroke={L} strokeWidth={7} strokeDasharray="16 16" strokeDashoffset={-t * 32 * 12} />
    </Sv>
  );
};
