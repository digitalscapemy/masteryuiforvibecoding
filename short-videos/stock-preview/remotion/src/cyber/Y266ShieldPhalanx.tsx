import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro: barisan perisai gangsa bertaut seperti phalanx menahan hujan tombak merah. Tiada orang. */
const R = mulberry32(266), INK = '#3a1518';
const SH = [{x: 190, y: 840}, {x: 575, y: 830}, {x: 960, y: 824}, {x: 1345, y: 830}, {x: 1730, y: 840}], BK = [{x: 382, y: 648}, {x: 767, y: 636}, {x: 1153, y: 636}, {x: 1538, y: 648}];
const NL = Array.from({length: 22}, (_, i) => { const b = i % 9 < 4 ? BK[i % 9] : SH[(i % 9) - 4]; return {p: ((i * 7) % 22) / 22, x: b.x + (R() - 0.5) * 210, y: b.y - 150 - R() * 40 + (i % 9 < 4 ? 0 : 10), a: 0.22 + R() * 0.16, r: R() > 0.5 ? 1 : -1}; });
const Disc: React.FC<{t: number; i: number; bump: number}> = ({t, i, bump}) => (
  <g transform={`translate(0 ${bump * 9})`}>
    <circle r={214} fill={INK} /><circle r={204} fill="#d9963c" /><path d="M-204 0A204 204 0 0 1 0 -204V0Z" fill="#f2bb5c" transform="rotate(20)" /><path d="M204 0A204 204 0 0 1 0 204V0Z" fill="#b36f26" transform="rotate(20)" />
    <circle r={176} fill={INK} /><circle r={169} fill={i % 2 ? '#b3282d' : '#8f1f28'} /><path d="M0 -169A169 169 0 0 1 169 0H0Z" fill={i % 2 ? '#c93a38' : '#a82c32'} transform="rotate(-60)" />
    {Array.from({length: 24}, (_, k) => <circle key={k} cx={Math.cos((k / 24) * TAU) * 190} cy={Math.sin((k / 24) * TAU) * 190} r={6.5} fill={INK} />)}
    <g transform={`rotate(${(i % 2 ? 1 : -1) * 45 * t})`}>{Array.from({length: 8}, (_, k) => <g key={k} transform={`rotate(${k * 45})`}><path d="M0 -150L22 -74L0 -52L-22 -74Z" fill="#f2bb5c" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M0 -150V-52L22 -74Z" fill="#d9963c" /></g>)}</g>
    <circle r={60} fill={INK} /><circle r={53} fill="#f2bb5c" /><path d="M0 -36C12 -29 20 -28 28 -29C29 -4 20 16 0 28C-20 16 -29 -4 -28 -29C-20 -28 -12 -29 0 -36Z" fill="#8f1f28" /><circle r={204} fill="#fff3d2" opacity={0.4 * bump} />
    <path d="M-150 -118A190 190 0 0 1 -50 -183" stroke="#fff3d2" strokeWidth={13} fill="none" strokeLinecap="round" />
  </g>
);

export const Y266ShieldPhalanx: React.FC = () => {
  const t = useT(), HIT = 0.42;
  const nl = NL.map((n) => ({...n, u: (n.p + t * 2) % 1}));
  const bump = (cx: number, cy: number) => Math.min(1, nl.reduce((s, n) => s + (Math.abs(n.x - cx) < 130 && Math.abs(n.y - cy + 160) < 60 && n.u > HIT ? Math.exp(-(n.u - HIT) * 22) : 0), 0));
  return (
    <AbsoluteFill style={{background: '#f3dfb4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#f3dfb4" />
        <g transform={`translate(960 720) rotate(${20 * t})`}>{Array.from({length: 18}, (_, i) => <path key={i} transform={`rotate(${i * 20})`} d="M0 0L-116 -1400H116Z" fill="#eec98a" />)}</g>
        <circle cx={960} cy={720} r={520 + 7 * wave(t, 1)} fill="#e8a24a" opacity={0.75} /><circle cx={960} cy={720} r={410 + 7 * wave(t, 1, 0.12)} fill="#dd7a3a" opacity={0.75} />
        <path d="M0 700L200 610L400 680L620 590L800 660L1000 600L1240 676L1440 596L1660 676L1920 610V900H0Z" fill="#b0583a" /><path d="M0 760L300 690L640 750L980 700L1320 752L1640 700L1920 748V920H0Z" fill="#8a3a34" />
        {BK.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) scale(0.86)`}><Disc t={t} i={i + 1} bump={bump(b.x, b.y)} /></g>)}
        <path d="M0 960H1920V1080H0Z" fill={INK} />
        {SH.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y})`}><Disc t={t} i={i} bump={bump(b.x, b.y)} /></g>)}
        <path d="M0 1010C400 990 900 1022 1920 996V1080H0Z" fill={INK} />{Array.from({length: 40}, (_, i) => <path key={i} d={`M${i * 49 + 10} ${1020 + (i % 3) * 8}l${-8 + 4 * wave(t, 2, i * 0.1)} -46l16 44z`} fill={INK} />)}
        {/* tombak */}
        {nl.map((n, i) => { const L = 230, dx = Math.sin(n.a), dy = Math.cos(n.a);
          if (n.u < HIT) { const q = n.u / HIT, d = (1 - q) * 1150; return <g key={i} transform={`translate(${n.x + dx * d} ${n.y - dy * d}) rotate(${(n.a * 180) / Math.PI})`}><path d={`M-5 -${L}H5V-34H-5Z`} fill={INK} /><path d="M0 0L-15 -44L0 -34L15 -44Z" fill="#c9262b" stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d={`M-5 -${L}l-14 -26v-40l14 22zM5 -${L}l14 -26v-40l-14 22z`} fill="#c9262b" /><path d={`M-16 -${L + 90}v-120M0 -${L + 100}v-170M16 -${L + 90}v-120`} stroke="#c9262b" strokeWidth={5} opacity={0.5} /></g>; }
          const q = (n.u - HIT) / (1 - HIT); return <g key={i} opacity={Math.min(1, (1 - q) * 3)}>{[0, 1].map((k) => <g key={k} transform={`translate(${n.x + (k ? 1 : -1) * n.r * 190 * q} ${n.y - 30 - 330 * q + 620 * q * q}) rotate(${(k ? 1 : -1) * n.r * 420 * q + 20})`}>{k ? <><path d="M-5 -86H5V0L0 14L-5 0Z" fill={INK} /><path d="M-5 -86l-14 -26v-40l14 22zM5 -86l14 -26v-40l-14 22z" fill="#c9262b" /></> : <><path d="M-5 -60L0 -74L5 -60V20H-5Z" fill={INK} /><path d="M0 54L-15 10L0 20L15 10Z" fill="#c9262b" stroke={INK} strokeWidth={4} strokeLinejoin="round" /></>}</g>)}{q < 0.3 ? [-70, -35, 0, 35, 70].map((a) => <path key={a} transform={`translate(${n.x} ${n.y}) rotate(${a})`} d={`M0 ${-18 - 90 * q}V${-50 - 130 * q}`} stroke="#fff3d2" strokeWidth={9 * (1 - q / 0.3)} strokeLinecap="round" />) : null}</g>; })}
        {Array.from({length: 240}, (_, i) => <circle key={i} cx={(i * 919) % 1920} cy={(i * 563) % 1080} r={1 + (i % 3) * 0.9} fill={i % 2 ? INK : '#fff7de'} opacity={0.17} />)}
      </svg>
    </AbsoluteFill>
  );
};
