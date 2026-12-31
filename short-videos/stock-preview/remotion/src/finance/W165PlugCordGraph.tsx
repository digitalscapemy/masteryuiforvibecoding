import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Satu garisan: kord palam elektrik menjadi graf menaik lalu melukis rumah; denyut kuning berlari di sepanjangnya. */
const IN = '#17305f', RD = '#ef4438';
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const CORD = 'M430 850C520 850 560 900 640 880S730 760 780 770L860 806L960 640L1050 700L1160 500L1240 556L1360 330C1384 286 1420 300 1420 350V720H1500V560C1500 536 1580 536 1580 560V720H1760V400L1800 430L1590 226L1384 420';

export const W165PlugCordGraph: React.FC = () => {
  const t = (useT() + 0.5) % 1, dr = ss(0.02, 0.5, t), er = ss(0.84, 1, t), full = t > 0.5 && t < 0.86 ? 1 : 0, glow = ss(0.48, 0.54, t) * (1 - ss(0.82, 0.88, t));
  const S: React.FC<{d: string; c?: string; w?: number; f?: string; o?: number}> = ({d, c = IN, w = 13, f = 'none', o = 1}) => <path d={d} stroke={c} strokeWidth={w} fill={f} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
  const jig = t < 0.06 || t > 0.94 ? 0 : wave(t, 12) * 1.4 * glow, dash = {pathLength: 1000, strokeDasharray: `${Math.max(0.01, (dr - er) * 1000)} 3000`, strokeDashoffset: -er * 1000};
  return (
    <AbsoluteFill style={{background: '#ffffff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#fbfcff" /><circle cx={1590} cy={520} r={350} fill="#ffe9e4" /><circle cx={1590} cy={520} r={350 * glow} fill="#fff1a8" opacity={0.85} />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M760 ${890 - i * 78}H1340`} stroke="#dfe6f4" strokeWidth={4} strokeDasharray="4 18" strokeLinecap="round" />)}
        {[860, 960, 1050, 1160, 1240, 1340].map((x, i) => { const h = [84, 250, 190, 390, 334, 540][i], g = ss(0.17 + i * 0.045, 0.23 + i * 0.045, t) * (1 - ss(0.86 + i * 0.01, 0.94 + i * 0.01, t)); return <rect key={x} x={x - 26} y={890 - h * g} width={52} height={Math.max(0, h * g)} rx={9} fill={i === 5 ? '#ffb8ae' : '#dbe5f8'} />; })}
        <S d="M740 892H1350" w={9} />
        {/* soket + palam */}
        <g transform={`translate(${jig} 0)`}>
          <S d="M96 700H236Q262 700 262 726V974Q262 1000 236 1000H96Q70 1000 70 974V726Q70 700 96 700Z" f="#fff" /><circle cx={166} cy={850} r={66} fill="#eef3fc" stroke={IN} strokeWidth={11} />{[-1, 1].map((d) => <circle key={d} cx={100 + 66} cy={720 + 130 + d * 116} r={7} fill={IN} />)}
          <g transform={`translate(${(1 - ss(0, 0.05, t) + ss(0.94, 1, t)) * 0} 0)`}><S d="M196 826H254M196 874H254" w={15} c={RD} /><S d="M256 790H330C392 790 412 812 412 850S392 910 330 910H256Z" f="#fff" /><S d="M290 822V878M322 822V878" w={9} /><S d="M412 830H440V870H412" f="#fff" w={11} /></g>
          {glow > 0.05 && [0, 1, 2].map((i) => <path key={i} d="M0 -100V-132" stroke={RD} strokeWidth={11} strokeLinecap="round" transform={`translate(166 850) rotate(${-150 + i * 30}) scale(1 ${0.8 + 0.3 * wave(t, 9, i / 3)})`} opacity={glow} />)}
        </g>
        {/* kord */}
        <path d={CORD} stroke={IN} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" {...dash} opacity={dr - er > 0.002 ? 1 : 0} />
        <clipPath id="ln"><rect x={740} y={0} width={640} height={900} /></clipPath><g clipPath="url(#ln)"><path d={CORD} stroke={RD} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" {...dash} opacity={dr - er > 0.002 ? 1 : 0} /></g>
        {full === 1 && [0, 1, 2].map((i) => <path key={i} d={CORD} stroke="#ffd22e" strokeWidth={21} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray="24 976" strokeDashoffset={-(((t - 0.5) * 8 + i / 3) % 1) * 1000} opacity={glow} />)}
        {/* tingkap + serombong menyala */}
        <g opacity={Math.max(ss(0.44, 0.52, t) * (1 - ss(0.84, 0.92, t)), 0)}><S d="M1630 480H1720V570H1630ZM1675 480V570M1630 525H1720" f="#ffe15a" w={9} /><S d="M1540 380a26 26 0 1 0 .1 0" f="#ffe15a" w={9} /></g>
        {glow > 0.05 && Array.from({length: 7}, (_, i) => { const a = -Math.PI * (0.06 + i * 0.147), k = 1 + 0.12 * wave(t, 5, i / 7); return <path key={i} d={`M${1590 + Math.cos(a) * 352 * k * 0.9} ${470 + Math.sin(a) * 330 * k}l${Math.cos(a) * 46} ${Math.sin(a) * 46}`} stroke={RD} strokeWidth={12} strokeLinecap="round" opacity={glow} />; })}
      </svg>
    </AbsoluteFill>
  );
};
