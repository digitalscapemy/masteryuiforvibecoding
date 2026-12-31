import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Poster retro: rumah ditunda atas treler rendah menyeberang padang, roda berputar, langsir dan pokok melintas. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const P = 1920, MES = (seed: number, n: number) => many(seed, n, (r, i) => ({x: i * P / n + r() * 80, w: 180 + r() * 220, h: 90 + r() * 170, k: r()}));
const M1 = MES(4, 6), CAC = many(9, 7, (r, i) => ({x: i * P / 7 + r() * 120, s: 0.6 + r() * 0.6, k: r()}));
const BRS = many(12, 16, (r, i) => ({x: i * 120 + r() * 60, s: 0.6 + r() * 0.9}));
const GRN = many(6, 420, (r) => ({x: r() * W, y: r() * H, s: 0.8 + r() * 1.8}));

export const W267TowedHome: React.FC = () => {
  const t = useT();
  const b = Math.abs(wave(t, 6)) * -5 + wave(t, 4) * 1.6, rot = t * 360 * 9, Wh = ({x, r = 52}: {x: number; r?: number}) => <g transform={`translate(${x} ${900 - r + 40})`}><circle r={r} fill="#23303c" /><circle r={r * 0.6} fill="#f5e3c0" /><g transform={`rotate(${rot})`}>{seq(5).map((i) => <circle key={i} cx={r * 0.38} r={r * 0.11} fill="#23303c" transform={`rotate(${i * 72})`} />)}</g><circle r={r * 0.16} fill="#d9512c" /></g>;
  return (
    <AbsoluteFill style={{background: '#f2a65a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#e8633a', '#f2934e .4', '#f8c67a .8', '#fbe0a8')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{seq(6).map((i) => <circle key={i} cx={1340} cy={620} r={150 + i * 90} fill="#fff0c4" opacity={i ? 0.12 : 0.95} />)}
        {seq(4).map((i) => <path key={i} transform={`translate(${-400 + fr(i * 0.27 + t) * 2700} ${130 + (i * 83) % 230})`} d="M0 0H300a14 14 0 0 1 0 28H60M100 28H380a12 12 0 0 1 0 24H140" stroke="#fbe0a8" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} />)}
        <g transform={`translate(${-t * P} 0)`}>{[0, P].map((o) => <g key={o} transform={`translate(${o} 0)`}>{M1.map((m, i) => <g key={i}><path d={`M${m.x} 790L${m.x + m.w * 0.16} ${790 - m.h}H${m.x + m.w * 0.84}L${m.x + m.w} 790Z`} fill="#c94f33" /><path d={`M${m.x + m.w * 0.55} 790L${m.x + m.w * 0.6} ${790 - m.h}H${m.x + m.w * 0.84}L${m.x + m.w} 790Z`} fill="#8f3428" /><path d={`M${m.x + m.w * 0.12} ${790 - m.h * 0.7}H${m.x + m.w * 0.57}`} stroke="#f2934e" strokeWidth={9} opacity={0.6} /></g>)}</g>)}</g>
        <path d="M0 786H1920V1080H0Z" fill="#e8b05c" /><path d="M0 786H1920V806H0Z" fill="#f8d48c" />
        <g transform={`translate(${-fr(t * 2) * P} 0)`}>{[0, P].map((o) => <g key={o} transform={`translate(${o} 0)`}>{CAC.map((c, i) => <g key={i} transform={`translate(${c.x} 846) scale(${c.s})`}>{c.k > 0.4 ? <path d="M-22 0V-190a22 22 0 0 1 44 0V-110H50V-150a16 16 0 0 1 32 0V-96Q82 -76 62 -76H22V0ZM-22 -56H-60Q-80 -56 -80 -76V-120a16 16 0 0 1 32 0V-90H-22Z" fill="#2f7f7a" /> : <path d="M-60 0Q-50 -60 0 -64Q60 -60 66 0Z" fill="#a9643a" />}</g>)}</g>)}</g>
        <path d="M0 856H1920V1000H0Z" fill="#3a4a58" /><path d="M0 856H1920V866H0ZM0 990H1920V1000H0Z" fill="#fbe0a8" /><g transform={`translate(${-fr(t * 12) * 320} 0)`}>{seq(8).map((i) => <rect key={i} x={i * 320} y={948} width={170} height={12} fill="#f8c67a" />)}</g><path d="M0 1000H1920V1080H0Z" fill="#d9914a" />
        <ellipse cx={920} cy={934} rx={760} ry={18} fill="#1c2833" opacity={0.5} />
        <Wh x={300} /><Wh x={416} /><Wh x={532} />
        <g transform={`translate(0 ${b})`}><path d="M200 836H1120L1180 780H1330V820H1200L1140 876H200Z" fill="#23303c" /><path d="M200 836H1120" stroke="#d9512c" strokeWidth={9} />{[250, 700, 1060].map((x) => <rect key={x} x={x} y={804} width={56} height={34} fill="#8f3428" />)}
          <g transform={`rotate(${wave(t, 4, 0.1) * 0.5} 660 806)`}><rect x={250} y={500} width={820} height={306} fill="#2f7f7a" />{seq(8).map((i) => <path key={i} d={`M250 ${534 + i * 36}H1070`} stroke="#23635f" strokeWidth={5} />)}<rect x={980} y={500} width={90} height={306} fill="#1f5a57" opacity={0.6} />
            <path d="M200 510L420 310H900L1120 510Z" fill="#d9512c" /><path d="M900 310L1120 510H980L800 310Z" fill="#a93c24" />{seq(4).map((i) => <path key={i} d={`M${240 + (3 - i) * 48} ${470 - (3 - i) * 44}H${1070 - (3 - i) * 48}`} stroke="#8f3428" strokeWidth={5} strokeDasharray="44 12" />)}<rect x={480} y={250} width={74} height={120} fill="#8f3428" /><rect x={468} y={240} width={98} height={22} fill="#fbe0a8" />
            {[320, 860].map((x, i) => <g key={x}><rect x={x} y={574} width={130} height={136} fill="#1c2833" stroke="#fbe0a8" strokeWidth={12} /><path d={`M${x + 6} 580Q${x - 10 - Math.abs(wave(t, 5, i * 0.3)) * 40} 640 ${x - 30 - Math.abs(wave(t, 5, i * 0.3)) * 70} ${676 + wave(t, 5, i * 0.2) * 16}L${x + 40} 700Q${x + 52} 640 ${x + 60} 580Z`} fill="#fff6e0" /><path d={`M${x + 65} 574v136`} stroke="#fbe0a8" strokeWidth={8} /></g>)}
            <path d="M590 806V590H710V806Z" fill="#fbe0a8" /><path d="M604 806V604H696V806Z" fill="#d9512c" /><circle cx={680} cy={708} r={7} fill="#fbe0a8" /><rect x={560} y={560} width={180} height={18} fill="#fbe0a8" /></g>
          <path d="M320 806Q300 540 660 296Q1020 540 1010 806" stroke="#f8c67a" strokeWidth={6} fill="none" opacity={0.0} />
        </g>
        <Wh x={1290} r={58} /><Wh x={1610} r={58} />
        <g transform={`translate(0 ${b * 0.7})`}><path d="M1210 846V760H1400V560Q1400 530 1430 530H1590Q1616 530 1626 556L1668 690L1716 706Q1736 712 1736 734V846Z" fill="#fbe0a8" /><path d="M1210 846V806H1736V846Z" fill="#d9512c" /><path d="M1440 566H1584L1624 690H1440Z" fill="#2f7f7a" /><path d="M1470 566L1450 690H1500L1530 566Z" fill="#8fcfc4" opacity={0.7} /><path d="M1420 720V836M1530 740h40" stroke="#a9643a" strokeWidth={7} strokeLinecap="round" /><rect x={1376} y={470} width={18} height={300} fill="#8a949c" /><rect x={1706} y={746} width={34} height={30} rx={6} fill="#fff" /><rect x={1450} y={508} width={110} height={22} rx={8} fill="#d9512c" /><circle cx={1505} cy={504} r={16} fill="#ffd23c" opacity={0.6 + 0.4 * wave(t, 8)} /></g>
        {seq(8).map((i) => { const u = fr(t * 4 + i / 8); return <circle key={i} cx={1384 - u * 260} cy={460 - u * 110 + wave(t, 2, i * 0.2) * 8} r={12 + u * 40} fill="#fff0d0" opacity={(1 - u) * 0.6 * ss(0, 0.1, u)} />; })}
        <g transform={`translate(${-fr(t * 6) * P} 0)`}>{[0, P].map((o) => BRS.map((q, i) => <path key={`${o}${i}`} transform={`translate(${q.x + o} 1086) scale(${q.s})`} d="M-50 0L-36 -60L-20 -14L-8 -84L8 -16L26 -66L46 0Z" fill="#8f5a2c" />))}</g>
        {GRN.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={i % 2 ? '#fff' : '#3a1a10'} opacity={0.13} />)}
      </svg>
    </AbsoluteFill>
  );
};
