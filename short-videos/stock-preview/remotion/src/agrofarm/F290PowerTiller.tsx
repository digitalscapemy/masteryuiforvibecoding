import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan blok kayu Jepun: roda sangkar pembajak tangan memusing lumpur bendang menjadi ombak bercakar buih; warna nila dan krim. */
const IN = '#1c2f57', PR = '#35578f', LT = '#8fb0cf', CR = '#f3e6c8', RD = '#c9472f', MD = '#c8a878';
const C = {x: 690, y: 560}, R = 330, NB = 12;
const rnd = mulberry32(290);
const WG = Array.from({length: 54}, (_, i) => ({y: 40 + i * 20, o: 0.05 + rnd() * 0.08, p: rnd() * 6}));
/** bilah ombak: barisan puncak bercakar, period L */
const waveD = (L: number, h: number, y: number) => `M0 ${y}C${L * 0.2} ${y} ${L * 0.34} ${y - h * 0.5} ${L * 0.46} ${y - h * 0.92}C${L * 0.58} ${y - h * 1.16} ${L * 0.76} ${y - h * 1.02} ${L * 0.8} ${y - h * 0.68}C${L * 0.72} ${y - h * 0.8} ${L * 0.62} ${y - h * 0.68} ${L * 0.64} ${y - h * 0.44}C${L * 0.68} ${y - h * 0.16} ${L * 0.84} ${y} ${L} ${y}`;
const foam = (L: number, h: number, y: number) => { // cakar buih di bibir ombak
  const out: string[] = []; for (let i = 0; i < 7; i++) { const q = i / 6, x = L * (0.5 + q * 0.3), yy = y - h * (0.99 - (q - 0.35) ** 2 * 1.3) + q * h * 0.2, s = h * 0.11 * (1.1 - q * 0.3); out.push(`M${x} ${yy}c${s * 0.4} ${s * 0.2} ${s * 0.9} ${s * 0.9} ${s * 0.7} ${s * 1.7}c${-s * 0.4} ${-s * 0.5} ${-s * 0.8} ${-s * 0.5} ${-s * 0.7} ${s * 0.1}c${-s * 0.5} ${-s * 0.5} ${-s * 0.6} ${-s * 1.2} 0 ${-s * 1.8}Z`); } return out.join(''); };
const Row: React.FC<{t: number; n: number; L: number; h: number; y: number; c: string; c2: string; hh?: number}> = ({t, n, L, h, y, c, c2, hh = 0}) => { const x = ((t * n) % 1) * L; return <>{Array.from({length: Math.ceil(W / L) + 2}, (_, k) => <g key={k} transform={`translate(${(k - 1) * L + x} ${hh})`}><path d={`${waveD(L, h, y)}V${H + 60}H0Z`} fill={c} /><path d={waveD(L, h, y)} stroke={IN} strokeWidth={7} fill="none" strokeLinejoin="round" />{[0.2, 0.36, 0.52].map((q) => <path key={q} d={`M${L * (0.08 + q * 0.2)} ${y + h * q * 0.9}C${L * 0.34} ${y + h * (q * 0.8 - 0.1)} ${L * (0.44 + q * 0.04)} ${y - h * (0.4 - q * 0.5)} ${L * (0.52 + q * 0.06)} ${y - h * (0.8 - q * 0.7)}`} stroke={c2} strokeWidth={6} fill="none" strokeLinecap="round" />)}<path d={foam(L, h, y)} fill={CR} stroke={IN} strokeWidth={4} strokeLinejoin="round" /></g>)}</>; };
const SPL = Array.from({length: 70}, () => ({p: rnd(), a: -0.35 - rnd() * 1.25, v: 420 + rnd() * 520, k: 3 + Math.floor(rnd() * 4), r: 6 + rnd() * 17}));

export const F290PowerTiller: React.FC = () => {
  const t = useT();
  const rot = -t * (360 / NB) * 14, jy = wave(t, 9) * 2.4;
  const drop = (r: number) => `M0 ${-r * 1.5}C${r * 0.4} ${-r * 0.6} ${r} 0 ${r} ${r * 0.45}A${r} ${r} 0 0 1 ${-r} ${r * 0.45}C${-r} 0 ${-r * 0.4} ${-r * 0.6} 0 ${-r * 1.5}Z`;
  return (
    <AbsoluteFill style={{background: CR}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="k290" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f86b3" /><stop offset=".3" stopColor="#c9d2c4" /><stop offset=".7" stopColor="#f5e4bd" /><stop offset="1" stopColor="#efc08d" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#k290)" />
        <circle cx={1500} cy={330} r={120} fill={RD} />
        {/* awan jalur ukiyo-e */}
        {[[0, 180, 620], [0.42, 268, 460], [0.72, 420, 560]].map(([x0, y, w], i) => { const x = ((x0 + t) % 1) * (W + 1300) - 650; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-17} width={w} height={34} rx={17} fill={CR} stroke={IN} strokeWidth={4} /><rect x={-w / 2 + 90} y={13} width={w * 0.66} height={28} rx={14} fill={CR} stroke={IN} strokeWidth={4} /></g>; })}
        {/* gunung + teres jauh */}
        <path d="M900 640L1180 420C1210 400 1240 400 1262 420L1620 640Z" fill={PR} stroke={IN} strokeWidth={6} /><path d="M1124 464L1180 420C1210 400 1240 400 1262 420L1328 462L1296 454L1268 480L1236 446L1204 486L1172 452Z" fill={CR} stroke={IN} strokeWidth={4} />
        <path d="M0 660C300 620 700 640 1100 640S1700 620 1920 646V760H0Z" fill="#8fa66b" stroke={IN} strokeWidth={6} />{Array.from({length: 5}, (_, i) => <path key={i} d={`M0 ${682 + i * 14}C400 ${660 + i * 12} 900 ${676 + i * 14} 1920 ${664 + i * 15}`} stroke={IN} strokeWidth={3} fill="none" opacity={0.45} />)}
        <Row t={t} n={2} L={320} h={74} y={776} c={LT} c2={PR} />
        {/* badan pembajak: enjin, tali sawat, pemegang (tiada orang) */}
        <g transform={`translate(0 ${jy})`} strokeLinejoin="round" strokeLinecap="round">
          <path d="M760 420L1180 250C1230 232 1270 250 1330 226" stroke={IN} strokeWidth={34} fill="none" /><path d="M760 420L1180 250C1230 232 1270 250 1330 226" stroke={RD} strokeWidth={20} fill="none" /><path d="M1250 238L1336 222" stroke={IN} strokeWidth={42} /><path d="M1256 236L1330 222" stroke={MD} strokeWidth={26} />
          <path d="M800 470L1120 560L1190 700" stroke={IN} strokeWidth={30} fill="none" /><path d="M800 470L1120 560L1190 700" stroke={MD} strokeWidth={16} fill="none" />
          <path d="M420 300H820L850 470H400Z" fill={RD} stroke={IN} strokeWidth={8} /><path d="M430 316H812" stroke="#f0a58a" strokeWidth={8} /><path d="M450 214H640L660 300H430Z" fill={PR} stroke={IN} strokeWidth={8} /><path d="M466 232H620" stroke={LT} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${470 + i * 30} 340V430`} stroke={IN} strokeWidth={9} />)}
          <path d="M690 300V210C690 190 720 190 720 170" stroke={IN} strokeWidth={24} fill="none" /><path d="M690 300V210" stroke={LT} strokeWidth={7} />
          <path d="M750 340L720 540M838 384L790 580" stroke={IN} strokeWidth={9} strokeDasharray="22 8" strokeDashoffset={-t * 30 * 30} /><g transform="translate(794 366)"><circle r={50} fill={CR} stroke={IN} strokeWidth={8} /><g transform={`rotate(${rot * 4})`}>{[0, 60, 120].map((a) => <path key={a} d="M-40 0H40" stroke={IN} strokeWidth={7} transform={`rotate(${a})`} />)}</g><circle r={13} fill={RD} stroke={IN} strokeWidth={5} /></g>
        </g>
        {[0, 1, 2, 3, 4].map((i) => { const q = (t * 3 + i / 5) % 1; return <circle key={i} cx={720 + q * 130 + Math.sin(q * 6 + i) * 12} cy={150 - q * 130} r={(12 + q * 36) * Math.min(1, (1 - q) * 5)} fill={CR} stroke={IN} strokeWidth={5} />; })}
        {/* roda sangkar */}
        <g transform={`translate(${C.x} ${C.y + jy})`}><g transform={`rotate(${rot})`}>
          <circle r={R} fill="none" stroke={IN} strokeWidth={30} /><circle r={R} fill="none" stroke={LT} strokeWidth={14} /><circle r={R * 0.62} fill="none" stroke={IN} strokeWidth={22} /><circle r={R * 0.62} fill="none" stroke={LT} strokeWidth={9} />
          {Array.from({length: NB}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / NB})`}><path d={`M0 ${-R * 0.2}V${-R}`} stroke={IN} strokeWidth={17} /><path d={`M0 ${-R * 0.2}V${-R}`} stroke={LT} strokeWidth={6} /><path d={`M-15 ${-R + 34}L-30 ${-R - 56}L14 ${-R - 64}L22 ${-R + 34}Z`} fill={PR} stroke={IN} strokeWidth={7} strokeLinejoin="round" /><path d={`M-12 ${-R - 44}L6 ${-R - 48}`} stroke={CR} strokeWidth={6} strokeLinecap="round" /></g>)}
          <circle r={R * 0.21} fill={RD} stroke={IN} strokeWidth={9} />{Array.from({length: 6}, (_, i) => <circle key={i} cy={-44} r={8} fill={CR} stroke={IN} strokeWidth={4} transform={`rotate(${i * 60})`} />)}<circle r={18} fill={CR} stroke={IN} strokeWidth={7} />
        </g></g>
        {/* percikan lumpur: titisan bergaya */}
        {SPL.map((s, i) => { const q = (t * s.k + s.p) % 1, x0 = C.x + 190, y0 = 800, x = x0 + Math.cos(s.a) * s.v * q, y = y0 + Math.sin(s.a) * s.v * q + 620 * q * q, vx = Math.cos(s.a) * s.v, vy = Math.sin(s.a) * s.v + 1240 * q; return y < 880 && <path key={i} transform={`translate(${x} ${y}) rotate(${(Math.atan2(vy, vx) * 180) / Math.PI + 270}) scale(${Math.min(1, q * 8, (1 - q) * 5)})`} d={drop(s.r)} fill={i % 3 === 0 ? CR : i % 3 === 1 ? MD : LT} stroke={IN} strokeWidth={4.5} />; })}
        <Row t={t} n={3} L={480} h={150} y={900} c={PR} c2={LT} hh={wave(t, 1) * 6} />
        <Row t={t} n={4} L={640} h={150} y={1040} c={IN} c2={PR} hh={wave(t, 1, 0.4) * 6} />
        {WG.map((g, i) => <path key={i} d={`M0 ${g.y}C480 ${g.y + 10 * Math.sin(g.p)} 1200 ${g.y - 12 * Math.cos(g.p)} 1920 ${g.y + 6}`} stroke="#5a4326" strokeWidth={3} fill="none" opacity={g.o} />)}
        <rect x={16} y={16} width={W - 32} height={H - 32} fill="none" stroke={CR} strokeWidth={32} /><rect x={33} y={33} width={W - 66} height={H - 66} fill="none" stroke={IN} strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
