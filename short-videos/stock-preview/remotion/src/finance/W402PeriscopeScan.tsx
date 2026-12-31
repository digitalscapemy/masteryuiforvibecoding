import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Periskop loyang muncul dari laut merah berbentuk carta, menoleh meninjau risiko. */
const chart = (x: number) => { const a = [0, -46, 18, -78, -20, -120, -34, -92, 10, -40, 0], u = ((((x / 1920) % 1) + 1) % 1) * 10, i = Math.floor(u), f = u - i; return a[i] + (a[i + 1] - a[i]) * f; };
const sea = (y: number, amp: number, sp: number, ph: number, t: number) => { let d = `M-10 ${H}`; for (let x = -10; x <= 1930; x += 16) d += `L${x} ${(y + chart(x + (t * sp + ph) * 1920) * amp).toFixed(1)}`; return d + `V${H}Z`; };
const top = (d: string) => 'M' + d.slice(d.indexOf('L') + 1).replace(/V1080Z$/, '');
export const W402PeriscopeScan: React.FC = () => {
  const t = useT(), up = 0.5 + 0.5 * wave(t, 1, -0.25), y = 520 - 190 * up + wave(t, 3) * 5, th = 1.05 * wave(t, 2, 0.05), sx = Math.sin(th), cx = Math.cos(th);
  const s1 = sea(700, 0.8, 1, 0.1, t), s2 = sea(800, 0.9, -1, 0.4, t), s3 = sea(930, 0.8, 1, 0.65, t);
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1dfb9" /><stop offset="1" stopColor="#f6c79a" /></linearGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b3610" /><stop offset="0.28" stopColor="#ffe4a0" /><stop offset="0.5" stopColor="#cb9134" /><stop offset="0.85" stopColor="#6d4212" /><stop offset="1" stopColor="#a87530" /></linearGradient>
        <linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8503f" /><stop offset="1" stopColor="#a52c2b" /></linearGradient><linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b8322f" /><stop offset="1" stopColor="#741a22" /></linearGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d1b24" /><stop offset="1" stopColor="#350a14" /></linearGradient>
        <radialGradient id="ln" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#e9fbff" /><stop offset="0.3" stopColor="#5fb7c4" /><stop offset="0.75" stopColor="#124a5c" /><stop offset="1" stopColor="#06202b" /></radialGradient>
        <linearGradient id="ry" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff6d2" stopOpacity="0.75" /><stop offset="1" stopColor="#fff6d2" stopOpacity="0" /></linearGradient>
        <pattern id="ht" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 4.5H9" stroke="#7a3b22" strokeWidth={1.3} opacity={0.18} /></pattern>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      <circle cx={1280} cy={440} r={300} fill="#f0a35f" opacity={0.5} /><circle cx={1280} cy={440} r={220} fill="#ee8648" opacity={0.6} />
      {[[250, 210, 1], [900, 130, 0.7], [1650, 230, 0.9]].map(([x, yy, s], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 24} ${yy}) scale(${s})`} fill="#fbf0d6" stroke="#b9794c" strokeWidth={4}><path d="M-150 30C-190 26 -180 -18 -140 -14C-132 -60 -62 -70 -44 -30C-18 -64 50 -54 54 -12C96 -34 146 -8 134 30Z" /><path d="M-90 10C-60 4 -40 10 -20 14M20 6C40 0 70 4 84 12" fill="none" strokeWidth={3} /></g>)}
      <path d={s1} fill="url(#a)" /><path d={top(s1)} stroke="#ffd9b0" strokeWidth={7} fill="none" strokeLinejoin="round" />
      <g transform={`translate(${1280 + wave(t, 1, 0.3) * 8} ${y})`}>
        {/* sinar lensa */}
        <g transform={`translate(${sx * 70} 0) scale(${sx} 1)`} opacity={Math.abs(sx)}><path d="M60 -34L900 -190V150L60 34Z" fill="url(#ry)" /></g>
        <rect x={-58} y={90} width={116} height={600} fill="url(#tb)" stroke="#3d220a" strokeWidth={6} /><rect x={-74} y={210} width={148} height={40} rx={8} fill="url(#tb)" stroke="#3d220a" strokeWidth={6} /><rect x={-74} y={400} width={148} height={40} rx={8} fill="url(#tb)" stroke="#3d220a" strokeWidth={6} />
        {[-54, -18, 18, 54].map((x) => <g key={x}><circle cx={x} cy={230} r={6} fill="#5b3610" /><circle cx={x} cy={420} r={6} fill="#5b3610" /></g>)}
        <path d="M-58 120V-30C-58 -120 58 -120 58 -30V120Z" fill="url(#tb)" stroke="#3d220a" strokeWidth={6} /><path d="M-32 -78C-20 -96 10 -98 22 -92" stroke="#fff5cf" strokeWidth={8} fill="none" strokeLinecap="round" />
        <g transform={`translate(${sx * 62} 0)`}>
          <path d={`M${-sx * 70} -74H${sx * 34}V74H${-sx * 70}Z`} fill="url(#tb)" stroke="#3d220a" strokeWidth={6} />
          <g transform={`translate(${sx * 36} 0) scale(${0.22 + 0.78 * cx} 1)`}><circle r={88} fill="#4a2b0c" /><circle r={82} fill="url(#tb)" /><circle r={64} fill="#2b1705" /><circle r={57} fill="url(#ln)" />
            <g stroke="#e9fbff" strokeWidth={3} opacity={0.75} fill="none"><path d="M-57 0H-20M20 0H57M0 -57V-20M0 20V57" /><path d={`M-44 ${18}L-26 4L-8 14L10 -16L26 -2L44 -26`} strokeDasharray="150" strokeDashoffset={-300 * t} strokeWidth={4} /></g><ellipse cx={-20} cy={-24} rx={17} ry={10} fill="#fff" opacity={0.75} transform="rotate(-35 -20 -24)" />
            {Array.from({length: 8}, (_, i) => <circle key={i} cx={Math.cos(i * TAU / 8) * 73} cy={Math.sin(i * TAU / 8) * 73} r={5} fill="#5b3610" />)}</g>
        </g>
        <rect width={132} height={700} x={-66} y={-110} fill="url(#ht)" />
      </g>
      <path d={s2} fill="url(#b)" /><path d={top(s2)} stroke="#ffc59b" strokeWidth={8} fill="none" strokeLinejoin="round" /><path d={top(s2)} transform="translate(0 44)" stroke="#e06a55" strokeWidth={4} fill="none" strokeDasharray="90 26" />
      <g transform="translate(1280 772)">{[0, 1, 2].map((i) => { const u = (t * 3 + i / 3) % 1; return <ellipse key={i} rx={80 + u * 190} ry={14 + u * 30} fill="none" stroke="#ffe3c0" strokeWidth={6 * (1 - u)} opacity={1 - u} />; })}</g>
      <path d={s3} fill="url(#c)" /><path d={top(s3)} stroke="#f08a6c" strokeWidth={8} fill="none" strokeLinejoin="round" /><path d={top(s3)} transform="translate(0 50)" stroke="#a53236" strokeWidth={5} fill="none" strokeDasharray="140 30" />
      <rect width={W} height={H} fill="url(#ht)" opacity={0.7} />
    </svg></AbsoluteFill>
  );
};
