import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Siluet persiaran sungai: deretan lampu jalan padam satu demi satu dan menyala semula, pantulan emas di air. */
const N = 9, Y = 720;
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const X = (i: number) => 120 + i * 210;
export const Y375StreetlampRow: React.FC = () => {
  const t = useT();
  const on = (i: number) => { const a = 0.1 + i * 0.045, b = 0.58 + (N - 1 - i) * 0.036, v = 1 - ss(a, a + 0.02, t) + ss(b, b + 0.03, t); const fl = (t > a - 0.035 && t < a + 0.02) || (t > b - 0.005 && t < b + 0.035) ? (wave(t, 60, i * 0.3) > -0.1 ? 1 : 0.25) : 1; return Math.min(1, Math.max(0, v)) * fl; };
  return (
    <AbsoluteFill style={{background: '#1a1f52'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1140" /><stop offset="0.6" stopColor="#3a3a86" /><stop offset="1" stopColor="#7a5a9c" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4590" /><stop offset="1" stopColor="#0c0f38" /></linearGradient><radialGradient id="g"><stop offset="0" stopColor="#fff3c0" stopOpacity="0.95" /><stop offset="0.12" stopColor="#ffd77a" stopOpacity="0.6" /><stop offset="0.45" stopColor="#ffb84a" stopOpacity="0.17" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient><linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffdf94" stopOpacity="0.45" /><stop offset="1" stopColor="#ffdf94" stopOpacity="0.04" /></linearGradient></defs>
        <rect width={W} height={Y + 40} fill="url(#s)" />{Array.from({length: 80}, (_, i) => <circle key={i} cx={(i * 283) % W} cy={(i * 131) % 430} r={1.2 + (i % 4) * 0.6} fill="#fff" opacity={0.35 + 0.35 * wave(t, 1 + (i % 3), i * 0.23)} />)}
        {/* bukit + bandar jauh */}
        <path d="M-20 600C240 520 460 560 700 540S1180 500 1420 550S1780 540 1940 510V780H-20Z" fill="#3f3b82" />{Array.from({length: 40}, (_, i) => <rect key={i} x={i * 49 - 10} y={590 - ((i * 37) % 74)} width={44} height={200} fill={i % 2 ? '#322f72' : '#38357a'} />)}{Array.from({length: 60}, (_, i) => <rect key={i} x={(i * 97) % W} y={596 + ((i * 29) % 78)} width={6} height={8} fill="#ffcf78" opacity={0.2 + 0.25 * Math.max(0, wave(t, 1, i * 0.17))} />)}
        {/* jambatan siluet */}
        <g fill="none" stroke="#272560" strokeWidth={9}><path d="M1180 640H1940" /><path d="M1340 660V470M1740 660V470" strokeWidth={15} /><path d="M1180 634Q1260 560 1340 476Q1540 680 1740 476Q1830 560 1940 620" strokeWidth={6} />{Array.from({length: 13}, (_, i) => { const u = i / 12, x = 1340 + u * 400; return <path key={i} d={`M${x} 640V${476 + 408 * u * (1 - u)}`} strokeWidth={3} />; })}</g>
        {/* pokok */}
        {[20, 330, 540, 850, 1070, 1390, 1600, 1890].map((x, i) => <g key={x} transform={`translate(${x} ${Y - 30}) scale(${1 + (i % 3) * 0.2}) rotate(${1.3 * wave(t, 2, i * 0.17)})`} fill="#1d1c50"><path d="M-6 30V-60H6V30Z" /><circle cy={-100} r={54} /><circle cx={-38} cy={-74} r={36} /><circle cx={40} cy={-78} r={40} /></g>)}
        {/* benteng persiaran */}
        <path d={`M0 ${Y}H1920V${Y + 66}H0Z`} fill="#14143f" /><path d={`M0 ${Y}H1920`} stroke="#4a4590" strokeWidth={6} />
        {/* cahaya kon + lampu */}
        {Array.from({length: N}, (_, i) => { const x = X(i), o = on(i); return <g key={i}><path d={`M${x - 24} 372L${x - 150} ${Y}H${x + 150}L${x + 24} 372Z`} fill="url(#c)" opacity={o} /><circle cx={x} cy={356} r={300} fill="url(#g)" opacity={o} /><ellipse cx={x} cy={Y + 5} rx={150} ry={12} fill="#ffdf94" opacity={0.7 * o} />
          <path d={`M${x - 8} ${Y + 2}L${x - 5} 410H${x + 5}L${x + 8} ${Y + 2}Z`} fill="#0b0b2c" /><path d={`M${x - 26} ${Y + 2}H${x + 26}L${x + 14} ${Y - 40}H${x - 14}Z`} fill="#0b0b2c" /><circle cx={x} cy={540} r={11} fill="#0b0b2c" /><path d={`M${x - 34} 414Q${x} 432 ${x + 34} 414`} stroke="#0b0b2c" strokeWidth={7} fill="none" /><path d={`M${x - 24} 402L${x - 31} 330H${x + 31}L${x + 24} 402Z`} fill={o > 0.02 ? `rgba(255,${200 + 40 * o},${90 + 110 * o},${0.2 + 0.8 * o})` : '#2c2b66'} stroke="#0b0b2c" strokeWidth={6} /><path d={`M${x - 40} 332L${x} 292L${x + 40} 332Z`} fill="#0b0b2c" /><circle cx={x} cy={288} r={8} fill="#0b0b2c" /></g>; })}
        {/* pagar */}
        <path d={`M0 ${Y - 62}H1920M0 ${Y - 14}H1920`} stroke="#0b0b2c" strokeWidth={8} />{Array.from({length: 97}, (_, i) => <path key={i} d={`M${i * 20} ${Y - 60}V${Y}`} stroke="#0b0b2c" strokeWidth={i % 10 === 0 ? 12 : 4} />)}
        {[430, 1280].map((x) => <g key={x} fill="#0b0b2c"><rect x={x - 60} y={Y - 44} width={120} height={9} rx={3} /><rect x={x - 60} y={Y - 74} width={120} height={9} rx={3} /><rect x={x - 60} y={Y - 90} width={120} height={9} rx={3} /><path d={`M${x - 48} ${Y - 92}h8V${Y}h-8zM${x + 40} ${Y - 92}h8V${Y}h-8z`} /></g>)}
        {/* sungai */}
        <rect y={Y + 66} width={W} height={H} fill="url(#w)" />{Array.from({length: N}, (_, i) => { const x = X(i), o = on(i); return <g key={i} opacity={o}>{Array.from({length: 15}, (_, k) => { const y = Y + 80 + k * 19, w = (26 + k * 5) * (0.7 + 0.3 * wave(t, 3, k * 0.27 + i * 0.4)), dx = (5 + k * 1.6) * wave(t, 2, k * 0.19 + i * 0.13); return <path key={k} d={`M${x + dx - w} ${y}Q${x + dx} ${y - 7} ${x + dx + w} ${y}Q${x + dx} ${y + 7} ${x + dx - w} ${y}Z`} fill="#ffd680" opacity={0.85 - k * 0.045} />; })}</g>; })}
        {Array.from({length: 46}, (_, i) => { const y = Y + 84 + ((i * 53) % 260), x = ((i * 397 + t * 2100 * (i % 2)) % 2100) - 90; return <path key={i} d={`M${x} ${y}q26 -8 52 0t52 0`} fill="none" stroke="#8f86d0" strokeWidth={3} strokeLinecap="round" opacity={0.28 + 0.15 * wave(t, 2, i * 0.3)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
