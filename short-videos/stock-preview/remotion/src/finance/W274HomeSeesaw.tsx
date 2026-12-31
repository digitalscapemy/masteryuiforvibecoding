import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Mid-century: jongkang-jongket di padang, rumah di satu hujung dan timbunan syiling di hujung lain silih berganti naik. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const TX = many(4, 300, (r) => ({x: r() * W, y: r() * H, s: 1 + r() * 2.4}));

export const W274HomeSeesaw: React.FC = () => {
  const t = useT();
  const e = wave(t, 1, 0.17), a = Math.tanh(1.8 * e) / Math.tanh(1.8) * 13, wob = wave(t, 6) * 0.5 * Math.abs(e), A = a + wob, cl = Math.cos(A * Math.PI / 180), n = 6;
  const Bush = ({x, y, s, c}: {x: number; y: number; s: number; c: string}) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5 0V-150H5V0Z" fill="#6b4530" /><path d="M0 -330L-84 -110H84Z" fill={c} /><path d="M0 -330L0 -110H84Z" fill="#000" opacity={0.12} />{[-150, -200, -250].map((q, i) => <path key={q} d={`M${-50 + i * 14} ${q}L0 ${q - 24}L${50 - i * 14} ${q}`} stroke="#fff3d9" strokeWidth={4} fill="none" opacity={0.6} />)}</g>;
  return (
    <AbsoluteFill style={{background: '#f6cfae'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f6cfae" /><path d="M0 0H1920V330Q1500 430 1000 340T0 400Z" fill="#f9dfc2" />
        {[[330, 210, 74, '#e8a02e'], [1590, 170, 54, '#e2694a']].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${t * 120 * (i ? -1 : 1)})`}>{seq(12).map((k) => <path key={k} transform={`rotate(${k * 30})`} d={`M0 0V${-(+r) * (k % 2 ? 1.35 : 1.9)}`} stroke={String(c)} strokeWidth={6} strokeLinecap="round" />)}{seq(12).map((k) => <circle key={k} cy={-(+r) * (k % 2 ? 1.35 : 1.9)} r={k % 2 ? 7 : 11} fill={String(c)} transform={`rotate(${k * 30})`} />)}<circle r={+r * 0.6} fill={String(c)} /></g>)}
        {seq(3).map((i) => <path key={i} transform={`translate(${-300 + fr(i * 0.36 + t) * 2500} ${190 + i * 76})`} d="M0 0Q60 -56 130 0Q190 -40 250 0Q190 44 130 14Q60 50 0 0Z" fill="#fff6e8" opacity={0.85} />)}
        <path d="M0 760Q420 640 900 740T1920 700V1080H0Z" fill="#9fb88a" /><path d="M0 830Q500 770 1000 820T1920 800V1080H0Z" fill="#6f9a7a" /><Bush x={150} y={860} s={1} c="#2f7a6a" /><Bush x={265} y={880} s={0.7} c="#e8a02e" /><Bush x={1740} y={860} s={1.05} c="#e2694a" /><Bush x={1845} y={880} s={0.75} c="#2f7a6a" />
        <path d="M0 900H1920V1080H0Z" fill="#3f7a68" /><path d="M0 900H1920V912H0Z" fill="#8fc0a0" />{seq(34).map((i) => <path key={i} d={`M${i * 58 + 10} ${960 + (i * 37) % 90}l8 -22l8 22`} stroke="#8fc0a0" strokeWidth={5} fill="none" strokeLinecap="round" />)}
        <ellipse cx={960} cy={912} rx={620 * cl} ry={18} fill="#1f4a40" opacity={0.4} />
        <path d="M960 690L1060 906H860Z" fill="#e2694a" /><path d="M960 690L1060 906H960Z" fill="#b84a30" /><circle cx={960} cy={770} r={0} />
        <g transform={`rotate(${A} 960 690)`}>
          <rect x={350} y={672} width={1220} height={34} rx={17} fill="#6b4530" /><rect x={350} y={672} width={1220} height={13} rx={6.5} fill="#a9754c" />{[540, 1380].map((x) => <rect key={x} x={x} y={672} width={14} height={34} fill="#4a2c1c" />)}
          <g transform={`translate(490 672) scale(1 ${1 - 0.05 * Math.max(0, -e) + 0.04 * Math.max(0, e)})`}><rect x={-130} y={-190} width={260} height={190} fill="#fff3d9" /><rect x={50} y={-190} width={80} height={190} fill="#e6cfa8" /><path d="M-176 -184L-20 -322H120L176 -184Z" fill="#2f7a6a" /><path d="M120 -322L176 -184H70L40 -322Z" fill="#1f5a4e" /><rect x={-104} y={-330} width={44} height={86} fill="#e2694a" /><rect x={-104} y={-140} width={92} height={74} fill="#e8a02e" /><path d="M-58 -140v74M-104 -103h92" stroke="#fff3d9" strokeWidth={8} /><rect x={12} y={-120} width={62} height={120} fill="#e2694a" /><circle cx={60} cy={-58} r={6} fill="#fff3d9" />{[-90, -60, -30].map((x) => <path key={x} d={`M${x} 0V-34M${x} -34q-12 -8 0 -20q12 12 0 20`} stroke="#6f9a7a" strokeWidth={6} fill="#6f9a7a" />)}</g>
          {[-96, 0, 96].map((dx, s) => seq(n - Math.abs(s - 1) * 2).map((i) => <g key={`${s}${i}`} transform={`translate(${1430 + dx + Math.sin(i * 2 + s) * 5} ${664 - i * 32})`}><path d="M-46 -20V6Q0 24 46 6V-20Z" fill="#b87420" /><path d="M-46 -20V-2Q0 16 46 -2V-20Z" fill="#e8a02e" />{seq(6).map((q) => <path key={q} d={`M${-34 + q * 13.6} ${-10}v18`} stroke="#b87420" strokeWidth={4} />)}<ellipse cy={-22} rx={46} ry={13} fill="#ffd27a" /><ellipse cy={-22} rx={29} ry={7} fill="none" stroke="#b87420" strokeWidth={4} /></g>))}
          {(() => { const j = Math.max(0, wave(t, 2, 0.1)) * 60 * Math.abs(e); return <g transform={`translate(1430 ${450 - j})`}><ellipse rx={46} ry={Math.max(9, 46 * Math.abs(Math.cos(j * 0.06)) * (j > 1 ? 1 : 0.28))} fill="#ffd27a" stroke="#b87420" strokeWidth={6} /></g>; })()}
        </g><circle cx={960} cy={692} r={26} fill="#fff3d9" /><circle cx={960} cy={692} r={12} fill="#6b4530" />
        {TX.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? '#fff' : '#6b3a20'} opacity={0.13} />)}
      </svg>
    </AbsoluteFill>
  );
};
