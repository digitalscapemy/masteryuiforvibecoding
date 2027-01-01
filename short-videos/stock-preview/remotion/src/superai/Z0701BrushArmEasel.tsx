import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** lengan robot melukis landskap atas kanvas | berus menyapu */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};

const SK = [['M0 0H520V150H0Z', '#8fd0e8'], ['M300 90a52 52 0 1 0 .1 0Z', '#ffd25a'], ['M0 230L120 90L220 190L330 70L520 220V300H0Z', '#5f7fb8'], ['M0 270Q130 210 260 260T520 240V380H0Z', '#7cc08a'], ['M0 330Q160 290 300 330T520 320V380H0Z', '#3f8f6a'], ['M200 380Q260 330 240 300T290 262L310 264Q270 300 300 330T330 380Z', '#f2e2b8']];
const S0: React.FC = () => {
  const t = (useT() + 0.3) % 1;
const B = 0.86, u = Math.min(1, t / B), n = SK.length, s = u * n, cur = Math.min(n - 1, Math.floor(s)), f = s - cur, wipe = 1 - ss(B, 0.97, t), X0 = 380, Y0 = 190, sw = f * 9, zig = Math.abs(mod(sw, 2) - 1), box = [[0, 520, 0, 150], [248, 352, 90, 194], [0, 520, 70, 300], [0, 520, 210, 380], [0, 520, 290, 380], [200, 330, 262, 380]][cur], work = t < B, hx = work ? mix(box[0], box[1], zig) : 560, hy = work ? mix(box[2], box[3], f) : 200, tx = X0 + hx, ty = Y0 + hy, sh2 = [1180, 640], mid = [(tx + sh2[0]) / 2 + 90, Math.min(ty, 560) - 130];
return <>
  <Bg c={['#f4dccb', '#eec4a8']} /><rect y={900} width={W} height={190} fill="#b5633f" /><rect y={900} width={W} height={16} fill="#d98a62" />{N(6).map((i) => <path key={i} d={`M${i * 400 - 100} 916L${i * 400 - 260} 1090`} stroke="#a05433" strokeWidth={6} />)}
  <Sd x={650} y={980} rx={420} ry={30} c="#4a2010" o={0.5} /><path d="M640 120L460 980M640 120L830 980M640 120V960" stroke="#8a5a36" strokeWidth={24} strokeLinecap="round" /><rect x={340} y={584} width={600} height={28} rx={8} fill="#a8703f" /><rect x={370} y={182} width={540} height={400} fill="#4a2010" opacity={0.25} /><rect x={X0 - 14} y={Y0 - 14} width={548} height={408} rx={6} fill="#ffffff" /><rect x={X0} y={Y0} width={520} height={380} fill="#fbf6ea" />
  <defs><clipPath id="cv"><rect x={X0} y={Y0} width={520} height={380} /></clipPath>{SK.map((_, i) => { const b = [[0, 520, 0, 150], [248, 352, 90, 194], [0, 520, 70, 300], [0, 520, 210, 380], [0, 520, 290, 380], [200, 330, 262, 380]][i], h = b[3] - b[2], g = i < cur ? 1 : i > cur ? 0 : f; return <clipPath key={i} id={`w${i}`}><path d={i < cur ? `M0 0H520V380H0Z` : `M0 ${b[2] - 10}H520V${b[2] + h * g}${N(14).map((j) => `L${520 - j * 40} ${b[2] + h * g + (j % 2 ? 12 : -6)}`).join('')}Z`} /></clipPath>; })}</defs>
  <g clipPath="url(#cv)"><g transform={`translate(${X0} ${Y0})`} opacity={wipe}>{SK.map(([d, c], i) => i <= cur ? <g key={i} clipPath={`url(#w${i})`}><path d={d} fill={c} /><path d={N(12).map((j) => `M${(j * 83) % 480} ${70 + (j * 47) % 290}q40 -12 80 0`).join('')} stroke={sh(c, 0.25)} strokeWidth={6} fill="none" opacity={0.35} strokeLinecap="round" clipPath={`url(#w${i})`} /></g> : null)}</g></g>
  <g><path d={`M${sh2[0]} 900V${sh2[1]}`} stroke="#33566f" strokeWidth={76} strokeLinecap="round" /><rect x={1070} y={870} width={220} height={50} rx={18} fill="#24404f" /><path d={`M${sh2[0]} ${sh2[1]}L${mid[0]} ${mid[1]}L${tx + 92} ${ty - 34}`} stroke="#3f8fb5" strokeWidth={52} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${sh2[0] - 8} ${sh2[1] - 8}L${mid[0] - 4} ${mid[1] - 10}L${tx + 92} ${ty - 44}`} stroke="#8fd0e8" strokeWidth={11} fill="none" strokeLinejoin="round" strokeLinecap="round" />{[sh2, mid].map((p, i) => <g key={i}><circle cx={p[0]} cy={p[1]} r={46} fill="#24404f" /><circle cx={p[0]} cy={p[1]} r={20} fill="#ffb54a" /></g>)}<circle cx={tx + 92} cy={ty - 34} r={32} fill="#24404f" /><path d={`M${tx + 78} ${ty - 28}L${tx + 24} ${ty - 8}`} stroke="#c98a4a" strokeWidth={17} strokeLinecap="round" /><path d={`M${tx + 34} ${ty - 20}L${tx + 40} ${ty + 4}L${tx} ${ty}Z`} fill={SK[cur][1]} stroke="#8a97a4" strokeWidth={4} strokeLinejoin="round" /></g>
  <g transform="translate(1440 850)"><path d="M-150 50C-190 -10 -90 -60 20 -54C130 -48 170 0 130 40C100 66 60 40 30 52C-10 80 -120 90 -150 50Z" fill="#d9a066" /><path d="M-150 50C-190 -10 -90 -60 20 -54C130 -48 170 0 130 40C100 66 60 40 30 52C-10 80 -120 90 -150 50Z" fill="none" stroke="#b57a42" strokeWidth={6} />{SK.map(([, c], i) => <circle key={i} cx={-100 + i * 40} cy={16 - Math.sin(i / 5 * Math.PI) * 42} r={19 + (i === cur && work ? 4 * wave(t, 20) : 0)} fill={c} />)}</g>
</>;
};

export const Z0701BrushArmEasel: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
