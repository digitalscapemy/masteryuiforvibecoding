import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Pelan biru: lif timba mengangkat bijirin ke puncak, paip mengagih ke tiga silo, lori menunggu di bawah. */
const L = '#e9f6ff', D = '#9fd0f2';
const GROUND = 930, TX = 960, TOP = 120;
const SILOS = [1160, 1420, 1680];
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const alongPoly = (p: number[][], u: number) => { const l = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), T = l.reduce((a, b) => a + b, 0); let s = u * T, i = 0; while (i < l.length - 1 && s > l[i]) s -= l[i++]; const k = Math.min(1, s / l[i]); return [lerp(p[i][0], p[i + 1][0], k), lerp(p[i][1], p[i + 1][1], k)]; };
const Dim: React.FC<{x0: number; y0: number; x1: number; y1: number}> = ({x0, y0, x1, y1}) => { const v = x0 === x1; return <g stroke={D} strokeWidth={2} fill="none" opacity={0.75}><path d={`M${x0} ${y0}L${x1} ${y1}`} />{v ? <path d={`M${x0 - 14} ${y0}h28M${x0 - 14} ${y1}h28M${x0 - 7} ${y0 + 16}l7 -16l7 16M${x0 - 7} ${y1 - 16}l7 16l7 -16`} /> : <path d={`M${x0} ${y0 - 14}v28M${x1} ${y0 - 14}v28M${x0 + 16} ${y0 - 7}l-16 7l16 7M${x1 - 16} ${y0 - 7}l16 7l-16 7`} />}</g>; };
const Fan: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill="#0f4f8d" stroke={L} strokeWidth={4} /><g transform={`rotate(${t * 360 * 3})`}>{[0, 1, 2, 3].map((i) => <path key={i} transform={`rotate(${i * 90})`} d={`M0 0C${r * 0.2} ${-r * 0.3} ${r * 0.5} ${-r * 0.8} ${r * 0.1} ${-r * 0.86}C${-r * 0.2} ${-r * 0.7} ${-r * 0.1} ${-r * 0.3} 0 0Z`} fill={D} opacity={0.8} />)}</g><circle r={5} fill={L} /></g>;

export const F210SiloBlueprint: React.FC = () => {
  const t = useT(), n = 22, P = (GROUND - 40 - TOP - 60) * 2 + TAU * 40, x0 = TX - 40, x1 = TX + 40, yT = TOP + 60, yB = GROUND - 40, len = yB - yT;
  const belt = (s: number) => { s = ((s % P) + P) % P; if (s < len) return [x0, yB - s, -90]; s -= len; if (s < Math.PI * 40) { const a = Math.PI + s / 40; return [TX + Math.cos(a) * 40, yT + Math.sin(a) * 40, a * 57.3 + 90]; } s -= Math.PI * 40; if (s < len) return [x1, yT + s, 90]; s -= len; const a = s / 40; return [TX + Math.cos(a) * 40, yB + Math.sin(a) * 40, a * 57.3 + 90]; };
  const pipes = SILOS.map((sx) => [[TX + 52, 176], [TX + 120, 214], [sx - 40, 214 + (sx - 1160) * 0.06], [sx, 262 + (sx - 1160) * 0.06]]);
  return (
    <AbsoluteFill style={{background: '#0d4a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.35" r="0.95"><stop offset="0" stopColor="#1c6cb3" /><stop offset="1" stopColor="#08305e" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#bfe2fb" strokeWidth={1} opacity={0.16} /></pattern>
          <pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" fill="none" stroke="#d6eefe" strokeWidth={1.8} opacity={0.24} /></pattern>
          <pattern id="hat" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke={L} strokeWidth={2} opacity={0.4} /></pattern>
          <pattern id="gr" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx={4} cy={4} r={2.6} fill="#ffdb8a" /><circle cx={12} cy={11} r={2.6} fill="#ffc95c" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={L} strokeWidth={4} /><rect x={50} y={50} width={W - 100} height={H - 100} fill="none" stroke={L} strokeWidth={1.6} />
        {/* pandangan atas silo: kiri */}
        <g transform="translate(230 270)" stroke={D} fill="none" strokeWidth={2.4} opacity={0.9}>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${i * 130} 0)`}><circle r={58} /><circle r={48} strokeDasharray="6 8" /><path d="M-74 0H74M0 -74V74" strokeWidth={1.4} strokeDasharray="18 6 4 6" /><g transform={`rotate(${t * 360 * (i % 2 ? -1 : 1)})`}><path d="M0 0L48 0" stroke="#ffdb8a" strokeWidth={5} /></g><circle r={6} fill={L} /></g>)}
        </g>
        <Dim x0={172} y0={372} x1={548} y1={372} />
        {/* tanah */}
        <rect x={70} y={GROUND} width={W - 140} height={46} fill="url(#hat)" /><path d={`M70 ${GROUND}H${W - 70}`} stroke={L} strokeWidth={5} />
        {/* silo */}
        {SILOS.map((x, i) => { const y0 = 330 + i * 0, lv = 560 - i * 60 + wave(t, 1, i * 0.33) * 34, R = 108; return (
          <g key={i}>
            <path d={`M${x - R + 5} ${lv + 16}Q${x} ${lv - 50} ${x + R - 5} ${lv + 16}V760L${x + 16} 852H${x - 16}L${x - R + 5} 760Z`} fill="url(#gr)" opacity={0.95} />
            <path d={`M${x - R} ${y0}V760L${x - 18} 856H${x + 18}L${x + R} 760V${y0}Z`} fill="none" stroke={L} strokeWidth={5} /><path d={`M${x - R - 8} ${y0}L${x - 26} 276H${x + 26}L${x + R + 8} ${y0}Z`} fill="#125a9d" stroke={L} strokeWidth={5} />
            {Array.from({length: 9}, (_, j) => <path key={j} d={`M${x - R} ${y0 + 46 + j * 44}H${x + R}`} stroke={D} strokeWidth={1.8} opacity={0.55} />)}
            {[-0.6, -0.2, 0.2, 0.6].map((k) => <path key={k} d={`M${x + k * 26} 276L${x + k * (R + 8)} ${y0}`} stroke={D} strokeWidth={1.8} />)}
            <path d={`M${x - R + 12} 760V${GROUND}M${x + R - 12} 760V${GROUND}M${x - R + 12} 790L${x + R - 12} ${GROUND}M${x + R - 12} 790L${x - R + 12} ${GROUND}`} stroke={L} strokeWidth={4} opacity={0.85} />
            <path d={`M${x + R + 12} ${y0 - 6}V${GROUND}M${x + R + 26} ${y0 - 6}V${GROUND}${Array.from({length: 26}, (_, j) => `M${x + R + 12} ${y0 + 10 + j * 22}h14`).join('')}`} stroke={D} strokeWidth={2} opacity={0.7} />
            <Fan x={x - R + 2} y={700} r={26} t={t} />
            {Array.from({length: 7}, (_, j) => { const u = (t * 8 + j / 7 + i * 0.3) % 1; return <circle key={j} cx={x + Math.sin(j * 4) * 8} cy={lerp(290, lv - 20, u * u)} r={4} fill="#ffdb8a" opacity={u > 0.96 ? 0 : 1} />; })}
          </g>); })}
        {/* paip agihan */}
        {pipes.map((p, i) => <g key={i}><path d={'M' + p.map((q) => q.join(' ')).join('L')} stroke={L} strokeWidth={25} fill="none" strokeLinejoin="round" /><path d={'M' + p.map((q) => q.join(' ')).join('L')} stroke="#10539a" strokeWidth={17} fill="none" strokeLinejoin="round" /></g>).reverse()}
        {pipes.map((p, i) => { const m = 6 + i * 5; return Array.from({length: m * 2}, (_, j) => { const u = (t * (5 - i) + j / m / 2) % 1, q = alongPoly(p, u); return <circle key={i + '-' + j} cx={q[0]} cy={q[1] + ((j * 7) % 9) - 4} r={4.2} fill="#ffdb8a" />; }); })}
        {/* menara lif */}
        <path d={`M${TX - 66} ${TOP + 40}L${TX - 40} ${TOP - 20}H${TX + 40}L${TX + 66} ${TOP + 40}V${GROUND}H${TX - 66}Z`} fill="#0f4f8d" fillOpacity={0.75} stroke={L} strokeWidth={5} />
        <path d={`M${x0} ${yB}V${yT}A40 40 0 0 1 ${x1} ${yT}V${yB}A40 40 0 0 1 ${x0} ${yB}Z`} fill="none" stroke={D} strokeWidth={5} />
        {[yT, yB].map((y) => <g key={y} transform={`translate(${TX} ${y}) rotate(${t * 360 * 4})`}><circle r={34} fill="#0b3f74" stroke={L} strokeWidth={4} />{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M-34 0H34" stroke={L} strokeWidth={3} />)}</g>)}
        {Array.from({length: n}, (_, i) => { const b = belt((i + t * 8) * P / n), up = b[2] === -90 || (b[1] < yT && b[0] < TX); return <g key={i} transform={`translate(${b[0]} ${b[1]}) rotate(${b[2]})`}><path d="M-12 0V-22L10 -26L14 0Z" fill={up ? '#ffc95c' : '#0b3f74'} stroke={L} strokeWidth={3.4} strokeLinejoin="round" /></g>; })}
        {Array.from({length: 12}, (_, i) => { const y = 230 + i * 54; return <path key={i} d={`M${TX - 66} ${y}h-16v26h16`} stroke={D} strokeWidth={2} fill="none" />; })}
        {/* corong terima + lori */}
        <path d={`M${TX - 330} ${GROUND - 4}L${TX - 230} ${GROUND + 62}H${TX - 60}`} stroke={L} strokeWidth={5} fill="none" /><path d={`M${TX - 230} ${GROUND + 36}H${TX - 30}`} stroke="#ffdb8a" strokeWidth={12} strokeDasharray="7 13" strokeDashoffset={-t * 20 * 40} />
        <g transform="translate(330 0)" stroke={L} strokeWidth={5} fill="#0f4f8d" strokeLinejoin="round">
          <path d={`M0 ${GROUND - 60}V${GROUND - 170}H300V${GROUND - 60}Z`} /><path d={`M8 ${GROUND - 170}Q150 ${GROUND - 226 + wave(t, 1) * 8} 292 ${GROUND - 170}Z`} fill="url(#gr)" /><path d={`M-14 ${GROUND - 44}V${GROUND - 150}H-74L-112 ${GROUND - 104}V${GROUND - 44}Z`} /><path d={`M-30 ${GROUND - 136}H-68L-94 ${GROUND - 102}H-30Z`} fill="#8fc8ef" fillOpacity={0.4} /><path d={`M-112 ${GROUND - 44}H306`} strokeWidth={8} />
          {[-66, 60, 200, 258].map((x) => <g key={x}><circle cx={x} cy={GROUND - 30} r={30} /><circle cx={x} cy={GROUND - 30} r={12} fill={D} /></g>)}
          {[60, 120, 180, 240].map((x) => <path key={x} d={`M${x} ${GROUND - 166}V${GROUND - 64}`} strokeWidth={2.4} />)}
        </g>
        <Dim x0={TX - 120} y0={TOP - 20} x1={TX - 120} y1={GROUND} /><Dim x0={SILOS[0] - 108} y0={1000} x1={SILOS[2] + 108} y1={1000} />
        {Array.from({length: 6}, (_, i) => <circle key={i} cx={110 + i * 34} cy={100} r={9} fill={L} opacity={0.2 + 0.8 * pulse(t * 1, i / 6, 0.1)} />)}
        {Array.from({length: 70}, (_, i) => { const r = mulberry32(i + 5); return <circle key={i} cx={r() * W} cy={r() * H} r={r() * 1.8} fill="#fff" opacity={0.35} />; })}
      </svg>
    </AbsoluteFill>
  );
};
