// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';


const r = mulberry32(365), TR3 = [0, 1, 2].map((l) => Array.from({length: 7 - l}, (_, i) => [(i + 0.5) * (1920 / (7 - l)) + (r() - 0.5) * 120, [620, 730, 900][l], (0.75 + r() * 0.4) * [0.75, 1, 1.4][l], r()])), FF = Array.from({length: 190}, () => { const l = Math.floor(r() * 3), T = TR3[l][Math.floor(r() * TR3[l].length)], a = r() * TAU, q = Math.sqrt(r()); return [T[0] + Math.cos(a) * q * 190 * T[2], T[1] - 210 * T[2] + Math.sin(a) * q * 120 * T[2], 0.6 + l * 0.35 + r() * 0.3, r(), l]; });
/** Kunang-kunang berkelip serentak secara bergelombang di tebing bakau, siluet berlapis. */
export const Z0365FireflySync: React.FC = () => {
  const t = (useT() + 0.4) % 1;
  const syn = 0.5 - 0.5 * Math.cos(TAU * t), fb = (x, p) => { const d = (x / 1920) * 0.55 * (1 - syn * 0.85) + p * (1 - syn) * 0.45; return Math.pow(0.5 + 0.5 * Math.cos(TAU * (t * 5 - d)), 4); }, tree = (x, y, s, p, c, l) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill={c}><path d="M-9 0L-6 -150H8L10 0Z" /><g stroke={c} strokeWidth={9} fill="none" strokeLinecap="round"><path d="M0 -70Q-50 -60 -64 30M0 -60Q46 -50 66 30M-2 -46Q-26 -30 -30 30M2 -40Q24 -26 30 30M0 -130L-60 -190M0 -140L64 -200" /></g>{[[-90, -210, 92, 52], [0, -270, 116, 66], [96, -216, 94, 54], [-40, -190, 104, 50], [46, -188, 100, 48]].map(([a, b, q, w], i) => <ellipse key={i} cx={a + 5 * wave(t, 1, p + i * 0.1)} cy={b} rx={q} ry={w} />)}</g>;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#04110f" /><stop offset="0.7" stopColor="#0e3b34" /><stop offset="1" stopColor="#1d5c4a" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#fbffc0" /><stop offset="0.2" stopColor="#e6ff5a" stopOpacity="0.8" /><stop offset="1" stopColor="#c8ff3a" stopOpacity="0" /></radialGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123f38" /><stop offset="1" stopColor="#020a0a" /></linearGradient></defs><rect width={W} height={H} fill="url(#sk)" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 1187) % 1920} cy={(i * i * 31 + i * 43) % 420} r={1 + (i % 3) * 0.8} fill="#dff5e0" opacity={0.25 + 0.4 * (0.5 + 0.5 * wave(t, 2, i * 0.21))} />)}<circle cx={1560} cy={170} r={56} fill="#e9f5d6" opacity={0.85} /><circle cx={1536} cy={156} r={52} fill="#08201c" />
{TR3[0].map(([x, y, s, p]) => tree(x, y, s, p, '#12463c', 0))}<rect y={640} width={W} height={440} fill="url(#wt)" />{FF.map(([x, y, s, p, l], i) => { const b = fb(x, p), Y = l === 0 ? 1290 - y : 1380 - y; return b > 0.05 && Y < 1080 && Y > 650 ? <ellipse key={i} cx={x + 12 * wave(t, 2, p)} cy={Y} rx={26 * s} ry={5 * s} fill="#d8ff5a" opacity={b * 0.4} /> : null; })}{Array.from({length: 16}, (_, i) => <rect key={i} x={(i * 263) % 1700 + 20 * wave(t, 1, i * 0.2)} y={670 + i * 24} width={120 + (i % 4) * 60} height={3} rx={1.5} fill="#5fb09a" opacity={0.2} />)}
{[0, 1, 2].map((l) => <g key={l}>{l > 0 && TR3[l].map(([x, y, s, p]) => tree(x, y, s, p, ['', '#0a2e28', '#041613'][l], l))}{l === 2 && <path d="M0 950Q300 905 640 940T1300 935T1920 915V1080H0Z" fill="#041613" />}{FF.filter((f) => f[4] === l).map(([x, y, s, p], i) => { const b = fb(x, p), X = x + 15 * wave(t, 1, p) + 8 * wave(t, 2, p * 3), Y = y + 12 * wave(t, 2, p + 0.3); return <g key={i}><circle cx={X} cy={Y} r={(20 + 24 * b) * s} fill="url(#g)" opacity={0.16 + 0.84 * b} /><circle cx={X} cy={Y} r={4.6 * s} fill="#fdffd0" opacity={0.3 + 0.7 * b} /></g>; })}</g>)}
    </svg></AbsoluteFill>
  );
};
