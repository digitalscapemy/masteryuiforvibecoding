// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };
const lerp = (a, b, u) => a + (b - a) * u;
const SL = []; for (let L = 0; L < 3; L++) { const n = 3 - L, y = 866 - L * 196, x0 = 1180 - (n - 1) * 62; for (let i = 0; i < n; i++) { SL.push([x0 + i * 124 - 31, y - 92, 18]); SL.push([x0 + i * 124 + 31, y - 92, -18]); } for (let i = 0; i < n - 1; i++) SL.push([x0 + i * 124 + 62, y - 191, 90]); }
const N = SL.length, DECK = [560, 856], r = mulberry32(216), SC = SL.map(() => [r(), r() - 0.5]);
const Card = ({x, y, a, i}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><rect x={-8} y={-98} width={16} height={196} rx={6} fill="#fffaf0" stroke="#c9b894" strokeWidth={2} /><rect x={-8} y={-98} width={7} height={196} rx={3} fill={i % 2 ? '#d8433b' : '#23406e'} /></g>;
/** Penggenggam membina menara daun kosong tiga tingkat, kemudian daun berterbangan balik ke timbunan. */
export const Z0216CardTower: React.FC = () => {
  const t = (useT() + 0.79) % 1;
  const S = 0.76 / N, cur = Math.min(N - 1, Math.floor(t / S)), cu = t / S - cur;
  const pos = SL.map(([x, y, a], i) => { const q = (t - i * S) / S; let u = ez((q - 0.3) / 0.42), X = lerp(DECK[0], x, u), Y = lerp(DECK[1] - 30, y, u) - Math.sin(Math.PI * u) * 130, A = lerp(90, a, u); const f = ez((t - 0.86 - SC[i][0] * 0.04) / 0.1); if (f > 0) { X = lerp(x, DECK[0], f) + Math.sin(Math.PI * f) * SC[i][1] * 260; Y = lerp(y, DECK[1] - 30, f) - Math.sin(Math.PI * f) * (170 + SC[i][0] * 260); A = lerp(a, 90 + 360 * (i % 2 ? 1 : -1), f); } return [X, Y, A, q > 0.28 || t > 0.8, f]; });
  const inb = t < 0.76, c = pos[cur], carry = inb && cu > 0.28 && cu < 0.74, prev = cur ? SL[cur - 1] : [820, 420], rest = [860, 300];
  let hx, hy; const grabY = DECK[1] - 30; if (inb) { if (cu < 0.28) { const u = ez(cu / 0.28); hx = lerp(cur ? prev[0] : rest[0], DECK[0], u); hy = lerp(cur ? prev[1] - 150 : rest[1], grabY, u) - Math.sin(Math.PI * u) * 150; } else { hx = c[0]; hy = c[1]; if (cu > 0.74) hy -= ez((cu - 0.74) / 0.26) * 150; } } else { const u = ez((t - 0.76) / 0.1), l = SL[N - 1]; hx = lerp(l[0], rest[0], u); hy = lerp(l[1] - 150, rest[1], u); }
  const tow = (t > 0.76 && t < 0.86) ? Math.sin((t - 0.76) * 120) * 0.5 * (t - 0.76) * 10 : 0;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><radialGradient id="bg" cx="0.6" cy="0.5" r="0.9"><stop offset="0" stopColor="#3d8f6b" /><stop offset="1" stopColor="#14503a" /></radialGradient></defs><rect width={W} height={H} fill="url(#bg)" />
{Array.from({length: 9}, (_, i) => Array.from({length: 17}, (_, j) => <path key={i + '-' + j} d="M0 -13L11 0L0 13L-11 0Z" transform={`translate(${j * 120 + (i % 2) * 60} ${i * 96 + 20})`} fill="#fff" opacity={0.045} />))}
<path d="M0 866H1920V1080H0Z" fill="#8a4a2a" /><path d="M0 866H1920V892H0Z" fill="#b86a40" /><path d="M0 920H1920M0 990H1920" stroke="#753c20" strokeWidth={5} /><path d="M980 892H1560L1420 1080H760Z" fill="#000" opacity={0.14} />
<rect x={452} y={846} width={216} height={22} rx={5} fill="#23406e" />{Array.from({length: N}, (_, i) => { const p = pos[i], ind = !p[3] || p[4] >= 1; return ind && <rect key={i} x={462} y={844 - ((N - i) % N) * 1.6 - 3} width={196} height={4} fill={i % 2 ? '#fffaf0' : '#e5d7b8'} />; })}
<g transform={`rotate(${tow} 1180 866)`}>{pos.map((p, i) => p[3] && p[4] < 1 && !(i === cur && inb && carry) && <Card key={i} x={p[0]} y={p[1]} a={p[2]} i={i} />)}</g>{carry && <Card x={c[0]} y={c[1]} a={c[2]} i={cur} />}
{(() => { const top = -30, bx = 900 + (hx - 900) * 0.35, el = [(bx + hx) / 2 - 90, hy * 0.35 + 40]; return <g strokeLinecap="round" strokeLinejoin="round"><path d={`M${bx} ${top}L${el[0]} ${el[1]}L${hx} ${hy - 84}`} stroke="#0d3a29" strokeWidth={52} fill="none" /><path d={`M${bx} ${top}L${el[0]} ${el[1]}L${hx} ${hy - 84}`} stroke="#f4ede0" strokeWidth={38} fill="none" /><circle cx={el[0]} cy={el[1]} r={31} fill="#d8433b" /><circle cx={el[0]} cy={el[1]} r={12} fill="#f4ede0" /><rect x={hx - 38} y={hy - 112} width={76} height={42} rx={12} fill="#d8433b" />{[-1, 1].map((s) => <path key={s} d={`M${hx + s * 26} ${hy - 72}L${hx + s * (carry ? 24 : 34)} ${hy - 30}L${hx + s * (carry ? 12 : 26)} ${hy + 4}`} stroke="#0d3a29" strokeWidth={14} fill="none" />)}</g>; })()}
    </svg></AbsoluteFill>
  );
};
