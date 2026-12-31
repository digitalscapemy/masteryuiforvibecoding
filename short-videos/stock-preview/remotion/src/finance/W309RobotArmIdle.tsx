import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lengan robot kilang hilang kuasa: terkulai perlahan, lampu status padam, kemudian hidup dan menegak semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const r = mulberry32(309);
const Link: React.FC<{L: number; w0: number; w1: number; children?: React.ReactNode}> = ({L, w0, w1, children}) => <g><path d={`M${-w0} 0C${-w0} ${-L * 0.3} ${-w1} ${-L * 0.6} ${-w1} ${-L}H${w1}C${w1} ${-L * 0.6} ${w0} ${-L * 0.3} ${w0} 0Z`} fill="url(#o309)" /><path d={`M${-w0 * 0.35} ${-L * 0.18}L${-w1 * 0.35} ${-L * 0.82}H${w1 * 0.35}L${w0 * 0.35} ${-L * 0.18}Z`} fill="#8e3a0c" opacity={0.45} />{children}</g>;
const Joint: React.FC<{R: number}> = ({R}) => <g><circle r={R} fill="url(#j309)" /><circle r={R * 0.68} fill="#23262d" /><circle r={R * 0.6} fill="url(#k309)" />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={R * 0.42} transform={`rotate(${a})`} r={R * 0.07} fill="#14161b" />)}<circle r={R * 0.2} fill="#14161b" /></g>;
export const W309RobotArmIdle: React.FC = () => {
  const t = useT(), on = 1 - ss((t - 0.12) / 0.24) * (1 - ss((t - 0.66) / 0.22)), off = 1 - on, bob = on * wave(t, 3) * 2.4, sw = off * 2 * wave(t, 4);
  const a1 = -20 + off * -22 + bob, a2 = 62 + off * 58 - bob, a3 = 58 + off * 24 + sw + bob * 2, grip = 14 + on * 12 * (0.5 + 0.5 * wave(t, 4)) + off * 10;
  const lamp = on > 0.6 ? '#53f2a0' : on > 0.25 ? '#ffb03a' : '#ff3d30';
  return (
    <AbsoluteFill style={{background: '#3a424d'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="b309" cx=".68" cy=".35" r=".8"><stop offset="0" stopColor="#9aa7b4" /><stop offset=".45" stopColor="#5a6673" /><stop offset="1" stopColor="#1e242c" /></radialGradient><linearGradient id="o309" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffb25a" /><stop offset=".28" stopColor="#ff8a2a" /><stop offset=".7" stopColor="#e2610f" /><stop offset="1" stopColor="#8e330a" /></linearGradient><radialGradient id="j309" cx=".34" cy=".28" r=".85"><stop offset="0" stopColor="#ffc681" /><stop offset=".45" stopColor="#f27a1c" /><stop offset="1" stopColor="#8a340a" /></radialGradient><radialGradient id="k309" cx=".34" cy=".28" r=".9"><stop offset="0" stopColor="#8f99a8" /><stop offset="1" stopColor="#2c323b" /></radialGradient>
        <linearGradient id="f309" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#67727f" /><stop offset="1" stopColor="#22272f" /></linearGradient><linearGradient id="s309" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9d2dc" /><stop offset=".5" stopColor="#7b8794" /><stop offset="1" stopColor="#3a424c" /></linearGradient><radialGradient id="sd309"><stop offset="0" stopColor="#0b0e12" stopOpacity=".75" /><stop offset="1" stopColor="#0b0e12" stopOpacity="0" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#b309)" />
      {/* latar kilang kabur: tiang dan pagar jejaring */}
      {[80, 420, 760, 1100, 1440, 1780].map((x) => <g key={x}><rect x={x} y={0} width={46} height={820} fill="#2c343e" opacity={0.5} /><rect x={x} y={0} width={12} height={820} fill="#aab6c2" opacity={0.18} /></g>)}<rect y={96} width={W} height={44} fill="#2c343e" opacity={0.6} />
      <g stroke="#cdd6df" opacity={0.16}>{Array.from({length: 49}, (_, i) => <path key={i} d={`M${i * 40} 430V820`} strokeWidth={3} />)}{Array.from({length: 11}, (_, i) => <path key={i} d={`M0 ${430 + i * 39}H1920`} strokeWidth={3} />)}</g><path d="M0 426H1920" stroke="#f3c22f" strokeWidth={14} opacity={0.75} />
      <rect y={820} width={W} height={260} fill="url(#f309)" /><path d="M0 820H1920V828H0Z" fill="#a8b4c0" opacity={0.5} />
      <g clipPath="url(#h309)">{Array.from({length: 26}, (_, i) => <path key={i} d={`M${i * 80 - 60} 1010H${i * 80 - 20}L${i * 80 - 56} 1046H${i * 80 - 96}Z`} fill={i % 2 ? '#1c2027' : '#e9b628'} opacity={0.85} />)}</g>
      <ellipse cx={1330} cy={918} rx={470} ry={60} fill="url(#sd309)" />
      {/* tapak */}
      <path d="M1110 910L1150 830H1430L1470 910C1470 940 1110 940 1110 910Z" fill="#2a3038" /><path d="M1150 830H1430L1442 854H1138Z" fill="#7d8996" />{[1140, 1230, 1350, 1440].map((x) => <circle key={x} cx={x} cy={892} r={11} fill="#a9b5c1" />)}
      <path d="M1190 832C1190 760 1220 720 1290 712C1360 720 1390 760 1390 832Z" fill="url(#o309)" /><rect x={1212} y={788} width={156} height={16} fill="#8e3a0c" opacity={0.5} />
      <circle cx={1290} cy={812} r={70} fill={lamp} opacity={0.12 + 0.1 * wave(t, 5)} /><circle cx={1290} cy={812} r={12} fill={lamp} />
      <g transform={`translate(1290 706) rotate(${a1})`}>
        <path d="M-60 -20C-150 -140 -110 -330 -34 -400" stroke="#14171c" strokeWidth={20} fill="none" strokeLinecap="round" /><Link L={400} w0={66} w1={48} /><Joint R={88} />
        <g transform={`translate(0 -400) rotate(${a2})`}><path d="M-40 40C-110 -40 -90 -210 -24 -290" stroke="#14171c" strokeWidth={16} fill="none" strokeLinecap="round" /><Link L={330} w0={54} w1={32} ><rect x={-14} y={-210} width={28} height={70} rx={6} fill="#ffd9a8" opacity={0.7} /></Link><Joint R={70} />
          <g transform={`translate(0 -330) rotate(${a3})`}><rect x={-27} y={-90} width={54} height={96} rx={10} fill="url(#s309)" /><Joint R={46} /><rect x={-60} y={-122} width={120} height={38} rx={8} fill="#2c323b" /><rect x={-60} y={-122} width={120} height={9} rx={4} fill="#8f9ba8" />{[-1, 1].map((s) => <path key={s} transform={`translate(${s * grip} 0)`} d={`M${s * 6} -118H${s * 34}V-168L${s * 12} -214H${s * 2}V-176L${s * 10} -160Z`} fill="url(#s309)" />)}</g>
        </g>
      </g>
      {/* habuk */}
      {Array.from({length: 40}, (_, i) => { const q = (t + i / 40) % 1; const x = (i * 397) % W; return <circle key={i} cx={x + 40 * Math.sin(q * 6 + i)} cy={150 + ((i * 211) % 640) + q * 90} r={1.6 + (i % 4)} fill="#e7eef5" opacity={Math.sin(q * Math.PI) * 0.35} />; })}
      <rect width={W} height={H} fill="#070a10" opacity={off * 0.38} />{off > 0.05 && <circle cx={1290} cy={812} r={130 + 50 * wave(t, 6)} fill="#ff3d30" opacity={0.13 * off} />}<g opacity={0}>{r()}</g>
    </svg></AbsoluteFill>
  );
};
