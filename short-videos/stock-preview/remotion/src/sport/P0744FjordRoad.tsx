import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const RD = (u: number): [number, number] => { const x = lerp(2000, 560, u); return [x + 70 * Math.sin(u * 7), 1020 - 400 * Math.pow(u, 0.72) + 14 * Math.sin(u * 9)]; };
/** Jalan tepi fjord, feri, air terjun nipis dan pantulan; gradien minimal. */
export const P0744FjordRoad: React.FC = () => {
  const t = useT(), WY = 640, fx = lerp(-260, 2180, fr(t + 0.3));
  const ms = (f: string, d: string, k: number) => <g key={k}><path d={d + `V${WY}Z`} fill={`url(#${f})`} /><path d={d + `V${WY}Z`} fill={`url(#${f})`} opacity={0.36} transform={`translate(0 ${2 * WY}) scale(1 -1)`} /></g>;
  return (
    <Sv>
      <defs><G id="s" s={[[0, '#7fb8e6'], [0.45, '#d3e9f7'], [0.6, '#fdf1e6'], [1, '#fdf1e6']]} /><G id="w" s={[[0, '#cfe4f0'], [0.3, '#7fb0d6'], [1, '#2f6a9f']]} /><G id="a" s={[[0, '#dfeaf5'], [0.2, '#a9c4e0'], [1, '#c9ddec']]} /><G id="b" s={[[0, '#9fbbdb'], [1, '#b5cfe5']]} /><G id="c" s={[[0, '#5f8fc4'], [1, '#8fb7da']]} /><G id="d" s={[[0, '#3a6aa5'], [1, '#5f93c4']]} /><G id="e" s={[[0, '#254f86'], [1, '#16345f']]} /><G id="f" s={[[0, '#ffffff', 0.95], [1, '#ffffff', 0.15]]} /><G id="m" a={[0, 0, 1, 0]} s={[[0, '#fff', 0], [0.5, '#fff', 0.75], [1, '#fff', 0]]} /></defs>
      <rect width={W} height={WY + 2} fill="url(#s)" /><circle cx={900} cy={470} r={64} fill="#fff8ea" /><circle cx={900} cy={470} r={120 + 6 * wave(t, 1)} fill="#fff8ea" opacity={0.35} />
      <rect y={WY} width={W} height={H - WY} fill="url(#w)" />
      {ms('a', 'M420 640L560 480L640 420L720 470L800 400L880 480L960 520L1060 430L1150 380L1240 450L1340 560L1400 640', 0)}
      {ms('b', 'M180 640L320 400L420 330L500 420L620 520L760 640M1040 640L1160 500L1290 380L1380 300L1500 400L1620 560L1660 640', 1)}
      <path d="M420 330L372 372L402 384L424 364L450 392L468 384ZM1380 300L1322 352L1356 366L1384 340L1420 372L1444 353Z" fill="#fff" />
      {ms('c', 'M-20 640V240L80 180L190 260L300 420L430 560L520 640M1340 640L1440 480L1560 300L1690 190L1800 150L1940 220V640', 2)}
      <path d="M80 180L20 222L60 244L90 214L130 250L166 242ZM1800 150L1690 190L1738 222L1772 196L1812 232L1850 200L1900 226L1908 205Z" fill="#fff" />
      {/* air terjun nipis + pantulan */}
      {[[1600, 330, 300, 11], [1648, 300, 330, 6], [150, 320, 310, 9]].map(([x, y, h, w], i) => <g key={i}><path d={`M${x} ${y}Q${x + 7} ${y + h * 0.5} ${x - 4} ${WY}H${x + w + 8}Q${x + w + 11} ${y + h * 0.5} ${x + w} ${y}Z`} fill="url(#f)" />{seq(7, (k) => { const u = fr(t * 4 + k / 7 + i * 0.1); return <path key={k} d={`M${x + 3 + (k % 3) * w * 0.3} ${y + u * (h - 46)}v42`} stroke="#fff" strokeWidth={3.4} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; })}<ellipse cx={x + 4} cy={WY} rx={38 + 6 * wave(t, 3, i * 0.3)} ry={9} fill="#fff" opacity={0.6} /><path d={`M${x} ${WY}V${WY + h * 0.55}H${x + w}V${WY}Z`} fill="#fff" opacity={0.25} /></g>)}
      {/* riak */}
      {seq(34, (i) => { const u = fr(i * 0.618), y = WY + 10 + u * u * 400, l = 50 + u * 230; return <rect key={i} x={fr(i * 0.377) * W - l / 2 + 36 * wave(t, 1, i * 0.21)} y={y} width={l} height={2 + u * 5} rx={3} fill="url(#m)" opacity={0.55 + 0.35 * wave(t, 2, i * 0.13)} />; })}{seq(14, (i) => <rect key={i} x={900 - (22 + i * 6) + 11 * wave(t, 2, i * 0.13)} y={WY + 6 + i * 15} width={44 + i * 12} height={5} rx={3} fill="#fff8ea" opacity={0.75 - i * 0.045} />)}
      {/* feri */}
      <g transform={`translate(${fx} ${WY + 52 + 3 * wave(t, 3)})`}><path d="M-150 0H150L124 40H-128Z" fill="#fff" /><path d="M-140 20H136L124 40H-128Z" fill="#e8563f" /><path d="M-112 -34H92L104 0H-116Z" fill="#f3f8fc" /><path d="M-70 -64H44L56 -34H-76Z" fill="#fff" />{seq(8, (i) => <rect key={i} x={-98 + i * 24} y={-24} width={14} height={12} rx={3} fill="#3a6aa5" />)}{seq(4, (i) => <rect key={i} x={-58 + i * 26} y={-55} width={16} height={12} rx={3} fill="#3a6aa5" />)}<path d="M-34 -94H-10L-6 -64H-38Z" fill="#e8563f" />{seq(4, (k) => { const u = fr(t * 4 + k / 4); return <circle key={k} cx={-24 - u * 90} cy={-100 - u * 34} r={7 + 17 * u} fill="#fff" opacity={0.5 * (1 - u)} />; })}<g opacity={0.3} transform="translate(0 82) scale(1 -1)"><path d="M-150 0H150L124 40H-128Z" fill="#fff" /></g>{seq(5, (k) => { const u = fr(t * 3 + k / 5); return <rect key={k} x={-170 - u * 230} y={38 + k * 3} width={70 * (1 - u) + 20} height={4} rx={2} fill="#fff" opacity={0.7 * (1 - u)} />; })}</g>
      {/* lereng depan dan jalan berliku */}
      <path d={sm([[620, 1100], [760, 900], [980, 800], [1240, 770], [1500, 690], [1740, 560], [1980, 470]]) + 'V1100Z'} fill="url(#d)" /><path d={sm([[520, 1110], [900, 960], [1300, 900], [1640, 830], [1980, 720]]) + 'V1110Z'} fill="url(#e)" />
      {(() => { const C: [number, number][] = [[1990, 560], [1760, 640], [1560, 760], [1700, 830], [1500, 890], [1200, 890], [960, 950], [800, 1110]], w = [13, 20, 28, 36, 46, 58, 76, 110], o = (d: number) => C.map(([x, y], i) => { const a = C[Math.max(0, i - 1)], b = C[Math.min(7, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [x - ((b[1] - a[1]) / l) * w[i] * d * 0.5, y + ((b[0] - a[0]) / l) * w[i] * d * 0.5]; }); return <><path d={sm(o(1.25)) + 'L' + sm(o(-1.25).reverse()).slice(1) + 'Z'} fill="#dbe9f4" /><path d={sm(o(1)) + 'L' + sm(o(-1).reverse()).slice(1) + 'Z'} fill="#33517c" /><path d={sm(o(0))} stroke="#fff" strokeWidth={7} fill="none" strokeDasharray="34 26" strokeDashoffset={-60 * 5 * t} />{[1, 2, 4, 5, 6].map((i) => { const [x, y] = o(1.5)[i], s = w[i] / 56; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-4 0V-120H4V0Z" fill="#fff" /><path d={`M4 -120Q44 ${-132 + 9 * wave(t, 4, i * 0.2)} 88 ${-104 + 9 * wave(t, 4, i * 0.2)}L4 -66Z`} fill="#e8563f" /></g>; })}</>; })()}
      {seq(15, (i) => { const x = 1270 + i * 48 + (i % 3) * 12, y = 1100 - fr(i * 0.618) * 30, s = 0.8 + fr(i * 0.377) * 0.7; return <path key={i} d={`M${x - 42 * s} ${y}L${x} ${y - 190 * s}L${x + 42 * s} ${y}Z`} fill="#0f2747" />; })}
      {seq(4, (i) => { const u = fr(t + i / 4); return <path key={i} d={`M${-420 + u * 2760} ${[130, 220, 90, 180][i]}q40 -36 96 -20q40 -46 104 -20q70 -14 90 28q-140 12 -290 12Z`} fill="#fff" opacity={0.75} />; })}{seq(5, (i) => { const x = 620 + i * 54 + 60 * wave(t, 1), y = 250 + (i % 2) * 30 - i * 9, f = 13 * Math.sin(TAU * (10 * t + i * 0.2)); return <path key={i} d={`M${x - 22} ${y - f}Q${x - 9} ${y - 6} ${x} ${y}Q${x + 9} ${y - 6} ${x + 22} ${y - f}`} stroke="#3a6aa5" strokeWidth={5} fill="none" strokeLinecap="round" />; })}
      {RD(0)[0] < 0 && <path d="M0 0" />}
    </Sv>
  );
};
