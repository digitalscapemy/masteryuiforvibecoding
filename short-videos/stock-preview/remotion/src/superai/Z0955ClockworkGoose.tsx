// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 1240, Y = 640;
/** angsa jentera bertelur emas bercahaya: angsa mengangguk, telur bergolek. */
export const Z0955ClockworkGoose: React.FC = () => {
  const t = useT();
  const nd = 7 * wave(t, 2), u = fr(t * 2), EG = rg(4, (i) => fr(t + i / 4));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><LG id="bg" s={[[0, '#3a3f6e'], [1, '#5f4a66']]} /><LG id="wn" s={[[0, '#1d2a62'], [1, '#5a6ab4']]} /><LG id="wh" u={[1000, 400, 1500, 900]} s={[[0, '#ffffff'], [0.6, '#e9e6f2'], [1, '#b9b4d0']]} /><RG id="eg" c={[0.38, 0.32, 0.75]} s={[[0, '#fffbe0'], [0.4, '#ffd24a'], [1, '#c27a10']]} /><RG id="g" s={[[0, '#ffe79a', 0.9], [0.4, '#ffcf5a', 0.3], [1, '#ffcf5a', 0]]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(13, (i) => <path key={i} d={`M${i * 160} 0V880`} stroke="#2b2f58" strokeWidth={7} opacity={0.7} />)}{rg(40, (i) => <path key={i} d={`M${hs(i, 1) * W} ${hs(i, 2) * 860}q6 40 0 80`} stroke="#2b2f58" strokeWidth={4} fill="none" opacity={0.4} />)}<path d="M-20 0L420 0L-20 330ZM1940 0H1500L1940 330Z" fill="#2b2f58" />
        <rect x={270} y={170} width={330} height={330} rx={12} fill="#8a5a3c" /><rect x={292} y={192} width={286} height={286} fill="url(#wn)" />{rg(18, (i) => <circle key={i} cx={306 + hs(i, 5) * 260} cy={206 + hs(i, 6) * 250} r={1.5 + 2.5 * hs(i, 7)} fill="#fff" opacity={0.6 + 0.4 * wave(t, 2, hs(i, 8))} />)}<circle cx={500} cy={262} r={40} fill="#fff3c9" /><circle cx={516} cy={252} r={35} fill="#2b3a78" /><path d="M435 192V478M292 335H578" stroke="#8a5a3c" strokeWidth={15} />
        <path d="M0 870Q500 836 960 868T1920 856V1080H0Z" fill="#c9953c" />{rg(130, (i) => { const x = hs(i, 11) * W, y = 872 + hs(i, 12) * 200; return <path key={i} d={`M${x} ${y}l${-40 + 80 * hs(i, 13)} ${-14 + 28 * hs(i, 14)}`} stroke={['#e8bd5c', '#a87424', '#f6d98a'][i % 3]} strokeWidth={6} strokeLinecap="round" />; })}
        {/* sarang belakang */}<ellipse cx={X} cy={860} rx={330} ry={74} fill="#8a5a1c" />
        {/* badan angsa */}<g><circle cx={X} cy={Y + 60} r={440} fill="url(#g)" opacity={0.35} /><path d={`M${X - 200} ${Y + 100}Q${X - 320} ${Y + 20 - 6 * wave(t, 4)} ${X - 340} ${Y - 70 - 10 * wave(t, 4)}Q${X - 250} ${Y - 40} ${X - 180} ${Y}Z`} fill="#d5d0e6" /><path d={`M${X - 230} ${Y + 80}Q${X - 210} ${Y - 90} ${X - 30} ${Y - 96}Q${X + 150} ${Y - 90} ${X + 216} ${Y + 40}Q${X + 226} ${Y + 210} ${X} ${Y + 224}Q${X - 210} ${Y + 220} ${X - 230} ${Y + 80}Z`} fill="url(#wh)" />
          <g transform={`rotate(${nd} ${X + 150} ${Y + 20})`}><path d={`M${X + 70} ${Y + 20}Q${X + 190} ${Y - 60} ${X + 160} ${Y - 190}Q${X + 150} ${Y - 300} ${X + 236} ${Y - 310}Q${X + 306} ${Y - 306} ${X + 304} ${Y - 236}Q${X + 300} ${Y - 196} ${X + 252} ${Y - 188}Q${X + 262} ${Y - 60} ${X + 212} ${Y + 90}Z`} fill="url(#wh)" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${X + 168 - i * 3} ${Y - 150 + i * 42}q46 16 ${88 - i * 4} 0`} stroke="#d9a23a" strokeWidth={9} fill="none" strokeLinecap="round" />)}<path d={`M${X + 296} ${Y - 262}L${X + 386} ${Y - 236 - 3 * nd * 0.4}L${X + 292} ${Y - 214}Z`} fill="#f2962c" /><path d={`M${X + 294} ${Y - 236}L${X + 378} ${Y - 232}L${X + 290} ${Y - 212}Z`} fill="#c9701a" /><circle cx={X + 254} cy={Y - 256} r={19} fill="#fff" stroke="#d9a23a" strokeWidth={7} /><circle cx={X + 258} cy={Y - 256} r={9} fill="#23203a" /><path d={`M${X + 210} ${Y - 306}q-4 -34 26 -40q-6 20 10 34Z`} fill="#d9a23a" /></g>
          <path d={`M${X - 140} ${Y - 10}Q${X - 20} ${Y - 70} ${X + 90} ${Y + 20}Q${X + 60} ${Y + 130} ${X - 70} ${Y + 130}Q${X - 180} ${Y + 110} ${X - 210} ${Y + 40}Q${X - 170} ${Y + 40} ${X - 140} ${Y - 10}Z`} fill="#fff" stroke="#c9c4dc" strokeWidth={4} transform={`rotate(${3 * wave(t, 2, 0.2)} ${X} ${Y + 40})`} />
          <circle cx={X - 40} cy={Y + 50} r={62} fill="#4a4468" stroke="#d9a23a" strokeWidth={9} /><g transform={`translate(${X - 58} ${Y + 42}) rotate(${t * 720})`}>{rg(10, (i) => <rect key={i} x={-5} y={-36} width={10} height={14} fill="#ffd24a" transform={`rotate(${i * 36})`} />)}<circle r={27} fill="#ffd24a" /><circle r={10} fill="#4a4468" /></g><g transform={`translate(${X - 14} ${Y + 74}) rotate(${-t * 1200 + 20})`}>{rg(6, (i) => <rect key={i} x={-4} y={-25} width={8} height={11} fill="#f2962c" transform={`rotate(${i * 60})`} />)}<circle r={17} fill="#f2962c" /><circle r={6} fill="#4a4468" /></g>
          <g transform={`translate(${X - 120} ${Y - 74}) rotate(-24)`}><rect x={-7} y={-64} width={14} height={66} fill="#d9a23a" /><g transform={`translate(0 -72) scale(${Math.cos(TAU * t * 2)} 1)`}><path d="M0 0C-66 -50 -70 30 0 8C70 30 66 -50 0 0Z" fill="none" stroke="#d9a23a" strokeWidth={15} /></g></g></g>
        {/* sarang depan */}<path d={`M${X - 340} 850Q${X - 300} 972 ${X} 978Q${X + 300} 972 ${X + 340} 850Q${X + 180} 906 ${X} 906T${X - 340} 850Z`} fill="#b57c28" />{rg(70, (i) => { const a = hs(i, 21), x = X - 330 + a * 660, y = 872 + 84 * Math.sin(Math.PI * a) * (0.3 + 0.7 * hs(i, 22)); return <path key={i} d={`M${x - 42} ${y - 10 + 20 * hs(i, 23)}Q${x} ${y + 12} ${x + 42} ${y - 12 + 24 * hs(i, 24)}`} stroke={['#f6d98a', '#e8bd5c', '#8a5a1c'][i % 3]} strokeWidth={7} strokeLinecap="round" fill="none" />; })}
        {EG.map((k, i) => { const e = cl((k - 0.1) / 0.9), x = X - 250 - 1180 * Math.pow(e, 1.15), y = k < 0.1 ? 850 : 858 + 92 * ss(0, 0.16, e) - 26 * Math.abs(Math.sin(e * 15)) * Math.pow(1 - e, 2), s = ss(0, 0.1, k) * (1 - ss(0.97, 1, k) * 0); return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><circle r={130} fill="url(#g)" opacity={0.8} /><g transform={`rotate(${-e * 1180 / 46 * 57.3})`}><ellipse rx={38} ry={50} fill="url(#eg)" /><path d="M-30 -12H-8V10H12V-8H32" stroke="#fff3b0" strokeWidth={4} fill="none" /></g></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
