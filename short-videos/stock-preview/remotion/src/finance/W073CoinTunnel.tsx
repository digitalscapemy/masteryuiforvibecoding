import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Op-art: syiling di dalam syiling, zum ke dalam tanpa henti; setiap syiling lebih kecil daripada yang sebelumnya. */
const K = 0.72, N = 9;
export const W073CoinTunnel: React.FC = () => {
  const t = useT(), z = t * 6, f = z - Math.floor(z), b = Math.floor(z + 1e-9);
  const cx = 960 + 110 * wave(t, 1), cy = 540 + 70 * wave(t, 1, 0.25);
  return (
    <AbsoluteFill style={{background: '#101a3c'}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id="w73a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset=".35" stopColor="#f0b63c" /><stop offset=".65" stopColor="#b8741a" /><stop offset="1" stopColor="#f6cf6a" /></linearGradient>
          <linearGradient id="w73b" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff0b0" /><stop offset=".35" stopColor="#d9962a" /><stop offset=".7" stopColor="#8a520e" /><stop offset="1" stopColor="#e8b448" /></linearGradient>
          <linearGradient id="w73n" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f4488" /><stop offset="1" stopColor="#0c1433" /></linearGradient>
        </defs>
        {Array.from({length: N}, (_, i) => {
          const e = i - 1 + (1 - f), R = 1500 * K ** e, id = ((i + b) % 6 + 6) % 6, dp = 1 - (e + 1) / N, x = 960 + (cx - 960) * (1 - K ** e), y = 540 + (cy - 540) * (1 - K ** e), n = 24, a0 = (id % 2 ? 1 : -1) * t * 15, od = id % 2;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${R / 500})`}>
              <circle cx={7} cy={12} r={508} fill="#060a1e" opacity={0.55} /><circle r={500} fill={`url(#w73${od ? 'a' : 'b'})`} />
              <g transform={`rotate(${a0})`}>{Array.from({length: n * 2}, (_, k) => k % 2 === 0 && <path key={k} d={`M${(496 * Math.cos((k / n) * Math.PI)).toFixed(1)} ${(496 * Math.sin((k / n) * Math.PI)).toFixed(1)}A496 496 0 0 1 ${(496 * Math.cos(((k + 1) / n) * Math.PI)).toFixed(1)} ${(496 * Math.sin(((k + 1) / n) * Math.PI)).toFixed(1)}L${(446 * Math.cos(((k + 1) / n) * Math.PI)).toFixed(1)} ${(446 * Math.sin(((k + 1) / n) * Math.PI)).toFixed(1)}A446 446 0 0 0 ${(446 * Math.cos((k / n) * Math.PI)).toFixed(1)} ${(446 * Math.sin((k / n) * Math.PI)).toFixed(1)}Z`} fill="#1a2656" />)}</g>
              <circle r={446} fill="none" stroke="#fff4c8" strokeWidth={5} opacity={0.8} /><circle r={424} fill="url(#w73n)" />
              <g transform={`rotate(${-a0 * 2})`}>{Array.from({length: 12}, (_, k) => <g key={k} transform={`rotate(${k * 30}) translate(0 -391)`}>{od ? <circle r={13} fill="#f0b63c" /> : <path d="M0 -17L15 9H-15Z" fill="#f0b63c" />}</g>)}</g>
              <circle r={500} fill="#0a1030" opacity={0.5 * (1 - dp)} />
            </g>
          );
        })}
        <circle cx={cx + 5} cy={cy + 9} r={262} fill="#060a1e" opacity={0.6} /><circle cx={cx} cy={cy} r={256} fill="url(#w73a)" /><circle cx={cx} cy={cy} r={240} fill="url(#w73n)" /><circle cx={cx} cy={cy} r={222} fill="none" stroke="#f0b63c" strokeWidth={4} strokeDasharray="4 19.246" strokeDashoffset={-t * 23.246 * 8} strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU + 0.3, u = (t * 4 + i * 0.37) % 1, d = 262 + 900 * u ** 2; return <circle key={i} cx={cx + d * Math.cos(a)} cy={cy + d * Math.sin(a)} r={2 + 9 * u} fill="#fff4c8" opacity={Math.sin(u * Math.PI) * 0.7} />; })}
      </svg>
    </AbsoluteFill>
  );
};
