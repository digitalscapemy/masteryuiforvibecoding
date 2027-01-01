// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, pulse, useT} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** Naik a..b, turun c..d. */
const hump = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) - ss(c, d, t);
const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));

/** loker bungkusan pintar | pintu loker terbuka bergilir, bungkusan muncul | koridor malam | depan | komik garis | merah, teal | kiri */
export const U0422ParcelLocker: React.FC = () => {
  const t = useT();
  const O = [[0, 0], [2, 1], [1, 3], [3, 0], [0, 2], [3, 3]], bx = 900, by = 130, cw = 210, chh = 190;
  return (
    <AbsoluteFill style={{background: '#123c43'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><pattern id="d" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="11" cy="11" r="4.5" fill="#0c2c32" /></pattern><pattern id="l" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><path d="M0 0H12" stroke="#7d1d1a" strokeWidth="4" /></pattern></defs>
        <rect width={W} height={H} fill="#1c5a63" /><rect width={W} height={H} fill="url(#d)" opacity={0.7} /><path d="M0 930H1920V1080H0Z" fill="#f2c14e" stroke="#0b1d21" strokeWidth={10} /><path d={`M0 930L${bx - 40} 200V930Z`} fill="#2a7f88" opacity={0.35} />
        <g stroke="#0b1d21" strokeWidth={10} strokeLinejoin="round"><rect x={bx - 30} y={by - 50} width={cw * 4 + 60} height={chh * 4 + 110} fill="#e5483d" /><rect x={bx - 30} y={by - 50} width={cw * 4 + 60} height={40} fill="#fff4dc" /></g>
        {A(16, (i) => { const x = i % 4, y = Math.floor(i / 4), j = O.findIndex((o) => o[0] === x && o[1] === y), scr = x === 1 && (y === 1 || y === 2), q = j < 0 ? 0 : fr(t - j / 6), o = j < 0 ? 0 : hump(q, 0.02, 0.07, 0.24, 0.3), X = bx + x * cw + 8, Y = by + y * chh + 8, w = cw - 16, h = chh - 16, c = Math.cos(o * 1.95), pop = o * (1 + 0.12 * pulse(q, 0.1, 0.02));
          if (scr) return null;
          return <g key={i} stroke="#0b1d21" strokeWidth={7} strokeLinejoin="round"><rect x={X} y={Y} width={w} height={h} fill="#14363c" />{j >= 0 && o > 0.02 && <g transform={`translate(${X + w / 2} ${Y + h - 8}) scale(${pop})`}><rect x={-58} y={-112} width={116} height={110} fill="#f2c14e" /><path d="M-58 -112H58M0 -112V-2" /><rect x={-16} y={-112} width={32} height={42} fill="#fff4dc" /></g>}
            <path d={`M${X} ${Y}L${X + w * c} ${Y - 30 * Math.sin(o * 1.95)}V${Y + h + 30 * Math.sin(o * 1.95)}L${X} ${Y + h}Z`} fill={c > 0 ? '#ff6d5e' : '#b9302a'} />{c > 0.2 && <><path d={`M${X + 14 * c} ${Y + 14}H${X + w * 0.5 * c}`} stroke="#fff" strokeWidth={6} opacity={0.7} /><circle cx={X + w * 0.84 * c} cy={Y + h / 2} r={9 * c} fill={j >= 0 && q < 0.04 ? '#7dffb0' : '#fff4dc'} /></>}
            {o > 0.3 && A(3, (k) => <path key={k} d={`M${X + w * 0.3 + k * 46} ${Y - 14}l${-14 + k * 14} -28`} strokeWidth={8} stroke="#fff4dc" opacity={1 - ss(0.1, 0.18, q)} />)}</g>; })}
        <g stroke="#0b1d21" strokeWidth={9} strokeLinejoin="round"><rect x={bx + cw + 8} y={by + chh + 8} width={cw - 16} height={chh * 2 - 16} rx={14} fill="#0e2b30" /><rect x={bx + cw + 28} y={by + chh + 32} width={cw - 56} height={190} rx={10} fill="#7fe3e0" />
          {A(9, (i) => { const u = Math.floor(fr(t) * 6 + 0.0001); return <rect key={i} x={bx + cw + 44 + (i % 3) * 44} y={by + chh + 52 + Math.floor(i / 3) * 52} width={34} height={38} rx={6} fill={i === [0, 5, 7, 2, 3, 8][u % 6] ? '#e5483d' : '#fff4dc'} strokeWidth={5} />; })}<rect x={bx + cw + 40} y={by + chh + 262} width={cw - 80} height={46} rx={8} fill="#f2c14e" /><path d={`M${bx + cw + 58} ${by + chh + 285}h94`} strokeWidth={7} /></g>
      </svg>
    </AbsoluteFill>
  );
};
