import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Exploded view: sebutir padi berpisah jadi sekam, dedak, endosperma dan embrio, kemudian bercantum semula. */
const L = 318, B = 112;
/** Bentuk butir padi: hujung kiri tumpul, kanan tirus. */
const grain = (k: number, tip = 0) => { const a = L * k, b = B * k; return `M${-a} ${b * 0.1}C${-a} ${-b * 0.72} ${-a * 0.5} ${-b} ${a * 0.05} ${-b}C${a * 0.55} ${-b * 0.96} ${a * 0.86} ${-b * 0.5} ${a + tip} ${-b * 0.06}C${a * 0.86} ${b * 0.52} ${a * 0.5} ${b * 0.98} 0 ${b}C${-a * 0.55} ${b} ${-a} ${b * 0.76} ${-a} ${b * 0.1}Z`; };
const half = (k: number, up: boolean) => { const a = L * k, b = B * k; return up ? `M${-a} ${b * 0.1}C${-a} ${-b * 0.72} ${-a * 0.5} ${-b} ${a * 0.05} ${-b}C${a * 0.55} ${-b * 0.96} ${a * 0.86} ${-b * 0.5} ${a + 34} ${-b * 0.06}C${a * 0.6} ${b * 0.2} ${-a * 0.5} ${b * 0.26} ${-a} ${b * 0.1}Z` : `M${-a} ${b * 0.1}C${-a * 0.5} ${b * 0.26} ${a * 0.6} ${b * 0.2} ${a + 10} ${-b * 0.06}C${a * 0.86} ${b * 0.52} ${a * 0.5} ${b * 0.98} 0 ${b}C${-a * 0.55} ${b} ${-a} ${b * 0.76} ${-a} ${b * 0.1}Z`; };
const Husk: React.FC<{up: boolean; f: string}> = ({up, f}) => {
  const id = up ? 'hu' : 'hl';
  return (
    <g>
      <clipPath id={id}><path d={half(1.16, up)} /></clipPath>
      <path d={half(1.16, up)} fill={f} stroke="#8a5a1c" strokeWidth={3} />
      <g clipPath={`url(#${id})`}>
        {[-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7].map((v, i) => <path key={i} d={`M${-L * 1.16} ${B * 0.1}C${-L * 0.7} ${B * 1.3 * v} ${L * 0.6} ${B * 1.3 * v} ${L * 1.2} 0`} stroke={i % 2 ? '#fff0b0' : '#99621d'} strokeWidth={i % 2 ? 5 : 3.4} fill="none" opacity={0.55} />)}
        {Array.from({length: 190}, (_, i) => { const r = mulberry32(i + (up ? 1 : 500)), x = (r() * 2 - 1) * L * 1.1, y = up ? -r() * B * 1.1 + 12 : r() * B * 1.1; return <path key={i} d={`M${x} ${y}l${10 + r() * 12} ${-3 - r() * 4}`} stroke={r() > 0.5 ? '#fff6cc' : '#8a5a1c'} strokeWidth={1.8} opacity={0.55} strokeLinecap="round" />; })}
      </g>
      {up && Array.from({length: 26}, (_, i) => { const u = i / 25, x = -L * 0.9 + u * L * 1.9, y = -B * 1.16 * Math.sqrt(Math.max(0, 1 - ((x - 10) / (L * 1.22)) ** 2)); return <path key={i} d={`M${x} ${y + 3}l${4 + (i % 3) * 2} ${-13 - (i % 4) * 3}`} stroke="#d9a84a" strokeWidth={2.2} strokeLinecap="round" />; })}
      {up && <path d={`M${L * 1.16 + 30} ${-B * 0.07}C${L * 1.5} ${-B * 0.16} ${L * 1.75} ${-B * 0.34} ${L * 1.92} ${-B * 0.62}`} stroke="#c9953a" strokeWidth={5} fill="none" strokeLinecap="round" />}
    </g>
  );
};

export const F231RiceExploded: React.FC = () => {
  const t = useT(), c = 0.5 - 0.5 * Math.cos(TAU * t), e = c * c * (3 - 2 * c), k = 0.015 + e * 0.985;
  // paksi letupan condong: kiri bawah ke kanan atas
  const at = (d: number): string => `translate(${780 + d * 62 * k} ${535 + d * 200 * k + wave(t, 2, d * 0.13) * 5}) rotate(${-13 + d * 2.2 * k})`;
  const Ring: React.FC<{y: number; o: number}> = ({y, o}) => <ellipse cx={0} cy={y} rx={L * 0.6} ry={14} fill="#7a5a34" opacity={o} />;
  return (
    <AbsoluteFill style={{background: '#eef0ea'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.45" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#e9ece4" /><stop offset="1" stopColor="#c3cbbf" /></radialGradient>
          <linearGradient id="h1" x1="0" y1="0" x2="0.15" y2="1"><stop offset="0" stopColor="#ffe08c" /><stop offset="0.5" stopColor="#e6ad43" /><stop offset="1" stopColor="#a86a1e" /></linearGradient>
          <linearGradient id="h2" x1="0" y1="0" x2="0.1" y2="1"><stop offset="0" stopColor="#c98a30" /><stop offset="0.5" stopColor="#dca344" /><stop offset="1" stopColor="#8f5617" /></linearGradient>
          <radialGradient id="br" cx="0.4" cy="0.2" r="0.95"><stop offset="0" stopColor="#d99a64" /><stop offset="0.5" stopColor="#a8623a" /><stop offset="1" stopColor="#6e3518" /></radialGradient>
          <radialGradient id="en" cx="0.38" cy="0.2" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#f6efdf" /><stop offset="1" stopColor="#c9b994" /></radialGradient>
          <radialGradient id="ge" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#ffe9a0" /><stop offset="0.6" stopColor="#efb84c" /><stop offset="1" stopColor="#b57820" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#4d4a38" stopOpacity="0.42" /><stop offset="1" stopColor="#4d4a38" stopOpacity="0" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="0.4" stopColor="#fff" stopOpacity="0.95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* gelang teknikal latar */}
        <g fill="none" stroke="#9aa892" opacity={0.5}><circle cx={780} cy={540} r={470} strokeWidth={2} /><circle cx={780} cy={540} r={440} strokeWidth={12} strokeDasharray="3 25.8" transform={`rotate(${t * 30} 780 540)`} /><circle cx={780} cy={540} r={400} strokeWidth={2} strokeDasharray="14 12" /></g>
        <ellipse cx={810} cy={1010} rx={520} ry={42} fill="url(#sh)" opacity={0.65 + 0.35 * e} />
        {/* paksi putus-putus */}
        <path d={`M${780 - 2.3 * 62 * k} ${540 - 2.3 * 200 * k}L${780 + 2 * 62 * k} ${540 + 2 * 200 * k}`} stroke="#8a7a52" strokeWidth={3} strokeDasharray="12 12" opacity={e * 0.8} />
        {/* susunan: bawah ke atas */}
        <g transform={at(1.7)}><Husk up={false} f="url(#h2)" /></g>
        <g transform={at(0.62)}>
          <path d={grain(1.02)} fill="url(#br)" stroke="#54260f" strokeWidth={2.4} /><path d={`M${-L * 0.84} ${-B * 0.34}C${-L * 0.4} ${-B * 0.86} ${L * 0.4} ${-B * 0.86} ${L * 0.8} ${-B * 0.36}`} stroke="url(#gl)" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.6} />
          {[-0.4, 0, 0.4].map((v, i) => <path key={i} d={`M${-L * 0.94} ${B * 0.1}C${-L * 0.5} ${B * 1.25 * v} ${L * 0.6} ${B * 1.25 * v} ${L * 0.98} 0`} stroke="#6e3518" strokeWidth={4} fill="none" opacity={0.4} />)}
          {/* rongga endosperma */}
          <path d={grain(0.84)} fill="#5e2c12" opacity={0.5 * e} transform="translate(0 -8)" /><path d={grain(0.78)} fill="#8d4d28" opacity={0.6 * e} transform="translate(0 0)" />
        </g>
        <g transform={at(-0.42)}><Ring y={B * 1.05} o={0.2 * e} />
          <path d={`M${-L * 0.92} ${B * 0.3}C${-L * 0.98} ${-B * 0.5} ${-L * 0.5} ${-B * 0.94} ${L * 0.05} ${-B * 0.94}C${L * 0.52} ${-B * 0.9} ${L * 0.8} ${-B * 0.46} ${L * 0.93} ${-B * 0.05}C${L * 0.8} ${B * 0.5} ${L * 0.46} ${B * 0.93} 0 ${B * 0.95}C${-L * 0.3} ${B * 0.95} ${-L * 0.5} ${B * 0.9} ${-L * 0.6} ${B * 0.7}C${-L * 0.66} ${B * 0.42} ${-L * 0.78} ${B * 0.3} ${-L * 0.92} ${B * 0.3}Z`} fill="url(#en)" stroke="#b5a47c" strokeWidth={2.4} />
          <path d={`M${-L * 0.74} ${-B * 0.36}C${-L * 0.4} ${-B * 0.8} ${L * 0.36} ${-B * 0.8} ${L * 0.72} ${-B * 0.32}`} stroke="url(#gl)" strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d={`M${-L * 0.5} ${B * 0.36}C${-L * 0.1} ${B * 0.6} ${L * 0.4} ${B * 0.5} ${L * 0.66} ${B * 0.2}`} stroke="#d9c9a0" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
          <g transform={`translate(${-L * 0.8 - e * 150} ${B * 0.62 + e * 34}) rotate(${-24 * e}) scale(1.06)`}><path d="M-46 -8C-44 -36 -10 -42 14 -28C40 -14 52 8 44 24C30 40 -10 38 -30 24C-42 14 -48 4 -46 -8Z" fill="url(#ge)" stroke="#94601a" strokeWidth={2.4} /><path d="M-30 -10C-14 -22 6 -18 20 -6M-26 4C-10 14 14 16 32 14" stroke="#94601a" strokeWidth={2.6} fill="none" opacity={0.6} strokeLinecap="round" /><ellipse cx={-14} cy={-20} rx={15} ry={5} fill="#fff" opacity={0.75} transform="rotate(-10 -14 -20)" /></g>
        </g>
        <g transform={at(-1.62)}><g opacity={1}><Husk up f="url(#h1)" /><path d={`M${-L * 0.9} ${-B * 0.36}C${-L * 0.4} ${-B * 1.0} ${L * 0.5} ${-B * 1.0} ${L * 0.96} ${-B * 0.34}`} stroke="url(#gl)" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} /></g></g>
        {/* garis penunjuk tanpa teks */}
        {[[-1.62, 1], [-0.42, 0.9], [0.62, 1.02], [1.7, 1.1]].map(([d, w], i) => { const x = 780 + d * 62 * k + L * w * 0.86, y = 535 + d * 200 * k - 44, a = Math.max(0, e * 1.6 - 0.6); return <g key={i} opacity={a}><path d={`M${x} ${y}L${x + 70} ${y - 34}H${x + 70 + 190 * a}`} stroke="#6f7f68" strokeWidth={3} fill="none" /><circle cx={x} cy={y} r={7} fill="#fff" stroke="#6f7f68" strokeWidth={3} /><rect x={x + 82} y={y - 66} width={150 * a} height={11} rx={5} fill={['#e6ad43', '#e9dfc4', '#a8623a', '#c98a30'][i]} stroke="#6f7f68" strokeWidth={1.4} /></g>; })}
        {Array.from({length: 40}, (_, i) => { const r = mulberry32(i + 900), a = r() * TAU, q = 200 + r() * 330; return <circle key={i} cx={780 + Math.cos(a) * q * (0.3 + 0.7 * e)} cy={540 + Math.sin(a) * q * 0.8 * (0.3 + 0.7 * e) + wave(t, 1, r()) * 14} r={1.6 + r() * 3.4} fill={i % 2 ? '#d9a84a' : '#b78a5c'} opacity={0.6 * e} />; })}
      </svg>
    </AbsoluteFill>
  );
};
