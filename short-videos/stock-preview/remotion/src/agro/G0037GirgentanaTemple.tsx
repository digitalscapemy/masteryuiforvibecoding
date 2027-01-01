import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Poster: kambing Girgentana, tanduk skru dikira sebagai heliks 3D, tiang kuil Doric, matahari turun. */
export const G0037GirgentanaTemple: React.FC = () => {
  const t = useT(), nd = wave(t, 1) * 1.6, ear = wave(t, 3) * 7, sy = 470 + wave(t, 1, 0.75) * 50;
  const horn = (s: number) => { const n = 130, f = (u: number, o: number) => { const a = u * TAU * 4.2 - t * TAU * 2 * s + o, r = 30 * (1 - u) + 5; return [s * (38 + u * 74) + Math.cos(a) * r * s, 306 - u * 330, Math.sin(a), r]; }; const E: React.ReactNode[] = []; for (const o of [0, Math.PI]) for (let i = 0; i < n; i++) { const [x, y, z, r] = f(i / n, o), [x2, y2] = f((i + 1) / n, o); E.push([z, <path key={o + '' + i} d={`M${x} ${y}L${x2} ${y2}`} stroke={mix('#6b4630', '#ffe9bf', 0.5 + z * 0.5)} strokeWidth={r * 0.95 + 4} strokeLinecap="round" />] as unknown as React.ReactNode); } return (E as unknown as [number, React.ReactNode][]).sort((a, b) => a[0] - b[0]).map((e) => e[1]); };
  const col = (x: number, y: number, s: number, h: number) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d={`M-46 0L-38 ${-h}H38L46 0Z`} fill="url(#cl)" />{[-28, -14, 0, 14, 28].map((q) => <path key={q} d={`M${q * 1.14} 0L${q * 0.94} ${-h}`} stroke="#8a3f34" strokeWidth={5} opacity={0.45} />)}<path d={`M-38 ${-h}Q-60 ${-h - 20} -62 ${-h - 34}H62Q60 ${-h - 20} 38 ${-h}Z`} fill="#f2b98a" /><rect x={-68} y={-h - 58} width={136} height={26} fill="#f7cf9f" /></g>;
  return (
    <AbsoluteFill style={{background: '#5a2a5f'}}><Svg>
      <defs>{lg('s', [[0, '#4b2460'], [0.4, '#b5456a'], [0.7, '#f5875a'], [1, '#ffd48a']])}{lg('cl', [[0, '#f7c79a'], [0.5, '#dc8f66'], [1, '#a5523f']], 1, 0)}{rg('su', [[0, '#fff3c4'], [0.5, '#ffdf8f'], [1, '#ffb95a']])}{lg('ft', [[0, '#fffaf0'], [1, '#d9c2b4']])}</defs>
      <rect width={W} height={H} fill="url(#s)" /><circle cx={960} cy={sy} r={250} fill="url(#su)" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={660} y={sy + 40 + i * 42} width={600} height={8 + i * 5} fill="#f08a5c" opacity={0.75} />)}
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${((t + i / 3) % 1) * 2700 - 400} ${140 + i * 90})`} d="M-240 0Q-100 -20 20 -6T260 2Q100 18 -60 12T-240 0Z" fill="#ffd2b0" opacity={0.4} />)}
      <path d="M0 800C200 740 420 760 700 780S1300 740 1920 790V1080H0Z" fill="#8a3850" />
      {[130, 300, 470].map((x, i) => col(x, 830, 1, 380 - (i === 2 ? 90 : 0)))}<path d="M50 388H400V352H30V330L210 262L390 330V352" fill="#f2b98a" /><path d="M40 388H390V350H40Z" fill="#dc8f66" />
      {[1450, 1620, 1790].map((x, i) => col(x, 830, 1, i === 0 ? 220 : 380))}<path d="M1552 388H1860V350H1552Z" fill="#dc8f66" /><path d="M1540 350H1880V322H1560Z" fill="#f2b98a" />
      <path d="M0 830H620V866H0ZM1320 830H1920V866H1320Z" fill="#dc8f66" /><path d="M0 866H660V910H0ZM1280 866H1920V910H1280Z" fill="#b5634f" />
      <path d="M0 920C400 880 800 900 1100 890S1700 900 1920 880V1080H0Z" fill="#4f1f3f" />
      {R(5, 46, (r, i) => { const x = r() * W; return <path key={i} d={`M${x} ${940 + r() * 130}q${wave(t, 2, x / 900) * 6} -20 ${10 + wave(t, 2, x / 900) * 10} ${-30 - r() * 30}`} stroke="#d9705a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />; })}
      <g transform={`translate(960 250) rotate(${nd} 0 800)`}>
        <path d={sm([-120, 620, -230, 740, -270, 860, 270, 860, 230, 740, 120, 620])} fill="url(#ft)" /><path d={hairs([-120, 640, -210, 740, -240, 850], 40, 46, 3, 0, false) + hairs([240, 850, 210, 740, 120, 640], 40, 46, 4, 0, false)} stroke="#f2e3d6" strokeWidth={6} fill="none" />
        {horn(-1)}{horn(1)}
        {[-1, 1].map((s) => <g key={s}><path d={sm([s * 76, 380, s * 170, 372 + ear, s * 252, 420 + ear, s * 220, 456 + ear, s * 84, 430])} fill="#c98a6a" /><path d={sm([s * 110, 394, s * 176, 392 + ear, s * 222, 422 + ear, s * 190, 436 + ear, s * 110, 420])} fill="#f2c0a5" /></g>)}
        <path d={sym([0, 290, 62, 304, 92, 380, 84, 470, 60, 560, 48, 630, 0, 650])} fill="url(#ft)" /><path d={sym([0, 292, 58, 306, 78, 366, 50, 420, 0, 400])} fill="#b87450" opacity={0.8} />{[[-50, 450], [42, 470], [-30, 500], [56, 430], [20, 520], [-60, 490]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6 + (i % 3) * 3} fill="#b87450" opacity={0.75} />)}
        <path d={hairs([-50, 312, 0, 296, 50, 312], 30, 50, 6, 0.1, false)} stroke="#8a4f38" strokeWidth={6} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 58} 428)`}><ellipse rx={20} ry={16} fill="#f2b04a" stroke="#4f1f2a" strokeWidth={5} /><rect x={-12} y={-5} width={24} height={9} rx={4} fill="#2a0f18" /></g>)}
        <path d={sym([0, 592, 38, 598, 42, 624, 0, 646])} fill="#d98a7a" /><path d="M-18 608l10 8M18 608l-10 8M0 620v16" stroke="#6b2a30" strokeWidth={5} strokeLinecap="round" /><path d={`M-20 648Q-30 720 ${wave(t, 2) * 16} 780Q30 720 20 648Z`} fill="#fff6ea" />
        <path d="M-110 690Q0 750 110 690" stroke="#7a2f3f" strokeWidth={13} fill="none" />
      </g>
    </Svg></AbsoluteFill>
  );
};
