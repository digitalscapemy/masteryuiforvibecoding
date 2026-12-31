import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Pelan biru: rangkaian paip data dengan tangki, injap dan satu sambungan bocor yang ditanda merah. */
const L = '#d9ecff', F = '#8fc2f2', RED = '#ff6b5e';
const PIPES: number[][][] = [[[420, 700], [700, 700], [700, 480], [980, 480]], [[980, 480], [980, 760], [1290, 760]], [[1100, 480], [1420, 480], [1420, 300], [1660, 300]], [[1420, 480], [1420, 760], [1660, 760]], [[700, 700], [700, 900], [1290, 900], [1290, 830]]];
const D = (p: number[][]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0]} ${q[1]}`).join('');
const Tank: React.FC<{x: number; y: number; w: number; h: number; lv: number; t: number}> = ({x, y, w, h, lv, t}) => { const ly = y + h - lv * h; return (
  <g fill="none" stroke={L} strokeWidth={5}><path d={`M${x} ${y}V${y + h}A${w / 2} 26 0 0 0 ${x + w} ${y + h}V${y}`} fill="#0f4a94" /><path d={`M${x} ${ly}V${y + h}A${w / 2} 26 0 0 0 ${x + w} ${y + h}V${ly}Z`} fill="url(#hh)" stroke="none" /><ellipse cx={x + w / 2} cy={ly} rx={w / 2} ry={26} strokeWidth={3} strokeDasharray="12 8" strokeDashoffset={-t * 80} stroke={F} /><ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={26} fill="#12539f" /><path d={`M${x} ${y + h * 0.36}A${w / 2} 26 0 0 0 ${x + w} ${y + h * 0.36}M${x} ${y + h * 0.68}A${w / 2} 26 0 0 0 ${x + w} ${y + h * 0.68}`} strokeWidth={3} /></g>); };
const Dim: React.FC<{x1: number; y1: number; x2: number; y2: number}> = ({x1, y1, x2, y2}) => { const v = x1 === x2, e = v ? [12, 0] : [0, 12]; return <g stroke={F} strokeWidth={2.5} fill={F}><path d={`M${x1} ${y1}L${x2} ${y2}M${x1 - e[0]} ${y1 - e[1]}L${x1 + e[0]} ${y1 + e[1]}M${x2 - e[0]} ${y2 - e[1]}L${x2 + e[0]} ${y2 + e[1]}`} fill="none" />{v ? <path d={`M${x1} ${y1}l-6 16h12zM${x2} ${y2}l-6 -16h12z`} stroke="none" /> : <path d={`M${x1} ${y1}l16 -6v12zM${x2} ${y2}l-16 -6v12z`} stroke="none" />}</g>; };
const Valve: React.FC<{x: number; y: number; a: number; c?: string; v?: boolean}> = ({x, y, a, c = L, v}) => <g transform={`translate(${x} ${y}) rotate(${v ? 90 : 0})`} stroke={c} strokeWidth={5} fill="#0f4a94" strokeLinejoin="round"><path d="M-34 -26L34 26V-26L-34 26Z" /><path d="M0 0V-46" /><g transform={`translate(0 -58) rotate(${a})`}><circle r={24} fill="#0f4a94" /><path d="M-24 0H24M0 -24V24" strokeWidth={4} /></g></g>;

export const Y231PipelineBlueprint: React.FC = () => {
  const t = useT(), lx = 1290, ly = 760, al = 0.5 + 0.5 * wave(t, 3);
  return (
    <AbsoluteFill style={{background: '#114b96'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.55" cy="0.5" r="0.85"><stop offset="0" stopColor="#1a62b8" /><stop offset="1" stopColor="#0b3672" /></radialGradient>
          <pattern id="g1" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" stroke="#7fb4ea" strokeWidth="1" fill="none" opacity="0.26" /></pattern><pattern id="g2" width="150" height="150" patternUnits="userSpaceOnUse"><path d="M150 0H0V150" stroke="#9cc8f4" strokeWidth="2.2" fill="none" opacity="0.32" /></pattern>
          <pattern id="hh" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V14" stroke="#8fc2f2" strokeWidth="4" opacity="0.8" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <path d="M40 40H1880V1040H40Z" stroke={L} strokeWidth={5} fill="none" /><path d="M56 56H1864V1024H56Z" stroke={F} strokeWidth={2} fill="none" />
        {/* garis tengah */}
        <path d="M330 480H1800M980 380V980M1420 190V980" stroke={F} strokeWidth={2} strokeDasharray="40 10 8 10" opacity={0.7} />
        {/* paip dua garis */}
        {PIPES.map((p, i) => <path key={i} d={D(p)} stroke={L} strokeWidth={42} fill="none" strokeLinejoin="round" />)}{PIPES.map((p, i) => <path key={i} d={D(p)} stroke="#124f9d" strokeWidth={31} fill="none" strokeLinejoin="round" />)}
        {PIPES.map((p, i) => <path key={i} d={D(p)} stroke={i === 4 ? F : '#fff'} strokeWidth={11} strokeDasharray="22 38" strokeDashoffset={-t * 60 * (i === 4 ? 6 : 9)} fill="none" strokeLinejoin="round" opacity={0.95} />)}
        {[[560, 700, 0], [700, 580, 1], [860, 480, 0], [980, 620, 1], [1240, 480, 0], [1420, 390, 1], [1560, 300, 0], [1420, 620, 1], [1000, 900, 0]].map(([x, y, v], i) => <rect key={i} x={x - (v ? 27 : 8)} y={y - (v ? 8 : 27)} width={v ? 54 : 16} height={v ? 16 : 54} fill="#124f9d" stroke={L} strokeWidth={4} />)}
        <Tank x={200} y={480} w={220} h={320} lv={0.7 + 0.06 * wave(t, 1)} t={t} /><Tank x={1660} y={190} w={150} h={200} lv={0.52 + 0.06 * wave(t, 1, 0.3)} t={t} /><Tank x={1660} y={650} w={150} h={200} lv={0.4 - 0.06 * wave(t, 1)} t={t} />
        {/* pam bulat */}
        <g transform="translate(1040 480)"><circle r={74} fill="#124f9d" stroke={L} strokeWidth={6} /><circle r={58} fill="none" stroke={F} strokeWidth={2.5} strokeDasharray="8 6" /><g transform={`rotate(${360 * 3 * t})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -12Q22 -30 10 -54Q-8 -34 0 -12Z" fill="url(#hh)" stroke={L} strokeWidth={3.5} />)}</g><circle r={11} fill={L} /></g>
        <Valve x={560} y={700} a={0} /><Valve x={1330} y={480} a={0} /><Valve x={1100} y={900} a={360 * t} /><Valve x={1545} y={760} a={30 * wave(t, 1)} />
        {/* sambungan bocor */}
        <g stroke={RED} fill="none" strokeWidth={6} strokeLinecap="round">
          <path d={`M${lx - 30} ${ly - 24}L${lx + 6} ${ly - 8}L${lx - 12} ${ly + 8}L${lx + 24} ${ly + 28}`} strokeWidth={8} />
          {[0, 1, 2].map((i) => { const u = (t * 2 + i / 3) % 1; return <circle key={i} cx={lx} cy={ly} r={50 + u * 110} strokeWidth={5 * (1 - u) + 1} opacity={1 - u} />; })}
          <circle cx={lx} cy={ly} r={66} strokeDasharray="20 12" strokeDashoffset={t * 64 * 4} />
        </g>
        {Array.from({length: 26}, (_, i) => { const u = (t * 3 + i * 0.193) % 1, d = ((i * 37) % 26) / 13 - 1, s = 13 * Math.sin(Math.PI * Math.min(1, u * 1.1)); return <rect key={i} x={lx + 16 + d * 96 * u + 30 * u - s / 2} y={ly + 26 - 60 * u * (i % 3) * 0.5 + 200 * u * u - s / 2} width={s} height={s} fill="none" stroke={i % 3 ? RED : '#ffd0c9'} strokeWidth={3.5} />; })}
        <g transform={`translate(1480 960) scale(${1 + 0.06 * al})`} stroke={RED} strokeWidth={6} fill="#124f9d" strokeLinejoin="round"><path d="M0 -44L48 38H-48Z" /><path d="M0 -16V10" strokeLinecap="round" /><circle cy={25} r={3.5} fill={RED} strokeWidth={2} /></g><path d="M1346 806L1400 930H1430" stroke={RED} strokeWidth={3.5} fill="none" />
        <Dim x1={200} y1={870} x2={420} y2={870} /><Dim x1={150} y1={480} x2={150} y2={800} /><Dim x1={1660} y1={130} x2={1810} y2={130} /><Dim x1={700} y1={960} x2={1290} y2={960} />
        {/* peta tajuk kosong */}
        <g stroke={L} strokeWidth={3} fill="none"><path d="M70 930H340V1010H70ZM70 970H340M205 930V1010" /></g><path d="M84 950H180M84 990H150M220 950H300M220 990H270" stroke={F} strokeWidth={7} />
        <g transform="translate(1790 545)" stroke={L} strokeWidth={4} fill="none"><circle r={38} /><path d="M0 -56V56M-56 0H56" strokeWidth={2.5} /><path d={`M0 0L${24 * Math.cos(6.2832 * t)} ${24 * Math.sin(6.2832 * t)}`} strokeWidth={5} /></g>
      </svg>
    </AbsoluteFill>
  );
};
