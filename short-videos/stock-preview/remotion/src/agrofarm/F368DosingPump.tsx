import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Mid-century: tiga pam peristaltik, penggelek memicit tiub dan menolak nutrien berwarna dari botol ke tangki campuran. */
const C = {bg: '#f3e6c8', ink: '#263b45', teal: '#2b7a78', must: '#e6a92f', cor: '#dc5a41', cream: '#fff8e6', ol: '#7f8f3e'};
const PUMP = [{x: 900, c: C.cor, dir: 1, k: 2}, {x: 1240, c: C.must, dir: 1, k: 3}, {x: 1580, c: C.teal, dir: 1, k: 1}];
const PY = 560, RT = 112;

export const F368DosingPump: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><clipPath id="tank"><path d="M770 850H1710V1004C1710 1024 1696 1036 1680 1036H800C784 1036 770 1024 770 1004Z" /></clipPath>
        <linearGradient id="hl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.35" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#263b45" stopOpacity="0.16" /></linearGradient></defs>
      <rect width={W} height={H} fill={C.bg} />
      {/* corak dinding atom */}
      <g opacity={0.5}>{Array.from({length: 40}, (_, i) => { const x = (i % 8) * 260 + (Math.floor(i / 8) % 2) * 130 - 10, y = Math.floor(i / 8) * 200 + 60, c = [C.must, C.teal, C.cor][i % 3]; return <g key={i} transform={`translate(${x} ${y}) rotate(${t * 90 * (i % 2 ? 1 : -1)})`}>{[0, 1, 2, 3].map((k) => <path key={k} d="M0 -30C5 -10 5 -8 0 0C-5 -8 -5 -10 0 -30Z" transform={`rotate(${k * 90})`} fill={c} opacity={0.5} />)}<circle r={3.5} fill={c} /></g>; })}</g>
      <path d="M0 0H560C520 260 640 420 560 640C500 820 600 940 560 1080H0Z" fill="#f8efd9" /><path d="M560 0C520 260 640 420 560 640C500 820 600 940 560 1080" fill="none" stroke={C.must} strokeWidth={10} />
      {/* tumbuhan gaya abad pertengahan, kiri bawah */}
      <g transform={`translate(230 1080)`}>{[[-58, 1], [-34, 1.25], [-10, 1.42], [16, 1.32], [40, 1.1], [62, 0.86]].map(([a, s], i) => <g key={a} transform={`rotate(${a + wave(t, 1, i * 0.13) * 3}) scale(${s})`}><path d="M0 0C-52 -90 -44 -220 0 -330C44 -220 52 -90 0 0Z" fill={[C.teal, C.ol, C.ink, C.teal, C.must, C.ol][i]} /><path d="M0 -10V-300" stroke={C.cream} strokeWidth={4} />{[-70, -120, -170, -220].map((y) => <path key={y} d={`M0 ${y}L-24 ${y - 32}M0 ${y}L24 ${y - 32}`} stroke={C.cream} strokeWidth={3} />)}</g>)}</g>
      {/* rak botol */}
      <rect x={730} y={318} width={1020} height={18} fill={C.ink} />
      {PUMP.map((p, i) => {
        const lv = 40 + wave(t, 1, i * 0.33) * 5;
        return (
          <g key={i}>
            <g transform={`translate(${p.x} 318)`}>
              <path d="M-74 0V-150C-74 -188 -30 -190 -26 -216V-252H26V-216C30 -190 74 -188 74 -150V0Z" fill={C.cream} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
              <path d={`M-68 -5V${-150 + lv}Q-34 ${-150 + lv + wave(t, 2, i * 0.2) * 9} 0 ${-150 + lv}T68 ${-150 + lv}V-5Z`} fill={p.c} />
              <rect x={-36} y={-276} width={72} height={30} rx={6} fill={C.ink} /><rect x={-46} y={-88} width={92} height={58} rx={29} fill={C.cream} />
              {i === 0 ? <circle cy={-59} r={17} fill={p.c} /> : i === 1 ? <path d="M0 -80L20 -44H-20Z" fill={p.c} /> : <rect x={-15} y={-74} width={30} height={30} fill={p.c} />}
              {[0, 1, 2].map((k) => { const u = (t * (1 + (k % 2)) + k * 0.37 + i * 0.2) % 1; return <circle key={k} cx={-40 + k * 38} cy={-14 - u * (90 - lv * 0.4)} r={6 * Math.sin(Math.PI * u)} fill={C.cream} opacity={0.7} />; })}
              <path d="M-54 -146V-16" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
            </g>
            {/* badan pam */}
            <rect x={p.x - 156} y={PY - 160} width={312} height={320} rx={36} fill={C.ink} /><rect x={p.x - 144} y={PY - 148} width={288} height={296} rx={28} fill={i % 2 ? '#a8c0b4' : '#c6d3bd'} />
            <circle cx={p.x} cy={PY} r={134} fill={C.ink} /><circle cx={p.x} cy={PY} r={126} fill={C.cream} />
            {[[-124, -128], [124, -128], [-124, 128], [124, 128]].map(([a, b]) => <g key={`${a}${b}`} transform={`translate(${p.x + a} ${PY + b})`}><circle r={11} fill={C.ink} /><path d="M-6 -6L6 6" stroke={C.cream} strokeWidth={3} /></g>)}
            {/* tiub: masuk kiri atas, keliling bawah, keluar kanan? -> U */}
            <path d={`M${p.x} 320V360C${p.x} 384 ${p.x - RT} 380 ${p.x - RT} 420V${PY}A${RT} ${RT} 0 0 0 ${p.x} ${PY + RT}C${p.x + 66} ${PY + RT} ${p.x + 66} ${PY + RT + 40} ${p.x + 66} ${PY + RT + 90}V846`} fill="none" stroke={C.ink} strokeWidth={36} />
            <path d={`M${p.x} 320V360C${p.x} 384 ${p.x - RT} 380 ${p.x - RT} 420V${PY}A${RT} ${RT} 0 0 0 ${p.x} ${PY + RT}C${p.x + 66} ${PY + RT} ${p.x + 66} ${PY + RT + 40} ${p.x + 66} ${PY + RT + 90}V846`} fill="none" stroke={C.cream} strokeWidth={24} />
            <path d={`M${p.x} 320V360C${p.x} 384 ${p.x - RT} 380 ${p.x - RT} 420V${PY}A${RT} ${RT} 0 0 0 ${p.x} ${PY + RT}C${p.x + 66} ${PY + RT} ${p.x + 66} ${PY + RT + 40} ${p.x + 66} ${PY + RT + 90}V846`} fill="none" stroke={p.c} strokeWidth={17} strokeDasharray="100 17.3" strokeDashoffset={-t * 117.3 * 3 * p.k} strokeLinecap="butt" />
            {/* rotor: pusing lawan jam supaya penggelek menolak dari kiri, bawah, ke kanan */}
            <g transform={`translate(${p.x} ${PY}) rotate(${-t * 360 * p.k})`}>
              {[0, 120, 240].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-17 0L-13 -84H13L17 0Z" fill={C.ink} /><circle cy={-86} r={30} fill={C.ink} /><circle cy={-86} r={22} fill={C.must} /><g transform={`translate(0 -86) rotate(${t * 360 * p.k * 4})`}><path d="M-14 0H14M0 -14V14" stroke={C.ink} strokeWidth={5} /></g></g>)}
              <circle r={36} fill={p.c} stroke={C.ink} strokeWidth={8} /><path d="M-12 -7L0 -15L12 -7V7L0 15L-12 7Z" fill={C.cream} />
            </g>
            {/* titisan ke tangki */}
            <path d={`M${p.x + 46} 838H${p.x + 86}V858H${p.x + 46}Z`} fill={C.ink} />
          </g>
        );
      })}
      {/* tangki campuran */}
      <path d="M752 850H1728" stroke={C.ink} strokeWidth={0} /><g clipPath="url(#tank)"><rect x={760} y={840} width={960} height={210} fill={C.cream} />
        {[[C.teal, 922, 2, 0], [C.ol, 950, 3, 0.3], [C.ink, 994, 2, 0.6]].map(([c, y, k, p], i) => <path key={i} d={`M760 ${y}${Array.from({length: 49}, (_, q) => `L${760 + q * 20} ${(y as number) + Math.sin(TAU * (q / 48) * (k as number) - TAU * t * (i + 1) + (p as number) * 6) * 11}`).join('')}V1050H760Z`} fill={c as string} opacity={[1, 0.85, 0.35][i]} />)}
        {PUMP.map((p, i) => [0, 1, 2].map((k) => { const u = (t * 3 * p.k / (p.k === 1 ? 1 : p.k) + k / 3 + i * 0.11) % 1; return <g key={`${i}${k}`}><path d="M0 -18C10 -3 13 4 13 11A13 13 0 0 1 -13 11C-13 4 -10 -3 0 -18Z" transform={`translate(${p.x + 66} ${862 + Math.min(1, u * 2) ** 2 * 62}) scale(${u < 0.5 ? Math.min(1, u * 8) : 0})`} fill={p.c} /><ellipse cx={p.x + 66} cy={926} rx={u > 0.45 ? (u - 0.45) * 160 : 0} ry={u > 0.45 ? (u - 0.45) * 26 : 0} fill="none" stroke={C.cream} strokeWidth={5} opacity={u > 0.45 ? (1 - u) * 1.8 : 0} /></g>; }))}
      </g>
      <path d="M770 850H1710V1004C1710 1024 1696 1036 1680 1036H800C784 1036 770 1024 770 1004Z" fill="url(#hl)" stroke={C.ink} strokeWidth={10} /><rect x={744} y={842} width={992} height={18} rx={9} fill={C.ink} />
      {/* bacaan atas panel */}
    </svg>
  );
};
