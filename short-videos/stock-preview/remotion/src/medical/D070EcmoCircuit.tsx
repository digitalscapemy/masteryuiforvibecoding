import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

const stops = (s: string) => s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; });
/** Gradient linear: s = "offset warna [opacity], ..."; v = menegak. */
const G: React.FC<{id: string; s: string; v?: boolean; d?: string}> = ({id, s, v, d}) => { const [x1, y1, x2, y2] = d ? d.split(' ') : v ? [0, 0, 0, 1] : [0, 0, 1, 0]; return <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>{stops(s)}</linearGradient>; };
const R: React.FC<{id: string; s: string; cx?: number; cy?: number; r?: number}> = ({id, s, cx = 0.5, cy = 0.5, r = 0.5}) => <radialGradient id={id} cx={cx} cy={cy} r={r}>{s.split(',').map((q, i) => { const [o, c, a] = q.trim().split(' '); return <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />; })}</radialGradient>;
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <AbsoluteFill style={{background: bg}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>{children}</svg></AbsoluteFill>;
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const P = (pts: [number, number][]) => 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';

/** Rajah litar ECMO: aliran biru ke pam sentrifugal, melalui oksigenator lalu bertukar merah dan kembali. */
export const D070EcmoCircuit: React.FC = () => {
  const t = useT(), BL = '#3f7be0', RD = '#ee5a5a', K = '#24304a';
  const P1 = 'M120 860H420Q500 860 500 780V700', P2 = 'M640 560H800Q880 560 880 480V420Q880 340 960 340H1060', P3 = 'M1360 340H1480Q1560 340 1560 420V780Q1560 860 1640 860H1800', P4 = 'M1210 80V200', P5 = 'M1210 480V620';
  const Fl: React.FC<{d: string; c: string; k?: number; w?: number}> = ({d, c, k = 14, w = 46}) => <g fill="none" strokeLinecap="round"><path d={d} stroke="#1c2740" strokeOpacity={0.12} strokeWidth={w} transform="translate(6 12)" /><path d={d} stroke={K} strokeWidth={w + 8} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.3} strokeOpacity={0.45} strokeDasharray="44 36" strokeDashoffset={-t * 80 * k} /><path d={d} stroke="#fff" strokeOpacity={0.3} strokeWidth={6} transform="translate(-2 -14)" /></g>;
  return (
    <Sv bg="#f6f8fc">
      <defs><R id="bg" r={0.8} s="0 #ffffff, .7 #eef2fa, 1 #cfd8ea" /><G id="ox" v s="0 #3f7be0, .5 #a565b0, 1 #ee5a5a" /><G id="ox2" s="0 #3f7be0, .5 #a565b0, 1 #ee5a5a" /><R id="pm" s="0 #dbe6fb, .7 #a9c2f2, 1 #7f9fe0" /></defs>
      <rect width={W} height={H} fill="url(#bg)" />{N(48).map((i) => N(27).map((j) => (i + j) % 2 ? null : <circle key={`${i}${j}`} cx={i * 40 + 20} cy={j * 40 + 20} r={2.200} fill="#b9c6e0" />))}
      <Fl d={P1} c={BL} /><Fl d={P2} c={BL} /><Fl d={P3} c={RD} /><Fl d={P4} c="#4fc98f" k={10} w={28} /><Fl d={P5} c="#a9b6cc" k={10} w={28} />
      <g transform="translate(500 560)"><circle r={176} fill={K} /><circle r={166} fill="#eaf0fc" /><circle r={142} fill="url(#pm)" /><g transform={`rotate(${t * 360 * 6})`}>{N(6).map((i) => <path key={i} transform={`rotate(${i * 60})`} d="M0 -24Q58 -40 64 -122Q20 -100 -20 -30Z" fill={BL} stroke={K} strokeWidth={6} strokeLinejoin="round" />)}</g><circle r={30} fill="#fff" stroke={K} strokeWidth={8} />{N(24).map((i) => <circle key={i} cx={154 * Math.cos((i / 24) * TAU)} cy={154 * Math.sin((i / 24) * TAU)} r={5} fill={BL} opacity={0.2 + 0.8 * pulse(mod(t * 6), i / 24, 0.12)} />)}</g>
      <g transform="translate(1210 340)"><path d={P([[-150, 0], [0, -150], [150, 0], [0, 150]])} fill={K} stroke={K} strokeWidth={22} strokeLinejoin="round" /><path d={P([[-138, 0], [0, -138], [138, 0], [0, 138]])} fill="url(#ox2)" />{N(13).map((i) => { const u = -108 + i * 18, h = 138 - Math.abs(u) - 8; return <path key={i} d={`M${u} ${-h}V${h}`} stroke="#fff" strokeWidth={5} opacity={0.35 + 0.5 * pulse(mod(t * 4), i / 13, 0.12)} strokeLinecap="round" />; })}<path d={P([[-138, 0], [0, -138], [138, 0], [0, 138]])} fill="none" stroke="#fff" strokeWidth={5} opacity={0.6} /></g>
      {N(9).map((i) => { const p = mod(i / 9 + t * 3); return <g key={i} transform={`translate(${1210 + 60 * Math.sin(i * 2.4)} ${40 + p * 170})`} opacity={Math.sin(Math.PI * p)}><circle cx={-8} r={11} fill="#4fc98f" /><circle cx={9} r={11} fill="#4fc98f" stroke="#fff" strokeWidth={2} /></g>; })}
      <g transform={`translate(210 860) scale(${1 + 0.03 * wave(t, 10)})`}><circle r={118} fill="#fff" stroke={K} strokeWidth={9} /><path transform="translate(0 6) scale(1.35)" d="M0 40C-60 -2 -58 -50 -26 -50C-10 -50 -3 -42 0 -30C3 -42 10 -50 26 -50C58 -50 60 -2 0 40Z" fill={BL} stroke={K} strokeWidth={5} /></g>
      <g transform={`translate(1710 860) scale(${1 + 0.03 * wave(t, 10, 0.5)})`}><circle r={118} fill="#fff" stroke={K} strokeWidth={9} /><path transform="translate(0 6) scale(1.35)" d="M0 40C-60 -2 -58 -50 -26 -50C-10 -50 -3 -42 0 -30C3 -42 10 -50 26 -50C58 -50 60 -2 0 40Z" fill={RD} stroke={K} strokeWidth={5} /></g>
      <g transform="translate(960 860)"><rect x={-250} y={-110} width={500} height={200} rx={34} fill={K} /><rect x={-226} y={-86} width={300} height={152} rx={18} fill="#0f1830" /><path d={N(76).map((i) => `${i ? 'L' : 'M'}${-216 + i * 3.73} ${-10 - 46 * Math.pow(Math.max(0, wave(0, 0, 0) + Math.sin(TAU * (i / 19 - t * 6))), 3)}`).join('')} stroke={RD} strokeWidth={6} fill="none" /><path d={N(76).map((i) => `${i ? 'L' : 'M'}${-216 + i * 3.73} ${36 - 12 * Math.sin(TAU * (i / 38 - t * 3))}`).join('')} stroke={BL} strokeWidth={6} fill="none" />{N(5).map((i) => <rect key={i} x={100} y={-80 + i * 30} width={126 * (0.55 + 0.35 * wave(t, 2, i / 5))} height={17} rx={8} fill={[RD, BL, '#4fc98f', '#ffc24a', '#a565b0'][i]} />)}</g>
    </Sv>
  );
};
