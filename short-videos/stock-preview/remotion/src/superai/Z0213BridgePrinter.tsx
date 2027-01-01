// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const P = (p, z = true) => 'M' + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const arc = (u) => [660 + u * 600, 690 - 150 * Math.sin(Math.PI * u)];
const HS = [[60, 250, 150, '#f4b183'], [210, 320, 130, '#e8875a'], [340, 210, 120, '#f8d7ae'], [1460, 230, 130, '#f8d7ae'], [1590, 310, 150, '#e8875a'], [1740, 190, 150, '#f4b183']];
const Ro = ({s, tip}) => { const bx = s < 0 ? 560 : 1360, sh = [bx, 590], el = [(sh[0] + tip[0]) / 2 + s * 20, Math.min(sh[1], tip[1]) - 150]; return <g><path d={`M${bx - 70} 706h140l-16 -60h-108Z`} fill="#123d57" /><rect x={bx - 44} y={560} width={88} height={92} rx={18} fill="#ff7a3d" /><path d={`M${sh[0]} ${sh[1]}L${el[0]} ${el[1]}L${tip[0]} ${tip[1] - 46}`} stroke="#123d57" strokeWidth={40} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.25} transform="translate(7 10)" /><path d={`M${sh[0]} ${sh[1]}L${el[0]} ${el[1]}L${tip[0]} ${tip[1] - 46}`} stroke="#fff3df" strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" /><circle cx={el[0]} cy={el[1]} r={24} fill="#ff7a3d" /><circle cx={sh[0]} cy={sh[1]} r={28} fill="#123d57" /><path d={`M${tip[0] - 20} ${tip[1] - 62}h40l-8 36l-8 22h-8l-8 -22Z`} fill="#123d57" /></g>; };
/** Dua robot mencetak jambatan logam merentas terusan, papercut berlapis. */
export const Z0213BridgePrinter: React.FC = () => {
  const t = (useT() + 0.6) % 1;
  const b = kf(t, [0, 0], [0.02, 0], [0.66, 1], [0.84, 1], [0.98, 1]), sink = ez((t - 0.86) / 0.11), g = ez(t / 0.68) * 0.5 * (t < 0.97 ? 1 : 0), gg = t > 0.97 ? 0 : g, dep = sink * 420;
  const back = ez((t - 0.7) / 0.14) - ez((t - 0.985) / 0.015) * 0, la = arc(gg), ra = arc(1 - gg), home = kf(t, [0, 1], [0.05, 0], [0.68, 0], [0.78, 1]);
  const T1 = [la[0] + (600 - la[0]) * home, la[1] - 8 + (480 - la[1]) * home], T2 = [ra[0] + (1320 - ra[0]) * home, ra[1] - 8 + (480 - ra[1]) * home], pts = (a, c, o) => Array.from({length: 25}, (_, i) => { const p = arc(a + ((c - a) * i) / 24); return [p[0], p[1] + o]; });
  const Half = ({a, c}) => c - a > 0.004 && <g><path d={P([...pts(a, c, 0), ...pts(a, c, 44).reverse()])} fill="#8fb7c9" /><path d={P([...pts(a, c, -3), ...pts(a, c, 12).reverse()])} fill="#eef7f8" />{Array.from({length: 24}, (_, i) => { const u = (i + 0.5) / 24; if (u < a || u > c) return null; const p = arc(u); return <g key={i}><path d={`M${p[0]} ${p[1]}v-62`} stroke="#eef7f8" strokeWidth={7} /><path d={`M${p[0] - 12} ${p[1] + 14}l12 26l12 -26`} stroke="#4d7d93" strokeWidth={5} fill="none" /></g>; })}<path d={P(pts(a, c, -62), false)} stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe6ee" /><stop offset="1" stopColor="#fdeed3" /></linearGradient></defs><rect width={W} height={H} fill="url(#sk)" /><circle cx={960} cy={400} r={150} fill="#fff6e0" /><circle cx={960} cy={400} r={112} fill="#ffd27a" />
{[0, 1, 2].map((i) => <g key={i} transform={`translate(${[420, 1150, 1500][i] + 40 * wave(t, 1, i * 0.3)} ${[170, 130, 220][i]})`}><path d="M-90 30Q-96 -6 -56 -8Q-40 -50 4 -38Q40 -62 62 -18Q104 -16 96 30Z" fill="#0b3a50" opacity={0.12} transform="translate(8 12)" /><path d="M-90 30Q-96 -6 -56 -8Q-40 -50 4 -38Q40 -62 62 -18Q104 -16 96 30Z" fill="#fff" /></g>)}
{HS.map(([x, h, w, c], i) => <g key={i}><path d={`M${x + 10} ${700}V${700 - h + 12}L${x + w / 2 + 10} ${700 - h - 58}L${x + w + 10} ${700 - h + 12}V700Z`} fill="#0b3a50" opacity={0.18} /><path d={`M${x} 700V${700 - h}L${x + w / 2} ${700 - h - 70}L${x + w} ${700 - h}V700Z`} fill={c} />{[0, 1, 2].flatMap((a) => [0, 1].map((q) => 700 - h + 24 + a * 66 < 640 && <rect key={a + '-' + q} x={x + w * 0.2 + q * w * 0.36} y={700 - h + 20 + a * 66} width={w * 0.23} height={38} fill={pulse(t, (i * 0.17 + a * 0.3 + q * 0.5) % 1, 0.2) > 0.4 ? '#fff0a8' : '#274f63'} />))}</g>)}
<g>{[0, 1].map((k) => <path key={k} d={'M-80 ' + (740 + k * 30) + Array.from({length: 27}, (_, i) => `q40 ${-22 + k * 6} 80 0`).join('') + 'V1080H-80Z'} transform={`translate(${(k ? -1 : 1) * ((t * 80 * (k + 1)) % 80) } 0)`} fill={['#2f86a6', '#25718f'][k]} />)}</g>
<g transform={`translate(0 ${dep})`}><Half a={0} c={gg} /><Half a={1 - gg} c={1} /></g>
<g transform={`translate(${-260 + ((t + 0.15) % 1) * 2440} ${838 + 6 * wave(t, 4)}) rotate(${1.6 * wave(t, 3)})`}><path d="M-120 0H130L96 52H-90Z" fill="#0b3a50" opacity={0.3} transform="translate(8 12)" /><path d="M-120 0H130L96 52H-90Z" fill="#fff3df" /><path d="M-120 0H130L124 12H-113Z" fill="#ff7a3d" /><path d="M-40 0V-44H50L66 0Z" fill="#f8d7ae" /><rect x={-22} y={-34} width={28} height={20} fill="#274f63" /><rect x={16} y={-34} width={26} height={20} fill="#274f63" /></g>
{[2, 3].map((k) => <path key={k} d={'M-80 ' + (810 + (k - 2) * 90) + Array.from({length: 27}, () => `q40 ${-18} 80 0`).join('') + 'V1080H-80Z'} transform={`translate(${(k % 2 ? -1 : 1) * ((t * 80 * k) % 80)} 0)`} fill={['', '', '#1b5d78', '#134a62'][k]} />)}
{[-1, 1].map((s) => <g key={s} transform={s > 0 ? 'translate(1920 0) scale(-1 1)' : undefined}><path d="M0 712H690L650 1080H0Z" fill="#0b3a50" opacity={0.25} transform="translate(12 10)" /><path d="M0 700H690L650 1080H0Z" fill="#d8a06b" /><path d="M0 700H690L686 728H0Z" fill="#f8d7ae" />{Array.from({length: 5}, (_, j) => <path key={j} d={`M0 ${770 + j * 62}H${676 - j * 7}`} stroke="#b57d4b" strokeWidth={5} />)}</g>)}
<Ro s={-1} tip={T1} /><Ro s={1} tip={T2} />{home < 0.4 && [T1, T2].map((p, i) => <g key={i}>{Array.from({length: 8}, (_, j) => { const u = (t * 20 + j / 8) % 1, a = (j / 8) * TAU; return <path key={j} d="M0 -9L3 -3L9 0L3 3L0 9L-3 3L-9 0L-3 -3Z" transform={`translate(${p[0] + Math.cos(a) * u * 50} ${p[1] + Math.sin(a) * u * 34 + u * u * 30}) scale(${1.3 - u})`} fill="#ffd23f" />; })}</g>)}
    </svg></AbsoluteFill>
  );
};
