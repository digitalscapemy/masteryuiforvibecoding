import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph tiga dakwat: rak pelayan terlalu panas terbakar, muncung gas pemadam menyembur dari siling. */
const R = '#ff4b3a', Y = '#ffc72e', B = '#24338f', C = '#fbf2df';
const r0 = mulberry32(172);
const SPK = Array.from({length: 44}, () => ({x: (r0() - 0.5) * 420, p: r0(), k: 1 + Math.floor(r0() * 2), w: r0(), s: 3 + r0() * 6}));

export const Y172RackFire: React.FC = () => {
  const t = useT();
  const X = 1270;
  const flame = (w: number, h: number, ph: number, k: number, y0: number, dx = 0) => {
    const n = 7, L: [number, number][] = [], tips = Array.from({length: n}, (_, i) => { const u = i / (n - 1), base = Math.sin(Math.PI * (0.12 + u * 0.76)), f = 0.72 + 0.28 * wave(t, k + (i % 3), ph + i * 0.29); return [X + dx + (u - 0.5) * w + wave(t, k, ph + i * 0.21) * 16, y0 - h * base * f * (i % 2 ? 1 : 0.8)] as [number, number]; });
    tips.forEach((p, i) => { L.push(p); if (i < n - 1) { const q = tips[i + 1]; L.push([(p[0] + q[0]) / 2, Math.max(p[1], q[1]) + h * 0.26]); } });
    return `M${X + dx - w * 0.56} ${y0}` + L.map((p, i) => { const pr = i ? L[i - 1] : [X + dx - w * 0.56, y0]; return i % 2 ? `C${pr[0] + 5} ${pr[1] + h * 0.16} ${p[0] - 12} ${p[1]} ${p[0]} ${p[1]}` : `C${pr[0] + 14} ${pr[1]} ${p[0] - 9} ${p[1] + h * 0.18} ${p[0]} ${p[1]}`; }).join('') + `C${L[L.length - 1][0] + 8} ${L[L.length - 1][1] + h * 0.2} ${X + dx + w * 0.6} ${y0 - h * 0.12} ${X + dx + w * 0.56} ${y0}Z`;
  };
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(22)"><circle cx="7" cy="7" r="3.6" fill={B} /></pattern><pattern id="d2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(68)"><circle cx="7" cy="7" r="3.8" fill={R} /></pattern><pattern id="d3" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="8" cy="8" r="2.6" fill={R} /></pattern>
          <pattern id="gr" width="170" height="190" patternUnits="userSpaceOnUse">{Array.from({length: 80}, (_, i) => <circle key={i} cx={(i * 59) % 170} cy={(i * 83) % 190} r={0.7 + (i % 3) * 0.7} fill={C} />)}</pattern>
        </defs>
        <rect width={W} height={H} fill={C} /><rect width={W} height={H} fill={Y} opacity={0.25} /><circle cx={X} cy={520} r={520 + wave(t, 3) * 14} fill={Y} opacity={0.75} /><circle cx={X} cy={520} r={520 + wave(t, 3) * 14} fill="url(#d3)" opacity={0.8} />
        {/* siling, paip */}
        <rect width={W} height={62} fill={B} /><path d="M0 104H1920" stroke={B} strokeWidth={24} /><path d="M0 104H1920" stroke={C} strokeWidth={5} opacity={0.6} transform="translate(0 -5)" />
        {[X - 330, X + 330].map((x, i) => <g key={x}><path d={`M${x} 104V152`} stroke={B} strokeWidth={20} /><path d={`M${x - 34} 152H${x + 34}L${x + 20} 186H${x - 20}Z`} fill={R} /><path d={`M${x - 34} 152H${x + 34}L${x + 20} 186H${x - 20}Z`} fill="url(#d1)" opacity={0.4} />
          {Array.from({length: 11}, (_, k) => { const u = (t * 3 + k / 11) % 1, dir = i ? -1 : 1, px = x + dir * u * 250 + Math.sin(k * 5) * 26 * u, py = 196 + u * 330; return <circle key={k} cx={px} cy={py} r={14 + u * 74} fill={C} stroke={B} strokeWidth={4} opacity={Math.min(1, u * 8) * (1 - u) * 1.2} />; })}</g>)}
        {/* asap */}
        {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <g key={i} opacity={Math.min(1, u * 5) * (1 - u)}><circle cx={X + Math.sin(i * 4 + u * 4) * (60 + u * 130)} cy={300 - u * 330} r={56 + u * 110} fill={B} opacity={0.85} /><circle cx={X + Math.sin(i * 4 + u * 4) * (60 + u * 130)} cy={300 - u * 330} r={56 + u * 110} fill="url(#gr)" /></g>; })}
        <path d={flame(392, 430, 0.1, 3, 470)} fill={R} transform="translate(-9 7)" /><path d={flame(290, 330, 0.5, 4, 470)} fill={Y} /><path d={flame(170, 205, 0.8, 5, 470)} fill={C} />
        {/* rak */}
        <rect x={X - 220} y={392} width={440} height={590} fill={R} transform="translate(-10 9)" /><rect x={X - 220} y={392} width={440} height={590} rx={6} fill={B} /><rect x={X - 220} y={392} width={440} height={590} fill="url(#gr)" opacity={0.7} />
        {Array.from({length: 8}, (_, i) => { const y = 418 + i * 68, hot = i < 4; return <g key={i}><rect x={X - 192} y={y} width={384} height={54} rx={5} fill={hot ? R : C} /><rect x={X - 192} y={y} width={384} height={54} rx={5} fill={hot ? 'url(#d1)' : 'url(#d3)'} opacity={hot ? 0.45 : 0.6} />{[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={X - 176 + k * 34} y={y + 14} width={22} height={26} fill={B} />)}{[0, 1, 2].map((k) => <circle key={k} cx={X + 80 + k * 38} cy={y + 27} r={10} fill={hot ? Y : B} opacity={0.3 + 0.7 * Math.max(0, wave(t, 3 + k + (i % 3), i * 0.27 + k * 0.4))} />)}</g>; })}
        <path d={`M${X + 150} 392V982H${X + 220}V392Z`} fill={B} opacity={0.35} />
        {/* api celah rak */}
        {[[-120, 640], [60, 700], [150, 572]].map(([dx, y], i) => <g key={i}><path d={flame(150, 150, i * 0.33, 4 + i, y, dx)} fill={R} /><path d={flame(90, 92, i * 0.33 + 0.4, 5 + i, y, dx)} fill={Y} /></g>)}
        {SPK.map((s, i) => { const u = (t * s.k * 2 + s.p) % 1; return <rect key={i} x={X + s.x * (0.6 + u) + Math.sin(TAU * (u + s.w)) * 40} y={470 - u * 460} width={s.s * 1.6} height={s.s * 1.6} fill={i % 2 ? R : Y} stroke={B} strokeWidth={1.5} opacity={Math.min(1, u * 8) * (1 - u)} transform={`rotate(45 ${X + s.x} ${470 - u * 460})`} />; })}
        <rect y={978} width={W} height={102} fill={B} /><rect y={978} width={W} height={102} fill="url(#gr)" /><ellipse cx={X} cy={1000} rx={430} ry={30} fill={R} opacity={0.7 + 0.2 * wave(t, 4)} /><ellipse cx={X} cy={1000} rx={250} ry={17} fill={Y} opacity={0.8} />
        {/* penggera kiri */}
        <g transform="translate(300 470)"><rect x={-70} y={-88} width={140} height={176} rx={18} fill={R} transform="translate(-8 8)" /><rect x={-70} y={-88} width={140} height={176} rx={18} fill={B} /><circle cy={-24} r={42} fill={wave(t, 5) > 0 ? Y : R} /><circle cy={-24} r={18} fill={C} />{[0, 1, 2].map((i) => <rect key={i} x={-42} y={36 + i * 15} width={84} height={7} rx={3} fill={C} />)}{[1, 2].map((k) => [-1, 1].map((s) => <path key={`${k}${s}`} d={`M${s * (70 + k * 34)} -74Q${s * (100 + k * 40)} -24 ${s * (70 + k * 34)} 26`} stroke={R} strokeWidth={13} fill="none" strokeLinecap="round" opacity={Math.max(0, wave(t, 5, -k * 0.14))} />))}</g>
        <path fillRule="evenodd" d={`M0 0H${W}V${H}H0ZM30 30V${H - 30}H${W - 30}V30Z`} fill={C} />
      </svg>
    </AbsoluteFill>
  );
};
