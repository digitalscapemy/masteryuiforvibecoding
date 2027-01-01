import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** UI: garis imbasan melalui daun, kotak pengesan mengunci setiap lesi bila dilalui, panel carta tanpa teks. */
const LS: [number, number, number][] = [[260, 690, 1], [420, 610, 0.8], [560, 560, 1.2], [700, 470, 0.9], [830, 420, 1.1], [960, 330, 0.8], [640, 610, 0.7], [1050, 300, 0.9]];
export const G0787LesionScan: React.FC = () => {
  const t = useT();
  const sc = 0.5 - 0.5 * Math.cos(TAU * t), sx = mix(120, 1190, sc), dir = Math.sin(TAU * t) >= 0, NG = '#4dff9a';
  const seen = (x: number) => { const u = (x - 120) / 1070, a = Math.acos(1 - 2 * u) / TAU, b = 1 - a; const d = (q: number) => fr(t - q + 1); return Math.exp(-Math.min(d(a), d(b)) * 5); };
  void dir;
  return (
    <Sv bg="#04100c">
      <defs><G id="b" r c={['#0d2c22', '#061712 1 .6', '#020806']} u="0.38 0.5 0.85" /><G id="lf" c={['#3fae5f', '#1f7a44 1 .5', '#0f4f30']} /><G id="le" r c={['#e6d9b0', '#c99a50 1 .5', '#7a4218 1 .8', '#7a4218 0']} /><G id="ht" r c={['#ff4a3c .9', '#ffb02c .5 .5', '#ffb02c 0']} /><G id="sl" h c={['#4dff9a 0', '#4dff9a .5']} /><clipPath id="c"><path d="M90 850C300 560 700 330 1240 190C1120 420 720 720 90 850Z" /></clipPath></defs>
      <rect width={W} height={H} fill="url(#b)" />{R(33, (i) => <path key={i} d={`M${i * 60} 0V1080`} stroke="#1f5f48" strokeWidth={1.5} opacity={0.4} />)}{R(18, (i) => <path key={i} d={`M0 ${i * 60}H1920`} stroke="#1f5f48" strokeWidth={1.5} opacity={0.4} />)}
      <g transform={`translate(0 ${5 * wave(t, 1)})`}>
        <path d="M90 850C300 560 700 330 1240 190C1120 420 720 720 90 850Z" fill="url(#lf)" stroke="#8fffbf" strokeWidth={4} /><g clipPath="url(#c)">{R(13, (i) => <path key={i} d={`M90 850C${300 + i * 22 - 60} ${560 + i * 14 - 70} ${700 + i * 10 - 30} ${330 + i * 32 - 130} 1240 190`} stroke="#8fe6a9" strokeWidth={3} fill="none" opacity={0.4} />)}<path d="M90 850C360 640 740 470 1240 190" stroke="#c9ffd9" strokeWidth={9} fill="none" opacity={0.8} />
          {LS.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(-34) scale(${s})`}><path d="M-70 0Q0 -44 70 0Q0 44 -70 0Z" fill="url(#le)" /><path d="M-52 0Q0 -30 52 0Q0 30 -52 0Z" fill="#d9c79a" stroke="#6f3a14" strokeWidth={6} /><path d="M-26 0Q0 -12 26 0Q0 12 -26 0Z" fill="#f2ead0" /></g>)}
          {LS.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={110 * s} fill="url(#ht)" opacity={0.9 * seen(x)} />)}
          <rect x={Math.sin(TAU * t) >= 0 ? sx - 240 : sx} y={0} width={240} height={H} fill="url(#sl)" opacity={0.7 * Math.abs(Math.sin(TAU * t))} transform={Math.sin(TAU * t) >= 0 ? '' : `translate(${2 * sx + 240} 0) scale(-1 1)`} /></g></g>
      <path d={`M${sx} 90V960`} stroke={NG} strokeWidth={6} /><path d={`M${sx} 90V960`} stroke={NG} strokeWidth={26} opacity={0.2} />{[90, 960].map((y) => <path key={y} d={`M${sx - 15} ${y}h30`} stroke={NG} strokeWidth={9} strokeLinecap="round" />)}
      {LS.map(([x, y, s], i) => { const k = seen(x), q = 84 * s + 40 * (1 - Math.min(1, k * 1.6)) * 0.5, o = 0.25 + 0.75 * Math.min(1, k * 1.7); return <g key={i} transform={`translate(${x} ${y + 5 * wave(t, 1)})`} stroke={k > 0.3 ? '#ffcf4a' : NG} strokeWidth={6} fill="none" opacity={o} strokeLinecap="round">{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => <path key={`${a}${b}`} d={`M${a * q} ${b * (q - 30)}V${b * q}H${a * (q - 30)}`} />)}<path d="M-9 0H9M0 -9V9" strokeWidth={4} /><path d={`M${q} ${-q}l30 -30h44`} strokeWidth={4} /><rect x={q + 78} y={-q - 42} width={70} height={24} rx={6} strokeWidth={3} /><rect x={q + 82} y={-q - 38} width={62 * Math.min(1, k * 1.5)} height={16} rx={4} fill={k > 0.3 ? '#ffcf4a' : NG} stroke="none" /></g>; })}
      {/* panel */}
      <g transform="translate(1390 620)"><rect width={430} height={330} rx={26} fill="#0a231a" stroke="#2f8f66" strokeWidth={4} /><g transform="translate(110 120)"><circle r={66} fill="none" stroke="#1f5f48" strokeWidth={19} /><circle r={66} fill="none" stroke={NG} strokeWidth={19} pathLength={100} strokeDasharray={`${40 + 34 * sc} 100`} strokeLinecap="round" transform="rotate(-90)" /><path d="M0 24C-22 6 -22 -20 0 -32C22 -20 22 6 0 24Z" fill={NG} /></g>{R(4, (i) => { const v = 0.35 + 0.3 * ((i * 7) % 4) / 3 + 0.25 * wave(t, 2, i * 0.21); return <g key={i} transform={`translate(212 ${62 + i * 36})`}><rect width={176} height={15} rx={7} fill="#1f5f48" /><rect width={176 * Math.min(1, v)} height={15} rx={7} fill={i === 1 ? '#ffcf4a' : NG} /></g>; })}<path d={wl(34, 396, 60, (x) => 270 + 24 * Math.sin(TAU * (x / 181 - 2 * t)) * Math.sin(TAU * (x / 90.5 + t)))} stroke={NG} strokeWidth={5} fill="none" /></g>
      <circle cx={1440} cy={566} r={11} fill={wave(t, 5) > 0 ? '#ff5a4a' : '#5a1f1a'} />{[0, 1, 2].map((i) => <rect key={i} x={1720 + i * 36} y={556} width={22} height={22} rx={5} fill="none" stroke="#2f8f66" strokeWidth={4} />)}
    </Sv>
  );
};
