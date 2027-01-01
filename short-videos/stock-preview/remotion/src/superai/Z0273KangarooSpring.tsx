// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const INK = '#1c1330';
/** Kanggaru robot melompat dengan kaki spring, pop art titik. */
export const Z0273KangarooSpring: React.FC = () => {
  const t = (useT() + 0.05) % 1;
  const N = 6, u = (t * N) % 1, air = u < 0.72, v = air ? u / 0.72 : 0, hgt = air ? 4 * 290 * v * (1 - v) : 0, sq = air ? 0 : Math.sin(((u - 0.72) / 0.28) * Math.PI), st = air ? 0.25 * Math.sin(Math.PI * v) : 0, sc = t * 2400 * 2, G = 850, X = 880, L = 176 * (1 - sq * 0.55 + st), BY = G - hgt - L - 30, rot = air ? -14 + 30 * v : 16 - 30 * ((u - 0.72) / 0.28), jo = Math.sin(Math.min(1, Math.max(0, air ? v * 1.1 - 0.1 : 0)) * Math.PI) * 44;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><pattern id="d1" width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={13} cy={13} r={6} fill="#ffe14a" /></pattern><pattern id="d2" width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={9} cy={9} r={4.6} fill={INK} fillOpacity={0.28} /></pattern></defs>
<rect width={W} height={H} fill="#3fc4f0" /><circle cx={1420} cy={330} r={240} fill="#ffe14a" stroke={INK} strokeWidth={10} /><path d="M1420 90A240 240 0 0 1 1420 570Z" fill="url(#d2)" /><rect width={W} height={560} fill="url(#d1)" opacity={0.25} />
{[0, 1, 2].map((i) => { const x = ((i * 800 - sc * 0.5) % 2400 + 2400) % 2400 - 300; return <path key={i} transform={`translate(${x} ${[140, 250, 100][i]})`} d="M-120 40Q-160 -10 -100 -22Q-80 -84 -14 -62Q40 -106 82 -42Q150 -40 130 40Z" fill="#fff" stroke={INK} strokeWidth={9} />; })}
{[0, 1, 2, 3].map((i) => { const x = ((i * 600 - sc * 0.5) % 2400 + 2400) % 2400 - 300, w = 210; return <g key={i}><path d={`M${x} 760L${x + 50} ${i % 2 ? 590 : 540}H${x + w + 60}L${x + w + 130} 760Z`} fill="#ff6a4d" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d={`M${x + w - 20} ${i % 2 ? 590 : 540}H${x + w + 60}L${x + w + 130} 760H${x + w}Z`} fill="url(#d2)" /></g>; })}
<path d="M0 750H1920V1080H0Z" fill="#ff8fb0" stroke={INK} strokeWidth={10} /><path d="M0 950H1920V1080H0Z" fill="url(#d2)" />{Array.from({length: 12}, (_, i) => { const x = ((i * 240 - sc) % 2880 + 2880) % 2880 - 400; return i % 2 ? <path key={i} d={`M${x} ${930 + (i % 4) * 22}h110`} stroke={INK} strokeWidth={10} strokeLinecap="round" /> : <path key={i} d={`M${x} 800l-20 -50M${x + 14} 800l4 -66M${x + 28} 800l26 -48`} stroke="#00a37a" strokeWidth={13} strokeLinecap="round" />; })}
<ellipse cx={X + 10} cy={G + 20} rx={170 - hgt * 0.22} ry={17} fill={INK} opacity={0.5} />{!air && [-1, 1].map((s) => [0, 1, 2].map((i) => <path key={s + '-' + i} d={`M${X + s * (110 + i * 30)} ${G + 6 - i * 16}l${s * (40 + 50 * sq)} ${-10 - i * 24}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" />))}
<g transform={`translate(${X} ${BY})`} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
{[26, -14].map((o, k) => <g key={o} transform={`translate(${o} ${L + 14})`}><path d="M-46 16V-4Q-44 -24 -14 -24H60Q96 -20 98 16Z" fill={k ? '#ffe14a' : '#e0a91c'} /></g>)}<path d={'M0 0' + Array.from({length: 9}, (_, i) => `L${i % 2 ? 44 : -44} ${((i + 0.5) / 9) * L}`).join('') + `L0 ${L}`} fill="none" strokeWidth={26} /><path d={'M0 0' + Array.from({length: 9}, (_, i) => `L${i % 2 ? 44 : -44} ${((i + 0.5) / 9) * L}`).join('') + `L0 ${L}`} fill="none" stroke="#c9d6e6" strokeWidth={12} />
<g transform={`rotate(${rot})`}><path d={`M-80 -30Q-220 10 -330 ${90 - rot * 2.2}`} fill="none" strokeWidth={62} /><path d={`M-80 -30Q-220 10 -330 ${90 - rot * 2.2}`} fill="none" stroke="#ff8a2a" strokeWidth={42} />{[0.3, 0.55, 0.8].map((q) => <circle key={q} cx={-80 - 250 * q} cy={-30 + 20 * q + (100 - rot * 2.2) * q * q} r={9} fill="#ffe14a" strokeWidth={6} />)}
<path d="M-120 -10Q-130 -130 0 -230Q70 -270 110 -200Q140 -60 60 20Q-40 70 -120 -10Z" fill="#ff8a2a" /><path d="M-120 -10Q-40 70 60 20Q120 -40 122 -130Q80 -20 -20 -10Q-80 0 -120 -10Z" fill="url(#d2)" stroke="none" /><circle cx={-44} cy={-14} r={46} fill="#ffe14a" /><circle cx={-44} cy={-14} r={15} fill={INK} />
<g transform={`translate(74 ${-96 - jo})`}><path d="M-34 -30L-44 -84L-14 -50M14 -50L40 -84L34 -30" fill="#ffb27a" strokeWidth={7} /><circle cy={-22} r={42} fill="#ffb27a" strokeWidth={8} /><circle cx={4} cy={-28} r={8} fill={INK} stroke="none" /><circle cx={28} cy={-28} r={8} fill={INK} stroke="none" /><path d="M8 -8q10 9 20 0" fill="none" strokeWidth={5} /></g><path d="M14 -110Q80 -80 132 -116Q140 -30 80 0Q20 -10 14 -110Z" fill="#fff" /><path d="M30 -84h74" strokeWidth={6} />
<path d={`M90 -180Q160 -160 ${176} ${-110 + 12 * wave(t, 12)}`} fill="none" strokeWidth={40} /><path d={`M90 -180Q160 -160 ${176} ${-110 + 12 * wave(t, 12)}`} fill="none" stroke="#ff8a2a" strokeWidth={21} />
<g transform={`translate(110 -250) rotate(${-rot * 0.7})`}><path d={`M-30 -60L${-76 - sq * 20} ${-196 + sq * 30}L-4 -90ZM20 -70L${10 - sq * 20} ${-210 + sq * 30}L56 -74Z`} fill="#ff8a2a" /><path d="M-54 -40Q-50 -100 20 -96Q70 -90 92 -50L150 -30Q172 -6 148 14L40 30Q-56 30 -54 -40Z" fill="#ff8a2a" /><path d="M92 -50L150 -30Q172 -6 148 14L96 20Z" fill="#fff" /><circle cx={34} cy={-46} r={23} fill="#fff" strokeWidth={8} /><circle cx={42} cy={-44} r={9} fill={INK} stroke="none" /><circle cx={156} cy={-18} r={11} fill={INK} stroke="none" /></g></g></g>
    </svg></AbsoluteFill>
  );
};
