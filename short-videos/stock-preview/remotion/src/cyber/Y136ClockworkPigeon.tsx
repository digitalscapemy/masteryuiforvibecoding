import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Steampunk: merpati pos mekanikal terbang di atas kota bercerobong sambil membawa surat bermeterai. */
const gear = (r: number, n: number, d: number) => 'M' + Array.from({length: n * 4}, (_, i) => { const a = ((i + 0.5) / (n * 4)) * TAU, R = i % 4 < 2 ? r + d : r; return `${(Math.cos(a) * R).toFixed(1)} ${(Math.sin(a) * R).toFixed(1)}`; }).join('L') + 'Z';
const Gear: React.FC<{x: number; y: number; r: number; n: number; a: number; c?: string}> = ({x, y, r, n, a, c = 'url(#br)'}) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={gear(r, n, r * 0.2)} fill={c} stroke="#3c2408" strokeWidth={3} /><circle r={r * 0.62} fill="#4a2d0c" />{[0, 60, 120].map((q) => <rect key={q} x={-r * 0.62} y={-r * 0.09} width={r * 1.24} height={r * 0.18} fill="#d8a648" transform={`rotate(${q})`} />)}<circle r={r * 0.2} fill="#ffe2a0" stroke="#3c2408" strokeWidth={2} /></g>;

const Wing: React.FC<{f: number; far?: boolean}> = ({f, far}) => (
  <g transform={`scale(1 ${f})`}>
    {Array.from({length: 9}, (_, i) => { const a = -150 + i * 13, L = 430 - Math.abs(i - 2) * 26; return <g key={i} transform={`rotate(${a})`}><path d={`M20 -16L${L * 0.7} -26Q${L} -20 ${L} 4Q${L * 0.8} 24 20 16Z`} fill={far ? '#6d5a2c' : i % 2 ? 'url(#br)' : 'url(#gn)'} stroke="#3c2408" strokeWidth={4} /><path d={`M40 0H${L - 40}`} stroke="#3c2408" strokeWidth={3} opacity={0.6} />{!far && [0.35, 0.6].map((k) => <circle key={k} cx={L * k} cy={-9} r={4.5} fill="#ffe2a0" />)}</g>; })}
    <path d="M-250 -160L30 40L70 -20L-200 -210Z" fill={far ? '#594822' : '#8a5a1c'} stroke="#3c2408" strokeWidth={5} strokeLinejoin="round" />
  </g>
);

export const Y136ClockworkPigeon: React.FC = () => {
  const t = useT();
  const k = wave(t, 8), f = 0.18 + 0.82 * (0.5 + 0.5 * k) * 1 - 0.5 * (0.5 - 0.5 * k), y = 470 - wave(t, 8, -0.12) * 16 + wave(t, 1) * 26;
  const city = (n: number, gap: number, m: number, yy: number, c: string, s: number) => Array.from({length: n}, (_, i0) => { const i = i0 % m; const L = n * gap, x = (((i0 * gap - t * gap * m) % L) + L) % L - gap, h = 120 + ((i * 67) % 5) * 44; return <g key={i0} transform={`translate(${x} ${yy}) scale(${s})`} fill={c}><path d={`M0 300V${-h}L70 ${-h - 70}L140 ${-h}V300Z`} /><path d={`M150 300V${-h * 0.6}H250V300Z`} /><path d={`M176 ${-h * 0.6}V${-h - 90}H216V${-h * 0.6}ZM168 ${-h - 90}H224V${-h - 106}H168Z`} />{[0, 1, 2].map((q) => <rect key={q} x={24 + q * 36} y={-h + 34} width={18} height={30} fill="#ffd27a" opacity={0.75} />)}{[0, 1, 2].map((q) => { const u = (t * 2 + q / 3 + i * 0.17) % 1; return <circle key={q} cx={196 - u * 130} cy={-h - 110 - u * 130} r={16 + u * 46} fill="#fbe9c6" opacity={0.42 * (1 - u) * Math.min(1, u * 6)} />; })}</g>; });
  return (
    <AbsoluteFill style={{background: '#e9c98d'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7d9482" /><stop offset=".45" stopColor="#dcc58e" /><stop offset=".8" stopColor="#f0a860" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe6a6" /><stop offset=".45" stopColor="#cf9434" /><stop offset="1" stopColor="#74460f" /></linearGradient><linearGradient id="gn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9b98a" /><stop offset=".5" stopColor="#5f7549" /><stop offset="1" stopColor="#2f3f26" /></linearGradient><linearGradient id="cp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc199" /><stop offset=".5" stopColor="#b4612f" /><stop offset="1" stopColor="#5a2a10" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><circle cx={1420} cy={520} r={210} fill="#ffe6b0" opacity={0.6} /><circle cx={1420} cy={520} r={150} fill="#fff1cf" opacity={0.75} />
        {Array.from({length: 6}, (_, i) => { const x = (((i * 420 - t * 1260) % 2520) + 2520) % 2520 - 300; return <path key={i} transform={`translate(${x} ${120 + (i % 3) * 90})`} d="M-130 24C-150 -10 -96 -26 -76 -10C-60 -52 6 -46 14 -14C40 -36 92 -20 88 8C120 4 128 28 112 28Z" fill="#fff0cf" opacity={0.42} />; })}
        {city(10, 260, 2, 830, '#a57d4c', 0.8)}{city(9, 330, 3, 900, '#6e4c2a', 1.05)}{city(8, 400, 4, 1010, '#38230f', 1.35)}
        <g transform={`translate(760 ${y}) rotate(${-4 + wave(t, 1, 0.1) * 3})`}>
          <g transform="translate(30 -50) rotate(6)"><Wing f={f * 0.92} far /></g>
          {/* ekor */}
          {[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`translate(-210 30) rotate(${i * 9 + wave(t, 4, 0.2) * 3})`} d="M20 -14L-230 -28L-256 0L-230 28L20 14Z" fill={i % 2 ? 'url(#gn)' : 'url(#br)'} stroke="#3c2408" strokeWidth={4} />)}
          <path d="M-240 20C-160 -90 60 -130 190 -90C250 -70 280 -10 240 50C180 140 -60 170 -240 20Z" fill="url(#cp)" stroke="#3c2408" strokeWidth={6} />
          <path d="M-90 -72C-70 0 -80 80 -100 104M60 -110C90 -20 80 70 60 128" stroke="#3c2408" strokeWidth={5} fill="none" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={-82 + (i % 3) * 4} cy={-54 + i * 18} r={4.6} fill="#ffe2a0" />)}
          <circle cx={-6} cy={26} r={76} fill="#2b1806" stroke="#e0b050" strokeWidth={10} /><Gear x={-28} y={12} r={34} n={10} a={t * 720} /><Gear x={26} y={40} r={27} n={8} a={-t * 900 + 12} /><Gear x={14} y={-14} r={16} n={8} a={-t * 1440} /><path d="M-58 -10A66 66 0 0 1 -20 -44" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
          {/* kepala */}
          <g transform={`translate(250 -80) rotate(${wave(t, 8, 0.1) * 3})`}><path d="M-80 60C-60 0 -50 -40 0 -62C50 -72 86 -40 84 0C80 50 30 70 -10 104Z" fill="url(#gn)" stroke="#3c2408" strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${-66 + i * 10} ${52 - i * 26}Q${-14 + i * 6} ${74 - i * 18} ${26 + i * 12} ${64 - i * 20}`} stroke="#d8a648" strokeWidth={8} fill="none" />)}<path d="M78 -26L152 -2L78 22Z" fill="url(#br)" stroke="#3c2408" strokeWidth={5} strokeLinejoin="round" /><circle cx={34} cy={-20} r={27} fill="#e0b050" stroke="#3c2408" strokeWidth={5} /><circle cx={34} cy={-20} r={16} fill="#7be0c0" /><circle cx={34} cy={-20} r={8} fill="#12281f" /><circle cx={28} cy={-26} r={4} fill="#fff" /></g>
          <g transform="translate(40 -60)"><Wing f={f} /></g><Gear x={52} y={-44} r={30} n={10} a={k * 40} c="url(#cp)" />
          {/* kunci pemutar */}
          <g transform={`translate(-120 -92) scale(${wave(t, 3)} 1)`}><path d="M0 0V-34M0 -34C-60 -34 -60 -96 0 -80C60 -96 60 -34 0 -34Z" fill="none" stroke="#3c2408" strokeWidth={20} /><path d="M0 0V-34M0 -34C-60 -34 -60 -96 0 -80C60 -96 60 -34 0 -34Z" fill="none" stroke="#e0b050" strokeWidth={11} /></g>
          <g transform={`translate(70 118) rotate(${wave(t, 8, 0.2) * 5})`}><path d="M-30 -10L-20 60M50 -10L40 60" stroke="#3c2408" strokeWidth={13} /><path d="M-30 -10L-20 60M50 -10L40 60" stroke="#d8a648" strokeWidth={6} /><rect x={-110} y={46} width={240} height={140} rx={6} fill="#fff1d2" stroke="#3c2408" strokeWidth={5} /><path d="M-110 46L10 130L130 46" fill="none" stroke="#b08a50" strokeWidth={5} /><circle cx={10} cy={126} r={25} fill="#9c2320" stroke="#5a0f0e" strokeWidth={5} /><circle cx={10} cy={126} r={12} fill="none" stroke="#d9584e" strokeWidth={4} /></g>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
