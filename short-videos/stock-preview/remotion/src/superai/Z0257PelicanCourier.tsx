// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Kekunci berkala: kf(t, [masa, nilai], ...) dengan smoothstep, balik ke kekunci pertama di hujung. */
const kf = (t, ...k) => { t = ((t % 1) + 1) % 1; let i = k.length - 1; for (let j = 0; j < k.length; j++) if (k[j][0] <= t) i = j; if (t < k[0][0]) i = k.length - 1; const a = k[i], b = k[(i + 1) % k.length]; const d = (b[0] - a[0] + 1) % 1 || 1; let u = ((t - a[0] + 1) % 1) / d; u = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * u; };
const ez = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); };

/** Pelikan robot membawa bungkusan dalam paruh terbang menyusuri pantai. */
export const Z0257PelicanCourier: React.FC = () => {
  const t = (useT() + 0.05) % 1;
  const f = wave(t, 5), f2 = wave(t, 5, -0.12), y = 480 - 22 * f, op = kf(t, [0, 0.1], [0.3, 0.1], [0.4, 1], [0.52, 1], [0.62, 0.1]), sc = t * 2400, pk = kf(t, [0, 0], [0.36, 0], [0.46, 1], [0.58, 0]);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9c2" /><stop offset="0.6" stopColor="#fff1dd" /></linearGradient><linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59c9cd" /><stop offset="1" stopColor="#1d8ea0" /></linearGradient></defs><rect width={W} height={H} fill="url(#bg)" /><circle cx={360} cy={360} r={150} fill="#ff8f6b" />{[0, 1, 2].map((i) => <rect key={i} x={190} y={400 + i * 34} width={340} height={9 + i * 5} fill="#fff1dd" />)}
{[0, 1, 2].map((i) => { const x = ((i * 800 - sc + 2400) % 2400 + 2400) % 2400 - 300; return <g key={i} transform={`translate(${x} ${[130, 230, 90][i]})`} fill="#fff"><rect x={-120} y={-20} width={250} height={40} rx={20} /><rect x={-60} y={-48} width={130} height={50} rx={25} /></g>; })}
<path d="M0 700H1920V1080H0Z" fill="url(#se)" />{[0, 1, 2, 3].map((i) => { const x = ((i * 600 - sc * 0.5) % 2400 + 2400) % 2400 - 300, h = [90, 60][i % 2]; return <g key={i}><path d={`M${x} 704Q${x + 120} ${704 - h * 1.7} ${x + 260} 704Z`} fill="#3fa48f" /><path d={`M${x + 110} ${704 - h * 0.8}q8 -60 -4 -96m0 0q-40 -18 -64 10m64 -10q-20 -40 -54 -36m54 36q16 -38 52 -30m-52 30q44 -10 62 18`} stroke="#2a7a6a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>; })}
{[0, 1, 2, 3, 4].map((k) => Array.from({length: 9}, (_, i) => { const x = ((i * 300 + k * 130 - sc * (k > 2 ? 2 : 1)) % 2700 + 2700) % 2700 - 300; return <path key={k + '-' + i} d={`M${x} ${760 + k * 56}q30 ${-16 - k * 2} 60 0t60 0`} stroke="#c6f3ee" strokeWidth={6 + k} fill="none" strokeLinecap="round" opacity={0.75} />; }))}
{[0, 1].map((i) => { const x = ((i * 1350 + 500 - sc * 1) % 2400 + 2400) % 2400 - 300; return <g key={i} transform={`translate(${x} ${826 + i * 60 + 6 * wave(t, 4, i * 0.4)}) rotate(${3 * wave(t, 4, 0.2)})`}><path d="M-90 0H90L62 40H-62Z" fill="#ff8f6b" /><path d="M4 -8V-130L80 -8Z" fill="#fff" /><path d="M-6 -8V-100L-56 -8Z" fill="#ffe0cf" /></g>; })}
<ellipse cx={1120} cy={850} rx={230 + 20 * f} ry={17} fill="#0f6475" opacity={0.35} />
<g transform={`translate(1080 ${y}) scale(1.18) rotate(${-3 + 2 * f})`}>
<g transform="translate(-20 -40)"><path d={`M-90 20C-130 ${-120 * f2} -190 ${-250 * f2} -300 ${-300 * f2 - 20}L-250 ${-230 * f2 - 4}L-240 ${-200 * f2 + 20}L-170 ${-150 * f2 + 30}L-150 ${-110 * f2 + 40}L60 40Z`} fill="#9ec3cf" /></g>
<path d="M-230 20L-370 -14L-340 30L-380 64L-220 62Z" fill="#dfe9ec" /><path d="M-240 40Q-170 -60 20 -56Q150 -50 190 10Q150 110 -20 112Q-170 110 -240 40Z" fill="#fff" /><path d="M-240 40Q-60 90 190 10Q150 110 -20 112Q-170 110 -240 40Z" fill="#dbe7eb" />{[-130, -70, -10].map((x) => <circle key={x} cx={x} cy={62} r={7} fill="#8fb4c1" />)}<rect x={30} y={34} width={60} height={34} rx={9} fill="#2e5c6e" />{[0, 1, 2].map((i) => <rect key={i} x={38 + i * 16} y={42} width={10} height={18} rx={3} fill={pulse(t * 4 % 1, i / 3, 0.2) > 0.4 ? '#7dffce' : '#4a8296'} />)}
<path d="M-60 104L-120 142M-20 108L-76 150" stroke="#ff9d3b" strokeWidth={12} strokeLinecap="round" /><path d="M-120 130l-30 6l22 18ZM-76 138l-30 6l22 18Z" fill="#ff9d3b" />
<path d="M130 20Q190 30 200 -40Q206 -110 262 -116" stroke="#fff" strokeWidth={54} fill="none" strokeLinecap="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${172 + i * 6} ${8 - i * 26}l52 ${12 - i * 3}`} stroke="#b6ccd4" strokeWidth={5} />)}
<path d={`M276 -84Q330 ${-30 + 60 * op} 420 ${-20 + 66 * op}Q510 ${-24 + 50 * op} 566 ${-62 + 46 * op}L560 ${-74 + 44 * op}Q420 ${-70 + 34 * op} 276 -96Z`} fill="#ff9d3b" /><g transform={`translate(412 ${-54 + 34 * op - pk * 54}) rotate(${-4 + 6 * pk})`}><rect x={-46} y={-34} width={92} height={66} rx={6} fill="#c98a53" /><path d="M-8 -34H10V32H-8Z" fill="#f2d2a6" /><path d="M-46 -34H46V-20H-46Z" fill="#a86d3a" opacity={0.5} /></g><path d={`M276 -84Q330 ${-20 + 60 * op} 420 ${-10 + 66 * op}Q510 ${-16 + 50 * op} 566 ${-62 + 46 * op}Q510 ${-44 + 44 * op} 420 ${-38 + 50 * op}T276 -70Z`} fill="#ffc07a" /><path d={`M270 -120L566 ${-76 - 16 * op}L570 ${-62 - 16 * op}L274 -90Z`} fill="#ff7f4d" />
<circle cx={262} cy={-116} r={46} fill="#fff" /><path d="M226 -146q-26 -22 -50 -14q14 20 42 30" fill="#ff8f6b" /><circle cx={272} cy={-128} r={18} fill="#2e5c6e" /><circle cx={277} cy={-132} r={7} fill="#7dffce" />
<path d={`M-110 0C-150 ${-150 * f} -130 ${-250 * f - 10} -200 ${-360 * f - 10}L-120 ${-330 * f}L-110 ${-290 * f}L-50 ${-280 * f}L-30 ${-220 * f}L20 ${-200 * f}C50 ${-110 * f} 80 -40 90 10Q0 40 -110 0Z`} fill="#fff" stroke="#c9dbe1" strokeWidth={5} strokeLinejoin="round" /><path d={`M-200 ${-360 * f - 10}L-120 ${-330 * f}L-110 ${-290 * f}L-50 ${-280 * f}L-30 ${-220 * f}L20 ${-200 * f}L10 ${-170 * f}L-120 ${-240 * f}Z`} fill="#2e5c6e" /><circle cx={-10} cy={4} r={17} fill="#ff8f6b" /></g>
    </svg></AbsoluteFill>
  );
};
