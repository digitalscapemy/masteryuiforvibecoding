import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Motosikal dengan sidecar merentas bukit pasir waktu senja, siluet. */
export const N0688DesertSidecar: React.FC = () => {
  const t = useT();
  const b = wave(t, 8) * 4 + wave(t, 5) * 5;
  const Wh = ({x, r}: any) => <g transform={`translate(${x} 0)`}><circle r={r} fill="none" stroke="#1f0f2c" strokeWidth={20} /><g transform={`rotate(${t * 360 * 8})`}>{[0, 30, 60, 90, 120, 150].map((q) => <path key={q} d={`M${-r} 0H${r}`} stroke="#1f0f2c" strokeWidth={4} transform={`rotate(${q})`} />)}</g><circle r={15} fill="#1f0f2c" /></g>;
  return (
    <AbsoluteFill style={{background: '#ff8a4a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a1f6b" /><stop offset="0.45" stopColor="#e0506a" /><stop offset="0.75" stopColor="#ffb25a" /></linearGradient><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9486a" /><stop offset="1" stopColor="#6b2350" /></linearGradient><linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff0b8" stopOpacity="0.9" /><stop offset="1" stopColor="#fff0b8" stopOpacity="0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><circle cx={1300} cy={610} r={230} fill="#ffe9a8" />{[0, 1, 2].map((i) => <path key={i} d={`M${1050 + wave(t, 1, i * 0.3) * 20} ${560 + i * 60}h${500 - i * 60}`} stroke="#ffb25a" strokeWidth={10 + i * 4} opacity={0.7} />)}
{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 83) % 280} r={1.6 + (i % 3)} fill="#fff" opacity={0.5 + 0.4 * wave(t, 2, i * 0.19)} />)}
{[[1, '#e0607a', 640, 90], [2, '#b83f68', 730, 110]].map(([sp, c, y, a]: any, k) => [0, 1].map((q) => <path key={k + '-' + q} transform={`translate(${q * 1920 - md(t * sp) * 1920} 0)`} d={`M0 1080V${y}C240 ${y - a} 420 ${y - a} 640 ${y + 20}C860 ${y + a} 1020 ${y - a * 1.4} 1280 ${y - a * 0.7}C1500 ${y - 20} 1660 ${y + a * 0.7} 1920 ${y}V1080Z`} fill={c} />))}
{[0, 1].map((q) => <g key={q} transform={`translate(${q * 1920 - md(t * 3) * 1920} 0)`}>{[[300, 0.9], [1120, 1.2], [1620, 0.8]].map(([x, s]) => <g key={x} transform={`translate(${x} 800) scale(${s})`} stroke="#3a1440" strokeWidth={30} strokeLinecap="round" fill="none"><path d="M0 60V-150M0 -20H-50V-90M0 -50H46V-120" /></g>)}</g>)}
<path d="M0 860Q480 820 960 850T1920 846V1080H0Z" fill="#4a1a48" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${md(i * 170 - t * 4420 * 2, 4420) - 300} ${880 + (i * 31) % 180}q50 -14 ${90 + (i % 3) * 40} 0`} stroke="#6b2a5c" strokeWidth={7} fill="none" strokeLinecap="round" />)}
<ellipse cx={720} cy={872} rx={420} ry={16} fill="#1f0f2c" opacity={0.6} />
{Array.from({length: 18}, (_, i) => { const u = md(t * 6 + i / 18); return <circle key={i} cx={430 - u * 520} cy={846 - u * 110 * ((i % 4) / 3) - (i % 3) * 8} r={16 + u * 66} fill="#ffb98a" opacity={0.34 * (1 - u) * cl(u * 8)} />; })}
<g transform={`translate(700 ${776 + b})`}><Wh x={-230} r={76} /><Wh x={270} r={76} /><g fill="#1f0f2c"><path d="M-250 -70Q-180 -120 -110 -60L-90 -20H-240ZM190 -84Q280 -130 360 -40L340 -36Q280 -96 200 -66Z" /><path d="M-170 -96Q-190 -130 -140 -134L0 -128Q20 -100 -10 -94Z" /><path d="M0 -130Q60 -180 150 -160Q180 -140 160 -104L40 -90Z" /><path d="M-110 -40L60 -96L150 -110L190 -60L110 20H-60Z" /><path d="M-40 -50H90V30H-40Z" /></g><path d="M270 0L176 -190M176 -190L120 -224M166 -196Q200 -240 180 -268" stroke="#1f0f2c" strokeWidth={17} fill="none" strokeLinecap="round" /><circle cx={204} cy={-152} r={33} fill="#1f0f2c" /><path d="M232 -170L760 -260V-30L232 -134Z" fill="url(#hb)" opacity={0.5 + 0.1 * wave(t, 12)} /><path d="M-60 24L-280 30" stroke="#1f0f2c" strokeWidth={15} strokeLinecap="round" />
  <g transform={`translate(-30 ${14 + wave(t, 8, 0.3) * 3})`}><path d="M-230 -50C-230 -110 -130 -120 -60 -100L180 -60Q210 -20 160 20Q-60 50 -190 20Q-230 0 -230 -50Z" fill="#3a1840" stroke="#1f0f2c" strokeWidth={8} /><path d="M-60 -100Q-10 -160 40 -150L60 -82Z" fill="#8fd0e0" opacity={0.55} stroke="#1f0f2c" strokeWidth={7} /><path d="M-204 -60Q0 -50 176 -36" stroke="#ffb25a" strokeWidth={6} opacity={0.7} fill="none" /><rect x={-210} y={-168} width={110} height={70} rx={14} fill="#1f0f2c" /><path d="M-190 -168v70M-120 -168v70" stroke="#ffb25a" strokeWidth={6} opacity={0.6} /><g transform="translate(-60 26)"><Wh x={0} r={52} /></g></g><path d={`M-180 -128Q${-260 - wave(t, 10) * 10} ${-170 + wave(t, 10, 0.2) * 16} ${-340} ${-140 + wave(t, 10, 0.35) * 26}L${-330} ${-110 + wave(t, 10, 0.35) * 26}Q-250 ${-136 + wave(t, 10, 0.2) * 16} -176 -104Z`} fill="#e0506a" /></g>
      </svg>
    </AbsoluteFill>
  );
};
