import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** pengelap getah membersihkan tingkap berdebu: pengelap menyapu, buih turun. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

export const N0834SqueegeeWindow: React.FC = () => {
  const t = useT();
const k0 = md(t), P = [[0, 300, 190], [0.11, 1620, 190], [0.15, 1620, 400], [0.26, 300, 400], [0.3, 300, 610], [0.41, 1620, 610], [0.45, 1620, 820], [0.56, 300, 820], [0.62, 300, 1200], [0.96, 300, -130], [1, 300, 190]];
const at = (q: number) => { let i = 0; while (i < P.length - 2 && q > P[i + 1][0]) i++; const a = P[i], b = P[i + 1], u = ss(0, 1, (q - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; };
const [sx, sy0] = at(k0), sy = k0 > 0.62 && k0 < 0.96 ? 1300 : sy0, dirt = ss(0.64, 0.92, k0), q1 = Math.min(k0, 0.56), pts = rep(61, (i) => at((i / 60) * q1).map((v) => v.toFixed(0)).join(' ')), dr = (i: number) => md(t * 2 + i * 0.137);
  return (
    <AbsoluteFill style={{background: '#f2a9b4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="s" s="#ffd6cf #f7b3bd" /><mask id="m"><rect {...R(W, H)} fill="#fff" />{k0 < 0.64 && <path d={'M' + pts.join('L')} stroke="#000" strokeWidth={222} fill="none" strokeLinecap="butt" strokeLinejoin="miter" />}</mask></defs>
<rect {...R(W, H)} fill="#1f3f8f" /><g><rect x={120} y={60} width={1680} height={900} fill="url(#s)" /><circle cx={1310} cy={360} r={130} fill="#fff3ea" /><path d="M120 720L300 640V560H420V700H520V470H560V420H600V470H650V640H760V540H900V700H1010V600L1090 540L1170 600V690H1290V480H1420V650H1520V590H1640V700H1800V960H120Z" fill="#1f3f8f" opacity={0.35} /><path d="M120 830H240V700H360V820H460V640H600V830H720V740L800 670L880 740V840H1000V710H1130V830H1260V620H1300V560H1330V620H1380V820H1500V730H1620V840H1720V760H1800V960H120Z" fill="#1f3f8f" /><g fill="#ffd6cf">{rep(26, (i) => <rect key={i} x={[262, 300, 490, 530, 1020, 1060, 1284, 1330, 1524, 1566, 492, 532, 756][i % 13]} y={[724, 724, 670, 670, 740, 740, 650, 650, 760, 760, 730, 730, 770][i % 13] + (i > 12 ? 62 : 0)} width={19} height={29} opacity={0.35 + 0.65 * pulse(t, i * 0.137, 0.2)} />)}</g>
{[0, 1, 2].map((i) => { const x = 120 + md(t + i / 3) * 1900 - 90, f = wave(t, 8, i * 0.3); return <path key={i} d={`M${x - 36} ${250 + i * 60 - 14 - f * 15}Q${x - 14} ${240 + i * 60} ${x} ${254 + i * 60}Q${x + 14} ${240 + i * 60} ${x + 36} ${250 + i * 60 - 14 - f * 15}`} stroke="#1f3f8f" strokeWidth={7} fill="none" strokeLinecap="round" />; })}</g>
<g mask="url(#m)" opacity={k0 < 0.64 ? 1 : dirt}><rect x={120} y={60} width={1680} height={900} fill="#f2a9b4" opacity={0.78} />{rnd(17, 150).map((s, i) => <ellipse key={i} cx={120 + s[0] * 1680} cy={60 + s[1] * 900} rx={5 + s[2] * 26} ry={5 + s[2] * 20} fill={i % 3 ? '#fff' : '#e88a9a'} opacity={0.3 + s[1] * 0.3} />)}{rep(20, (i) => <path key={i} d={`M${160 + i * 84} ${100 + (i * 131) % 400}v${80 + (i * 67) % 260}`} stroke="#fff" strokeWidth={9} opacity={0.34} strokeLinecap="round" />)}</g>
{k0 < 0.62 && rep(13, (i) => { const u = i / 13, q = Math.max(0.005, k0 - 0.01 - u * 0.05), p = at(Math.min(q, 0.56)); return <circle key={i} cx={p[0] + 20 * Math.sin(i * 2)} cy={p[1] + 104 + dr(i) * 60} r={(13 - (i % 4) * 2.5) * (1 - dr(i))} fill="#fff" opacity={0.9} />; })}
<path d="M70 10H1850V1010H70ZM120 60V960H1800V60ZM946 60H974V960H946Z" fillRule="evenodd" fill="#16306f" /><path d="M40 1000H1880V1046H40Z" fill="#16306f" /><path d="M70 10H1850V22H70Z" fill="#2f56b0" />
<g transform={`translate(${sx} ${sy}) `}><path d="M-15 0H15V900H-15Z" fill="#fff3ea" /><path d="M-15 0H-3V900H-15Z" fill="#e88a9a" /><path d="M-60 20H60L32 84H-32Z" fill="#d94a66" /><g><rect x={-122} y={-14} width={244} height={38} rx={12} fill="#d94a66" /><rect x={-132} y={-30} width={264} height={20} rx={6} fill="#16306f" /></g><path d={`M-120 -34Q-60 ${-64 + 9 * wave(t, 9)} 0 -38T120 -34Z`} fill="#fff" opacity={0.92} />{rep(8, (i) => <circle key={i} cx={-112 + i * 32} cy={-42 - 5 * wave(t, 6, i * 0.2)} r={11 + (i % 3) * 5} fill="#fff" opacity={0.92} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
