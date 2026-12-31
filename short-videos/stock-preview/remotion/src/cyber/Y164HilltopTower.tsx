import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Papercut: menara sel atas bukit, riak isyarat kertas mengembang melalui awan. */
const X = 1290, TY = 250;
const Hill: React.FC<{d: string; c: string; dy?: number}> = ({d, c, dy = -14}) => <g><path d={d} fill="#5a2430" opacity={0.2} transform={`translate(-6 ${dy})`} /><path d={d} fill={c} /></g>;
const Cloud: React.FC<{x: number; y: number; s: number; c?: string}> = ({x, y, s, c = '#fff8ec'}) => { const d = 'M-170 50C-226 50 -226 -16 -160 -18C-150 -84 -60 -96 -36 -50C-2 -100 84 -86 92 -28C140 -50 196 -10 172 50Z'; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d={d} fill="#5a2430" opacity={0.2} transform="translate(9 15)" /><path d={d} fill={c} /></g>; };

export const Y164HilltopTower: React.FC = () => {
  const t = useT();
  const arcs = Array.from({length: 7}, (_, i) => (i / 7 + t) % 1).sort((a, b) => b - a);
  const cl = (n: number, sp: number, y: number, s: number, off: number, c?: string) => Array.from({length: n}, (_, i) => { const L = n * sp, x = (((i * sp + t * L + off) % L) + L) % L - 300; return <Cloud key={i} x={x} y={y + (i % 2) * 40} s={s} c={c} />; });
  return (
    <AbsoluteFill style={{background: '#ff8f74'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ff9c7e" />
        {arcs.map((u, i) => { const R = 90 + u * 1500, k = Math.round((1 - u) * 6), c = ['#ffb091', '#ffc2a3', '#ffd2b5', '#ffdfc6', '#ffe9d6', '#fff2e4', '#fffaf2'][k]; return <g key={i} opacity={Math.min(1, (1 - u) * 5)}><circle cx={X + 7} cy={TY + 11} r={R} fill="#5a2430" opacity={0.12} /><circle cx={X} cy={TY} r={R} fill={c} /></g>; })}
        {cl(3, 900, 210, 0.75, 0, '#ffeedd')}
        <Hill d="M0 720C220 600 420 640 620 700C820 750 980 640 1180 620C1420 600 1640 720 1920 640V1080H0Z" c="#8fc0a0" />
        {[[210, 640], [280, 652], [1680, 655], [1760, 640], [1610, 676]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y - 120}L${x + 44} ${y + 20}H${x - 44}Z`} fill="#5a2430" opacity={0.2} transform="translate(7 9)" /><path d={`M${x} ${y - 120}L${x + 44} ${y + 20}H${x - 44}Z`} fill={i % 2 ? '#5d9f86' : '#6fb093'} /></g>)}
        {cl(3, 980, 500, 1.05, 500)}
        <Hill d="M0 880C260 800 520 860 760 850C960 840 1080 720 1290 700C1500 720 1600 830 1920 850V1080H0Z" c="#4f9a84" />
        {/* menara */}
        {[[8, 12, '#5a2430', 0.22], [0, 0, '#fffaf0', 1]].map(([dx, dy, c, o], k) => <g key={k} transform={`translate(${dx} ${dy})`} opacity={+o} stroke={String(c)} fill="none" strokeLinejoin="round"><path d={`M${X - 96} 720L${X - 14} ${TY + 40}H${X + 14}L${X + 96} 720`} strokeWidth={17} />{Array.from({length: 7}, (_, i) => { const y0 = 720 - i * 62, y1 = y0 - 62, w = (y: number) => 14 + ((y - TY - 40) / 430) * 82; return <path key={i} d={`M${X - w(y0)} ${y0}L${X + w(y1)} ${y1}M${X + w(y0)} ${y0}L${X - w(y1)} ${y1}M${X - w(y1)} ${y1}H${X + w(y1)}`} strokeWidth={8} />; })}<path d={`M${X} ${TY + 40}V${TY - 46}`} strokeWidth={13} /><path d={`M${X - 66} ${TY + 66}H${X + 66}`} strokeWidth={13} /></g>)}
        {[-66, -30, 30, 66].map((d, i) => <g key={d}><rect x={X + d - 11 + 5} y={TY + 18 + 8} width={22} height={92} rx={5} fill="#5a2430" opacity={0.25} /><rect x={X + d - 11} y={TY + 18} width={22} height={92} rx={5} fill={i % 3 ? '#ffb74a' : '#e4573d'} /></g>)}
        <g transform={`translate(${X + 40} 520)`}><circle cx={6} cy={9} r={44} fill="#5a2430" opacity={0.25} /><circle r={44} fill="#ffb74a" /><circle r={27} fill="#ffd58a" /><circle r={9} fill="#e4573d" /></g>
        <circle cx={X} cy={TY - 52} r={19 + 7 * Math.max(0, wave(t, 7))} fill="#e4573d" />
        {cl(4, 760, 690, 0.8, 200, '#fff3e2')}
        <Hill d="M0 980C300 880 640 960 900 980C1200 1000 1560 900 1920 960V1080H0Z" c="#2c7268" />
        {[[180, 950, 1], [420, 930, 0.8], [980, 990, 0.9], [1500, 950, 1.05]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 0V-70L0 -120L70 -70V0Z" fill="#12393a" opacity={0.35} transform="translate(9 11)" /><path d="M-70 0V-70L0 -120L70 -70V0Z" fill="#fff3e2" /><path d="M-88 -62L0 -130L88 -62L76 -48L0 -106L-76 -48Z" fill="#e4573d" /><rect x={-44} y={-54} width={30} height={34} fill="#ffb74a" opacity={0.65 + 0.35 * wave(t, 2, i * 0.27)} /><rect x={12} y={-54} width={32} height={54} fill="#8fc0a0" />{[0, 1].map((k) => { const q = (t * 2 + k / 2 + i * 0.21) % 1; return <path key={k} d={`M${-20 - q * 22} ${-142 - q * 26}Q0 ${-166 - q * 40} ${20 + q * 22} ${-142 - q * 26}`} stroke="#ffb74a" strokeWidth={10} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * q)} />; })}</g>)}
        <Hill d="M0 1046C400 1000 900 1060 1300 1050C1560 1040 1760 1020 1920 1040V1080H0Z" c="#1d5552" />
      </svg>
    </AbsoluteFill>
  );
};
