import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: roti mengembang seperti belon dengan hos angin, jahitan menegang, kemudian mengempis berpusing. */
const r = mulberry32(17), X = 720, B = 850;
const SEED = Array.from({length: 46}, () => ({x: r() * 2 - 1, y: r(), a: r() * 180, s: 0.8 + r() * 0.6}));
const DENT = Array.from({length: 22}, () => ({x: r() * W, y: r() * 760, s: 30 + r() * 60, a: r() * 180}));

export const W152LoafInflate: React.FC = () => {
  const t = (useT() + 0.68) % 1, K = 5, s = t < 0.72 ? (t / 0.72) * K : K, n = Math.floor(s), u = s - n, ez = u < 0.45 ? 1 - (1 - u / 0.45) ** 3 : 1, over = u < 0.7 ? Math.sin(u * 14) * Math.exp(-u * 7) * 0.12 : 0, def = t > 0.76 ? Math.min(1, (t - 0.76) / 0.2) : 0, lv = t < 0.72 ? (n + ez + over) / K : 1 - def * def * (3 - 2 * def), wob = t > 0.76 ? Math.sin((t - 0.76) * 190) * (1 - def) * 5 : 0;
  const w = 210 + lv * 170, h = 190 + lv * 330, puff = lv * 60, top = B - h, st = 0.35 + lv * 0.65, foot = t < 0.72 ? Math.max(0, 1 - Math.abs(u - 0.16) / 0.16) : 0;
  const body = `M${X - w} ${B - 24}C${X - w - puff} ${B - h * 0.42} ${X - w - puff * 0.9} ${top + h * 0.2} ${X - w * 0.62} ${top + 14}C${X - w * 0.3} ${top - 26} ${X + w * 0.3} ${top - 26} ${X + w * 0.62} ${top + 14}C${X + w + puff * 0.9} ${top + h * 0.2} ${X + w + puff} ${B - h * 0.42} ${X + w} ${B - 24}Q${X + w - 8} ${B} ${X + w - 40} ${B}H${X - w + 40}Q${X - w + 8} ${B} ${X - w} ${B - 24}Z`;
  return (
    <AbsoluteFill style={{background: '#a9c9e8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".35" r=".9"><stop offset="0" stopColor="#cfe3f6" /><stop offset=".6" stopColor="#a5c6e6" /><stop offset="1" stopColor="#7aa3cd" /></radialGradient>
          <radialGradient id="lf" cx=".36" cy=".25" r=".85"><stop offset="0" stopColor="#ffd08a" /><stop offset=".4" stopColor="#e79a45" /><stop offset=".8" stopColor="#bb6a24" /><stop offset="1" stopColor="#8d4a15" /></radialGradient>
          <linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6d9a6" stopOpacity="0" /><stop offset="1" stopColor="#f9e2b8" /></linearGradient><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f5b9a0" /><stop offset="1" stopColor="#d98a70" /></linearGradient><clipPath id="c"><path d={body} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{DENT.map((d, i) => <ellipse key={i} cx={d.x} cy={d.y} rx={d.s} ry={d.s * 0.5} transform={`rotate(${d.a} ${d.x} ${d.y})`} fill="#fff" opacity={0.07} />)}
        <path d="M0 836C600 818 1300 822 1920 838V1080H0Z" fill="url(#tb)" /><path d="M0 838C600 820 1300 824 1920 840" stroke="#ffd9c8" strokeWidth={10} fill="none" />
        <ellipse cx={X + 40} cy={B + 14} rx={w * 1.32} ry={46} fill="#8d4a3a" opacity={0.35} />
        {/* pam kaki */}
        <path d={`M1400 880C1300 950 1180 ${930 + foot * 26} ${X + w - 6} ${B - 40}`} stroke="#3f6b9c" strokeWidth={38} fill="none" strokeLinecap="round" /><path d={`M1400 872C1300 940 1180 ${920 + foot * 26} ${X + w - 6} ${B - 48}`} stroke="#6fa0d2" strokeWidth={13} fill="none" strokeLinecap="round" />{t < 0.72 && u < 0.6 && [0, 1].map((i) => { const q = Math.min(1, u * 2 - i * 0.2); if (q < 0) return null; const a = 1 - q; return <circle key={i} cx={a * a * 1400 + 2 * a * q * 1230 + q * q * (X + w)} cy={a * a * 880 + 2 * a * q * 985 + q * q * (B - 44)} r={30 * Math.sin(Math.PI * Math.min(1, q))} fill="#5687ba" />; })}
        <g transform="translate(1500 880)"><ellipse cx={14} cy={66} rx={190} ry={26} fill="#8d4a3a" opacity={0.35} /><path d="M-140 30H150Q170 30 170 48T150 66H-140Q-160 66 -160 48T-140 30Z" fill="#e25f5a" />{[0, 1, 2, 3].map((i) => { const q = 1 - foot * 0.62; return <ellipse key={i} cx={0} cy={22 - i * 34 * q} rx={104 - i * 5} ry={24} fill={i % 2 ? '#f6c84f' : '#e0a62e'} />; })}<g transform={`rotate(${-foot * 8})`}><rect x={-128} y={-122 + foot * 84} width={256} height={42} rx={20} fill="#e25f5a" /><rect x={-110} y={-116 + foot * 84} width={200} height={12} rx={6} fill="#ff9c94" /></g></g>
        {/* roti */}
        <g transform={`rotate(${wob} ${X} ${B})`}>
          <path d={body} fill="url(#lf)" stroke="#a95f20" strokeWidth={5} /><g clipPath="url(#c)"><rect x={X - w - 100} y={B - 90} width={w * 2 + 200} height={90} fill="url(#bs)" opacity={0.75} />
            {SEED.map((q, i) => { const x = X + q.x * w * 0.92, y = top + 20 + q.y * h * 0.5; return <g key={i} transform={`translate(${x} ${y}) rotate(${q.a}) scale(${q.s * (0.8 + lv * 0.35)})`}><ellipse cx={2} cy={3} rx={13} ry={7} fill="#8d4a15" opacity={0.5} /><ellipse rx={13} ry={7} fill="#fdeac4" /></g>; })}</g>
          {/* belahan + jahitan */}
          {[-0.5, 0, 0.5].map((q, i) => { const x = X + q * w * 1.12, y = top + 46 + Math.abs(q) * 50 + h * 0.06, l = 74 + lv * 66, g = 8 + st * 24; return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 34})`}><path d={`M0 ${-l * 0.5}C${g} ${-l * 0.2} ${g} ${l * 0.3} 0 ${l * 0.6}C${-g} ${l * 0.3} ${-g} ${-l * 0.2} 0 ${-l * 0.5}Z`} fill="#f9dda8" stroke="#a95f20" strokeWidth={5} />{[-0.28, -0.05, 0.18, 0.4].map((v) => <path key={v} d={`M${-g - 9} ${l * v}L${g + 9} ${l * v + 6}`} stroke="#5687ba" strokeWidth={8} strokeLinecap="round" />)}</g>; })}
          <path d={`M${X - w * 0.86} ${B - h * 0.45}C${X - w * 0.9} ${top + h * 0.26} ${X - w * 0.66} ${top + 44} ${X - w * 0.36} ${top + 24}`} stroke="#fff1cf" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.65} />
          <ellipse cx={X + w - 4} cy={B - 44} rx={20} ry={28} fill="#3f6b9c" />
        </g>
        {def > 0 && def < 1 && Array.from({length: 7}, (_, i) => { const q = (def * 3 + i / 7) % 1; return <ellipse key={i} cx={X + w + 30 + q * 230} cy={B - 60 - q * 90 + (i % 3) * 26} rx={26 * (0.4 + q)} ry={20 * (0.4 + q)} fill="#fff" opacity={0.75 * (1 - q)} />; })}
        {lv > 0.7 && [-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M${X + d * (w + puff + 30)} ${B - h * (0.35 + i * 0.22)}l${d * 46} ${(1 - i) * 18}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={(lv - 0.7) * 3} />))}<circle r={0} cx={TAU} />
      </svg>
    </AbsoluteFill>
  );
};
