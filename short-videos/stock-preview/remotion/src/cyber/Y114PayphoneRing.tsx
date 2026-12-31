import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, useT, W, wave} from '../lib';

/** Risograph dua dakwat: pondok telefon awam berdering dalam hujan malam. */
const r0 = mulberry32(114);
const RAIN = Array.from({length: 110}, () => ({x: r0() * 2100, p: r0(), k: 4 + Math.floor(r0() * 3), l: 24 + r0() * 46}));
const B = '#1f3fa8', P = '#ff5f8f', C = '#fbf1e0';

export const Y114PayphoneRing: React.FC = () => {
  const t = useT();
  const ring = pulse(t, 0.2, 0.09) + pulse(t, 0.7, 0.09), sh = ring * wave(t, 40) * 5;
  const booth = (dx: number, dy: number, c: string, f: (k: React.ReactNode) => React.ReactNode) => <g transform={`translate(${dx} ${dy})`} fill={c}>{f(null)}</g>;
  return (
    <AbsoluteFill style={{background: C}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <pattern id="d1" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="3.2" fill={B} /></pattern>
          <pattern id="d2" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="7" cy="7" r="5.2" fill={B} /></pattern>
          <pattern id="d3" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(70)"><circle cx="6.5" cy="6.5" r="3.4" fill={P} /></pattern>
          <pattern id="gr" width="190" height="170" patternUnits="userSpaceOnUse">{Array.from({length: 70}, (_, i) => <circle key={i} cx={(i * 67) % 190} cy={(i * 41) % 170} r={(i % 3) * 0.7 + 0.6} fill={C} />)}</pattern>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={B} /><stop offset="1" stopColor="#3a62cf" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#fd)" />
        {/* bangunan */}
        <path d="M0 860V330H150V250H330V420H470V860ZM1240 860V200H1420V300H1600V140H1760V380H1920V860Z" fill="#17307f" /><path d="M0 860V330H150V250H330V420H470V860ZM1240 860V200H1420V300H1600V140H1760V380H1920V860Z" fill="url(#gr)" opacity={0.5} />
        {Array.from({length: 40}, (_, i) => { const L = i < 16, x = L ? 30 + (i % 5) * 86 : 1280 + ((i * 3) % 8) * 78, y = L ? 460 + Math.floor(i / 5) * 90 : 420 + Math.floor((i - 16) / 6) * 96; return <rect key={i} x={x} y={y} width={34} height={46} fill={i % 3 ? '#17307f' : P} opacity={i % 3 ? 0 : 0.55 + 0.45 * pulse(t, (i * 0.137) % 1, 0.2)} />; })}
        <rect y={850} width={W} height={230} fill={B} /><rect y={850} width={W} height={230} fill="url(#d2)" opacity={0.35} />
        {/* cahaya */}
        <path d="M560 210L240 1000H1180L860 210Z" fill={P} opacity={0.55 + 0.3 * ring} /><path d="M560 210L240 1000H1180L860 210Z" fill="url(#gr)" opacity={0.8} /><ellipse cx={710} cy={985} rx={520} ry={70} fill={P} /><ellipse cx={710} cy={985} rx={520} ry={70} fill="url(#d1)" opacity={0.3} />
        {[0, 1, 2, 3, 4].map((i) => { const u = (t * 4 + i / 5) % 1, o = ring * (1 - u) * Math.min(1, u * 6); return <circle key={i} cx={710} cy={470} r={120 + u * 620} fill="none" stroke={i % 2 ? C : P} strokeWidth={26 * (1 - u) + 4} opacity={o} />; })}
        {/* pondok: lapisan merah jambu tersasar + biru */}
        {booth(-10, 9, P, () => <path d="M500 150H920V230H900V980H520V230H500Z" />)}
        <path d="M500 150H920V230H900V980H520V230H500Z" fill={C} />
        <path d="M490 140H930V236H490Z" fill={P} /><path d="M490 140H930V236H490Z" fill="url(#d1)" opacity={0.55} /><path d="M520 122H900V142H520Z" fill={B} />
        <g transform={`translate(710 188) rotate(${sh * 0.6})`}><path d="M-60 -10C-60 -34 60 -34 60 -10V8H30V-6H-30V8H-60Z" fill={C} /><path d="M-26 0H26L34 24H-34Z" fill={C} /></g>
        <path fillRule="evenodd" d="M516 236H904V986H516ZM552 272V950H868V272Z" fill={B} /><rect x={552} y={272} width={316} height={678} fill={P} opacity={0.35 + 0.3 * ring} /><rect x={552} y={272} width={316} height={678} fill="url(#d3)" opacity={0.7} />
        <path d="M552 610H868M660 272V610M760 272V330M552 780H868" stroke={B} strokeWidth={10} />
        {/* telefon */}
        <g transform={`translate(${710 + sh} 480)`}>
          <rect x={-118} y={-142} width={236} height={330} rx={22} fill={P} transform="translate(-9 9)" /><rect x={-118} y={-142} width={236} height={330} rx={22} fill={B} />
          <rect x={6} y={-112} width={86} height={52} rx={8} fill={C} />{Array.from({length: 12}, (_, i) => <rect key={i} x={6 + (i % 3) * 31} y={-40 + Math.floor(i / 3) * 31} width={23} height={23} rx={5} fill={i === 4 ? P : C} />)}<rect x={8} y={104} width={84} height={56} rx={8} fill={P} /><path d="M24 132H76" stroke={B} strokeWidth={8} />
          <path d="M-54 130C-60 260 40 250 30 330C24 380 -80 370 -84 300" stroke={C} strokeWidth={9} fill="none" strokeDasharray="7 6" />
          <g transform={`translate(-58 0) rotate(${sh * 2.4}) translate(${ring * -8} ${-Math.abs(sh) * 2.4})`}><path d="M-34 -118C-34 -146 34 -146 34 -118V-84H16C2 -50 2 50 16 84H34V122C34 150 -34 150 -34 122Z" fill={P} transform="translate(-7 7)" /><path d="M-34 -118C-34 -146 34 -146 34 -118V-84H16C2 -50 2 50 16 84H34V122C34 150 -34 150 -34 122Z" fill={C} stroke={B} strokeWidth={7} /></g>
        </g>
        <path d="M572 300L640 300L572 420Z" fill={C} opacity={0.6} />
        {RAIN.map((r, i) => { const u = (t * r.k + r.p) % 1; return <path key={i} d={`M${r.x - u * 260} ${u * 1220 - 90}l${-r.l * 0.24} ${r.l}`} stroke={i % 4 ? C : P} strokeWidth={3.4} opacity={0.5} strokeLinecap="round" />; })}
        <rect width={W} height={H} fill="url(#gr)" opacity={0.4} /><path fillRule="evenodd" d={`M0 0H${W}V${H}H0ZM36 36V${H - 36}H${W - 36}V36Z`} fill={C} />
      </svg>
    </AbsoluteFill>
  );
};
