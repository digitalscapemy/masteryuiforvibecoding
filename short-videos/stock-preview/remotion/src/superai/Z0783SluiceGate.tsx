import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** pintu air mengawal aliran tenaga bercahaya | pintu naik turun, alir */
const mod = (x: number, m = 1) => ((x % m) + m) % m;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], z = false) => {
  const n = p.length, g = (i: number) => (z ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < (z ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; }
  return d + (z ? 'Z' : '');
};
const blob = (x: number, y: number, rx: number, ry: number, seed: number, amp = 0.12, t = 0, n = 9) => { const r = mulberry32(seed); return sm(Array.from({length: n}, (_, i) => { const a = (i / n) * TAU, k = 1 + amp * ((r() - 0.5) * 2 + wave(t, 1, r()) * 0.6); return [x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]; }), true); };
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Tekstur butir kertas statik. */
const Gr: React.FC<{n?: number; c?: string; o?: number; s?: number}> = ({n = 420, c = '#000000', o = 0.07, s = 91}) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) d += `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}l${(1 + r() * 4).toFixed(1)} ${(r() * 3 - 1.5).toFixed(1)}`; return <path d={d} stroke={c} strokeWidth={2.4} strokeLinecap="round" opacity={o} fill="none" />; };
const gear = (n: number, r: number, h: number) => { let d = ''; for (let i = 0; i < n; i++) for (const [k, q] of [[0, 0], [0.16, 1], [0.38, 1], [0.54, 0]]) { const a = ((i + k) / n) * TAU, m = r + q * h; d += `${d ? 'L' : 'M'}${(Math.cos(a) * m).toFixed(1)} ${(Math.sin(a) * m).toFixed(1)}`; } return d + 'Z'; };

const S0: React.FC = () => {
  const t = useT();
const k = 0.5 + 0.5 * wave(t, 1), gy = mix(560, 400, k), fw = mix(0.25, 1, k), pc = (d: string, f: string, key: string | number = 0, o = 0.26, dx = -8, dy = 11) => <g key={key}><path d={d} fill="#12303a" opacity={o} transform={`translate(${dx} ${dy})`} /><path d={d} fill={f} /></g>, L = 640, lv = mix(330, 352, k);
return <>
  <Bg c={['#ffe9c9', '#ffd6a5', '#ffc48a']} /><circle cx={1480} cy={230} r={100} fill="#fff6e0" />{pc('M-20 420L200 210L380 330L560 190L760 400V600H-20Z', '#8fb8b5')}{pc('M980 560L1240 330L1420 440L1660 290L1940 500V800H980Z', '#a5cbbd', 1)}
  <clipPath id="wl"><path d="M-20 0H600V1100H-20Z" /></clipPath><g clipPath="url(#wl)">{[0, 1, 2].map((i) => { const y = lv + i * 70, o = mod(t * (i % 2 ? 1 : 2)) * 160; return pc(`M-180 1100V${y}${N(8).map((j) => `q40 ${-16} 80 0t80 0`).join('')}V1100Z`.replace('M-180', `M${-340 + o}`).replace(/V1100Z$/, 'V1100Z'), ['#ffb54a', '#f7913a', '#e8702a'][i], `w${i}`, 0.18, 0, -8); })}</g>
  {pc('M780 620Q1000 640 1200 760T1940 800V1100H780Z', '#6fb58f', 3)}{pc('M780 760Q1060 780 1260 900T1940 930V1100H780Z', '#4f9a78', 4)}
  {(() => { const w = 20 + 120 * fw, P = [[820, 740], [960, 800], [1080, 890], [1230, 930], [1400, 940], [1560, 990], [1720, 1040], [1940, 1060]], up = P.map((p, i) => [p[0], p[1] - w * (0.35 + 0.09 * i)]), dn = P.map((p, i) => [p[0], p[1] + w * (0.2 + 0.07 * i)]).reverse(); return <g><path d={sm(up) + 'L' + sm(dn).slice(1) + 'Z'} fill="#12303a" opacity={0.2} transform="translate(0 -10)" /><path d={sm(up) + 'L' + sm(dn).slice(1) + 'Z'} fill="#f7913a" />{[-0.18, 0.05, 0.28].map((o, j) => <path key={j} d={sm(P.map((p, i) => [p[0], p[1] + w * o * (0.6 + i * 0.13)]))} stroke={j === 1 ? '#fff0c0' : '#ffc46a'} strokeWidth={9 * fw + 2} fill="none" strokeDasharray="50 60" strokeDashoffset={-t * 110 * (10 + j * 2)} strokeLinecap="round" />)}</g>; })()}
  {pc(`M760 ${gy + 150}C${840} ${gy + 150} ${860 + 30 * fw} 640 ${900 + 40 * fw} 800H${760}V820H700V${gy + 150}Z`, '#ffb54a', 5, 0.15)}{N(5).map((i) => { const y0 = gy + 168 + i * 22 * fw; return <path key={i} d={`M730 ${y0}C${820} ${y0 + 10} ${850 + 20 * fw - i * 10} 680 ${880 + 30 * fw - i * 22} 800`} stroke="#fff0c0" strokeWidth={6 * fw + 1} fill="none" strokeDasharray="40 50" strokeDashoffset={-t * 90 * (14 + i)} strokeLinecap="round" />; })}{N(12).map((i) => { const u = mod(t * 10 + i / 12); return <circle key={i} cx={900 + (i - 6) * 22 * fw + (i - 6) * 9 * u} cy={800 - Math.sin(u * Math.PI) * (40 + (i % 4) * 22) * fw} r={(6 + (i % 3) * 4) * fw} fill="#fff3d0" opacity={1 - u * 0.6} />; })}
  {pc('M520 260H640V1100H480Z', '#2f6f78', 6)}{pc('M760 260H880L930 1100H760Z', '#2f6f78', 7)}<path d="M520 260H560L530 1100H480ZM760 260H800L810 1100H760Z" fill="#4f949a" />{N(8).map((i) => <path key={i} d={`M${516 - i * 4} ${340 + i * 96}H640M760 ${340 + i * 96}H${888 + i * 5}`} stroke="#255a62" strokeWidth={5} />)}
  {pc(`M628 ${gy - 230}H772V${gy + 150}H628Z`, '#d9603a', 8)}{N(5).map((i) => <rect key={i} x={640} y={gy - 212 + i * 74} width={120} height={56} rx={6} fill="#e87a50" />)}<path d={`M662 ${gy - 230}V120M738 ${gy - 230}V120`} stroke="#12303a" strokeWidth={13} /><path d={N(16).map((i) => `M655 ${128 + mod(i * 20 - gy, 20) + i * 20 - 20}h14M731 ${128 + mod(i * 20 - gy, 20) + i * 20 - 20}h14`).join('')} stroke="#ffd98a" strokeWidth={5} />
  {pc('M500 220H900V268H500Z', '#1f4f58', 9)}{pc('M600 120H800V190Q800 222 768 222H632Q600 222 600 190Z', '#2f6f78', 10)}<g transform={`translate(700 160) rotate(${-720 * k})`}><path d={gear(12, 40, 12)} fill="#ffc46a" /><circle r={15} fill="#1f4f58" /></g>{pc('M590 92H810V124H590Z', '#d9603a', 11)}
  {[[1130, 760, 1], [1290, 820, 0.8], [1700, 850, 1.1], [1850, 830, 0.85], [1500, 860, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s * (0.94 + 0.08 * k)}) rotate(${2.5 * wave(t, 2, i * 0.2)})`}><rect x={-7} y={-40} width={14} height={44} fill="#7a4f30" />{pc(blob(0, -96, 52, 64, i + 4, 0.1), ['#3f8f6a', '#5fb07f'][i % 2], 0, 0.2)}</g>)}{[[1380, 800], [1590, 850]].map(([x, y], i) => <g key={i}>{pc(`M${x - 44} ${y}V${y - 56}L${x} ${y - 96}L${x + 44} ${y - 56}V${y}Z`, '#fff3e0', 0, 0.2)}<path d={`M${x - 54} ${y - 52}L${x} ${y - 102}L${x + 54} ${y - 52}`} stroke="#d9603a" strokeWidth={13} fill="none" strokeLinejoin="round" /><rect x={x - 13} y={y - 42} width={26} height={26} fill={cm('#8a7a5a', '#ffc53a', k)} /></g>)}<Gr c="#12303a" o={0.07} n={600} />
</>;
};

export const Z0783SluiceGate: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
