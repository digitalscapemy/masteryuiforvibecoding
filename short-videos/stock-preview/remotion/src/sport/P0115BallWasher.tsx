import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pencuci bola merah bergoyang: pemegang naik turun, buih naik dan pecah, bola bersih berkilat di rak. */
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };

export const P0115BallWasher: React.FC = () => {
  const t = useT();
  const p = wave(t, 5), py = 62 * p, sq = 1 + 0.035 * wave(t, 5, 0.25), tw = 5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#6fd0e0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="s" c={['#5cc4dc', '#c4f0ea']} /><LG id="r" x={1} y={0} c={['#ff7a62', '#f0432f', '#c42a24', '#8f1a1c']} /><RG id="bu" cx={0.35} cy={0.3} r={0.75} c={['#ffffffee', '#e6fbff88', '#a8e6f888', '#ffffffdd']} o={[0, 0.3, 0.85, 1]} /><LG id="m" x={1} y={0} c={['#9fb4bc', '#ffffff', '#7f949c']} /></defs><rect width={W} height={H} fill="url(#s)" /><g transform={`rotate(${t * 20} 1180 560)`}>{A(18, (i) => <path key={i} d="M1180 560L1110 -900H1250Z" fill="#fff" opacity={0.14} transform={`rotate(${i * 20} 1180 560)`} />)}</g>
        <path d="M0 830Q500 770 1000 820T1920 800V1080H0Z" fill="#4fb85f" stroke="#1d2b3a" strokeWidth={9} /><path d="M0 900Q500 850 1000 890T1920 870V1080H0Z" fill="#6fd070" /><ellipse cx={1180} cy={960} rx={300} ry={34} fill="#1d5a3a" opacity={0.4} />
        <g stroke="#1d2b3a" strokeWidth={10} strokeLinejoin="round"><path d="M1150 640H1210V950H1150Z" fill="url(#m)" /><path d="M1060 950Q1060 916 1100 916H1260Q1300 916 1300 950Z" fill="#3a4f5f" /><g transform={`translate(1180 660) scale(${sq} ${2 - sq}) translate(-1180 -660)`}><path d="M1020 340H1340V620Q1340 690 1270 690H1090Q1020 690 1020 620Z" fill="url(#r)" /><path d="M1000 300H1360Q1376 300 1376 320V350H984V320Q984 300 1000 300Z" fill="#ffd23f" /><circle cx={1180} cy={510} r={96} fill="#dff6fb" /><clipPath id="w"><circle cx={1180} cy={510} r={90} /></clipPath><g clipPath="url(#w)" stroke="none"><path d={`M1080 ${500 + 8 * wave(t, 5)}Q1130 ${486 + 10 * wave(t, 5, 0.3)} 1180 500T1280 ${500 + 8 * wave(t, 5, 0.5)}V620H1080Z`} fill="#5cc4ee" />{A(12, (i) => { const u = fr(t * 4 + i * 0.137); return <circle key={i} cx={1100 + ((i * 37) % 160)} cy={600 - u * 110} r={6 + (i % 3) * 5} fill="#fff" opacity={0.7 * Math.sin(Math.PI * u)} />; })}<g transform={`translate(0 ${py * 0.55})`}><Ball x={1180} y={520} r={44} a={p * 1.5} n={90} id="wb" /></g></g><path d="M1110 470Q1130 430 1170 426" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M1044 380V600" stroke="#ffb09c" strokeWidth={11} strokeLinecap="round" /></g>
          <path d={`M1166 ${150 + py}H1194V330H1166Z`} fill="url(#m)" /><path d={`M1092 ${134 + py}Q1092 ${106 + py} 1120 ${106 + py}H1240Q1268 ${106 + py} 1268 ${134 + py}Q1268 ${162 + py} 1240 ${162 + py}H1120Q1092 ${162 + py} 1092 ${134 + py}Z`} fill="#1f8fb0" /><path d={`M1120 ${124 + py}H1200`} stroke="#8fe0f4" strokeWidth={9} strokeLinecap="round" />
          <path d="M1340 430H1420V452H1340Z" fill="#3a4f5f" /><path d={`M1380 452Q1376 560 ${1366 + tw} 690H${1448 + tw}Q1440 560 1436 452Z`} fill="#fff6e0" /><path d={`M${1369 + tw} 640H${1447 + tw}`} stroke="#f0432f" strokeWidth={13} /></g>
        {A(26, (i) => { const r = mulberry32(i + 2), u = fr(r() + t * (1 + (i % 2))), R = 16 + r() * 46, x = 1180 + (r() - 0.5) * 300 + (r() - 0.5) * 760 * u + 26 * wave(t, 2, r()), y = 320 - u * 380 + (i % 3) * 40, pop = u > 0.93; return pop ? <g key={i} stroke="#fff" strokeWidth={5} strokeLinecap="round">{A(7, (k) => <path key={k} d={`M${x + Math.cos(k * 0.9) * R * 0.9} ${y + Math.sin(k * 0.9) * R * 0.9}l${Math.cos(k * 0.9) * 14} ${Math.sin(k * 0.9) * 14}`} />)}</g> : <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, u * 7)})`}><circle r={R} fill="url(#bu)" stroke="#fff" strokeWidth={3} /><path d={`M${-R * 0.6} ${-R * 0.2}Q${-R * 0.5} ${-R * 0.6} ${-R * 0.1} ${-R * 0.66}`} stroke="#fff" strokeWidth={R * 0.13} fill="none" strokeLinecap="round" /></g>; })}{A(16, (i) => <circle key={i} cx={1004 + i * 24} cy={350 + (i % 3) * 7 + 5 * wave(t, 5, i * 0.1)} r={24 + (i % 4) * 5} fill="#fff" stroke="#d3f2f8" strokeWidth={3} />)}
        <g stroke="#1d2b3a" strokeWidth={9}><path d="M380 880H800V920H380ZM420 920V970M760 920V970" fill="#b5713c" />{[450, 590, 730].map((x, i) => <g key={x}><g stroke="none"><Ball x={x} y={826 - 14 * Math.max(0, wave(t, 5, i * 0.33))} r={54} a={i + 0.4} id={`c${i}`} n={110} /></g><circle cx={x} cy={826 - 14 * Math.max(0, wave(t, 5, i * 0.33))} r={54} fill="none" /></g>)}</g>{[0, 1, 2].map((i) => { const k = Math.max(0, wave(t, 2, i * 0.33)); return <path key={i} transform={`translate(${486 + i * 140} 770) scale(${k})`} d="M0 -40Q5 -5 40 0Q5 5 0 40Q-5 5 -40 0Q-5 -5 0 -40Z" fill="#fff" stroke="#1d2b3a" strokeWidth={4} />; })}<path d={blades(4, 120, -10, 1930, 1095, 90, t, 9, 7)} fill="#2f9a4c" />
      </svg>
    </AbsoluteFill>
  );
};
