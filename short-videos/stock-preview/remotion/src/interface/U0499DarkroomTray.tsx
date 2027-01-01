// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const pts = (p: number[][], z = true) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + (z ? 'Z' : '');
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;
const RG: any = ({id, c, ...r}: any) => <radialGradient id={id} {...r}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</radialGradient>;

/** halaman muncul dalam dulang cecair | imej timbul dalam cecair beralun | bilik gelap | condong | monokrom merah | merah, hitam | atas */
export const U0499DarkroomTray: React.FC = () => {
  const t = (useT() + 0.4) % 1;
  const k = ss(0.1, 0.55, t) - ss(0.86, 0.98, t), P = (u, v) => { const w = 1 / (1 + 0.28 * (1 - v)); return [860 + (u - 0.5) * 900 * w, 360 + v * 560 * (0.72 + 0.28 * v)]; }, qd = (u, v, w, h) => pts([P(u, v), P(u + w, v), P(u + w, v + h), P(u, v + h)]), ro = (i) => ss(0.1 + i * 0.06, 0.34 + i * 0.06, t) * (1 - ss(0.86, 0.98, t)), dr = 14 * wave(t, 1), rk = 5 * wave(t, 2);
  return (
    <AbsoluteFill style={{background: '#1c0304'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="bg" cx="0.62" cy="0.05" r="1" c="#a8161a,#5a0a0d,#1c0304" /><LG id="tr" c="#3a0608,#8a1216" /><LG id="lq" d c="#d8383a,#8f1417,#c42a2d" /><clipPath id="c"><path d={qd(0, 0, 1, 1)} /></clipPath><RG id="lm" c="#ff6a5a,#e01e1e,#8a0c0e" /><RG id="gl" c="#ff4a3acc,#ff3a2a00" /></defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 560H1920V1080H0Z" fill="#2a0506" /><path d="M0 560H1920" stroke="#7a1013" strokeWidth={5} />
        <g><path d="M1500 -10V120" stroke="#14020300" /><path d="M1500 -10V110" stroke="#140203" strokeWidth={10} /><circle cx={1500} cy={190} r={330} fill="url(#gl)" opacity={0.8 + 0.1 * wave(t, 3)} /><path d="M1410 190Q1410 104 1500 104Q1590 104 1590 190Z" fill="#140203" /><path d="M1430 190H1570Q1560 262 1500 262Q1440 262 1430 190Z" fill="url(#lm)" /></g>
        <path d={pts([P(-0.09, -0.12), P(1.09, -0.12), P(1.1, 1.1), P(-0.1, 1.1)])} fill="#0d0102" opacity={0.6} transform="translate(0 50)" /><path d={pts([P(-0.09, -0.12), P(1.09, -0.12), P(1.1, 1.1), P(-0.1, 1.1)])} fill="url(#tr)" stroke="#d8383a" strokeWidth={5} strokeLinejoin="round" /><path d={pts([P(-0.1, 1.1), P(1.1, 1.1), [P(1.09, 1.1)[0], P(1.1, 1.1)[1] + 46], [P(-0.09, 1.1)[0], P(-0.1, 1.1)[1] + 46]])} fill="#4a080a" /><path d={qd(0, 0, 1, 1)} fill="url(#lq)" />
        <g clipPath="url(#c)"><g transform={`translate(${dr} ${rk}) rotate(${0.6 * wave(t, 1, 0.2)} 860 620)`}><path d={qd(0.1, 0.07, 0.8, 0.86)} fill="#ff9a8c" opacity={0.95} /><g fill="#3a0507"><path d={qd(0.15, 0.13, 0.28, 0.05)} opacity={ro(0)} /><path d={qd(0.66, 0.13, 0.06, 0.05)} opacity={ro(0) * 0.6} /><path d={qd(0.74, 0.13, 0.11, 0.05)} opacity={ro(0)} /><path d={qd(0.15, 0.24, 0.7, 0.3)} opacity={ro(1) * 0.85} /></g><path d={pts([P(0.19, 0.5), P(0.32, 0.34), P(0.42, 0.44), P(0.56, 0.28), P(0.8, 0.5)])} fill="#ff9a8c" opacity={ro(2)} /><g fill="#3a0507">{[0, 1, 2].map((i) => <path key={i} d={qd(0.15 + i * 0.245, 0.6, 0.21, 0.14)} opacity={ro(3 + i * 0.5) * 0.75} />)}<path d={qd(0.15, 0.79, 0.44, 0.03)} opacity={ro(5)} /><path d={qd(0.15, 0.85, 0.3, 0.03)} opacity={ro(5.4)} /><path d={qd(0.68, 0.79, 0.17, 0.09)} opacity={ro(5.8)} /></g></g>
          {A(7, (i) => <path key={i} d={'M' + A(19, (j) => { const [x, y] = P(j / 18, 0.07 + i * 0.145 + 0.022 * Math.sin(j * 0.8 + i * 1.9 + TAU * t * (i % 2 ? 2 : -2))); return `${x.toFixed(1)} ${y.toFixed(1)}`; }).join('L')} stroke="#ffd0c6" strokeWidth={5 + 3 * wave(t, 2, i / 7)} fill="none" opacity={0.28} strokeLinecap="round" strokeDasharray="110 60" strokeDashoffset={(i % 2 ? 1 : -1) * 170 * t} />)}<path d={pts([P(0.55, 0), P(0.75, 0), P(0.4, 1), P(0.1, 1)])} fill="#fff" opacity={0.07} /></g>
        <g transform={`translate(${1300 + dr} ${640 + rk}) rotate(${-28 + 2 * wave(t, 2)})`}><path d="M0 -7L330 -40V-22L0 7ZM0 -4L330 24V42L0 8Z" fill="#c9605a" /><path d="M-6 -8h40v16h-40Z" fill="#ffb9ae" /><circle cx={326} cy={0} r={26} fill="none" stroke="#c9605a" strokeWidth={14} /></g>
      </svg>
    </AbsoluteFill>
  );
};
