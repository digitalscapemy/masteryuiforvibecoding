import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, v: number) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };
const md = (v: number, m = 1) => ((v % m) + m) % m;
const TG = [[['-60 -130', '0 -210', '0 -60'], '#f07a2a'], [['60 -130', '0 -210', '0 -60'], '#d95f16'], [['-60 -130', '-130 -90', '0 20'], '#ffb27a'], [['60 -130', '130 -90', '0 20'], '#f0894a'], [['-60 -130', '0 -60', '0 20'], '#e86c1e'], [['60 -130', '0 -60', '0 20'], '#c85210']];
/** Musang origami terbentuk daripada lipatan kertas sementara matahari kertas berpusing. */
export const N0649OrigamiFox: React.FC = () => {
  const t = useT();
  const f = (p: number) => { const q = md(t + 0.62); return ss(0.02 + p * 0.06, 0.12 + p * 0.06, q) * (1 - ss(0.8 + p * 0.02, 0.88 + p * 0.02, q)); };
  const Tri = ({p, c, k, ax = [0, 0], r = 0}: any) => { const a = (r * Math.PI) / 180; return <g transform={`translate(${ax[0]} ${ax[1]}) rotate(${r}) scale(${Math.max(0.001, Math.abs(k))} 1) rotate(${-r}) translate(${-ax[0]} ${-ax[1]})`}><path d={`M${p}Z`} fill={k < 0.55 ? '#fff6ea' : c} stroke={k < 0.55 ? '#ecd9c4' : c} strokeWidth={1.5} strokeLinejoin="round" /></g>; };
  const br = wave(t, 2) * 3;
  return (
    <AbsoluteFill style={{background: '#cfe3ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6f3f8" /><stop offset="1" stopColor="#a8cbe0" /></linearGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{[[0, 0, 700, 0, 0, 520], [1920, 1080, 1100, 1080, 1920, 400], [1920, 0, 1500, 0, 1920, 360]].map((p, i) => <path key={i} d={`M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}Z`} fill="#fff" opacity={0.22} />)}
<g transform={`translate(1480 300) rotate(${t * 45})`}>{Array.from({length: 16}, (_, i) => <g key={i} transform={`rotate(${i * 22.5})`}><path d="M0 0L-32 -160L0 -230Z" fill={i % 2 ? '#ffcf4a' : '#ffdf80'} /><path d="M0 0L32 -160L0 -230Z" fill={i % 2 ? '#f0a81e' : '#ffb93a'} /></g>)}</g>
<path d="M0 760L300 560L560 740L860 600L1180 780L1500 640L1920 800V1080H0Z" fill="#7fb0cc" /><path d="M300 560L560 740L330 800ZM860 600L1180 780L900 840ZM1500 640L1920 800L1540 860Z" fill="#6398b8" />
<path d="M0 880L480 800L1000 890L1500 820L1920 900V1080H0Z" fill="#4f86a8" /><path d="M0 1000L480 800L560 1080H0ZM1000 890L1500 820L1420 1080H900Z" fill="#5f96b6" />
{[[180, 900, 1], [1720, 920, 1.2], [1560, 960, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>{[0, 1, 2].map((j) => <g key={j}><path d={`M0 ${-260 + j * 60}L${-60 - j * 22} ${-120 + j * 60}L0 ${-140 + j * 60}Z`} fill="#4fa58a" /><path d={`M0 ${-260 + j * 60}L${60 + j * 22} ${-120 + j * 60}L0 ${-140 + j * 60}Z`} fill="#37806a" /></g>)}</g>)}
<path d="M420 980L1180 950L1300 990L560 1020Z" fill="#2f5f7e" opacity={0.45} />
<g transform="translate(820 960) scale(1.45)">
  <g transform={`rotate(${wave(t, 2, 0.2) * 5 * f(1)} -120 -60)`}><Tri p="-110 -40L-300 -190L-240 -20" c="#f07a2a" k={f(5)} ax={[-110, -40]} r={-150} /><Tri p="-110 -40L-240 -20L-190 30" c="#d95f16" k={f(6)} ax={[-110, -40]} r={-190} /><Tri p="-300 -190L-240 -20L-345 -120" c="#fff8ee" k={f(7)} ax={[-270, -105]} r={200} /></g>
  <Tri p="-150 0L-60 -240L40 0" c="#f0894a" k={f(0)} ax={[-60, 0]} r={0} /><Tri p="-60 -240L120 -180L40 0" c="#e06a1c" k={f(1)} ax={[0, -120]} r={20} /><Tri p="40 0L120 -180L150 0" c="#c85210" k={f(2)} ax={[90, -60]} r={10} /><Tri p="-150 0L-60 -240L-100 0" c="#ffb27a" k={f(3)} ax={[-110, -60]} r={10} /><Tri p="60 -90L120 -180L132 -60L96 0" c="#fff8ee" k={f(4)} ax={[110, -90]} r={0} />
  <g transform={`translate(90 -210) rotate(${br * f(2)}) scale(1.12)`}><g transform={`scale(${Math.max(0.001, f(8))} 1)`}><path d="M-60 -130L-130 -90L0 20Z" fill="#f0894a" /><path d="M60 -130L130 -90L0 20Z" fill="#d95f16" /><path d="M-130 -90L-118 -210L-44 -122Z" fill="#f07a2a" /><path d="M130 -90L118 -210L44 -122Z" fill="#c85210" /><path d="M-116 -180L-112 -118L-70 -128Z" fill="#4a2a20" /><path d="M116 -180L112 -118L70 -128Z" fill="#3a1e16" /><path d="M-60 -130H0V20Z" fill="#ff9a52" /><path d="M60 -130H0V20Z" fill="#e8742a" /><path d="M-130 -90L-40 -50L0 20Z" fill="#fff8ee" /><path d="M130 -90L40 -50L0 20Z" fill="#f0e2d2" /><path d="M-18 -12L18 -12L0 20Z" fill="#2c1812" /><path d="M-62 -74L-34 -66L-52 -58ZM62 -74L34 -66L52 -58Z" fill="#2c1812" /></g></g></g>
{Array.from({length: 9}, (_, i) => { const u = md(t + i / 9), x = 2050 - u * 2250, y = 160 + (i * 97) % 300 + wave(u, 3, i * 0.2) * 24, fl = wave(t, 8, i * 0.3); return <g key={i} transform={`translate(${x} ${y}) scale(${0.5 + (i % 3) * 0.14})`}><path d="M-60 0L40 -10L90 10Z" fill="#fff" /><path d={`M-10 -4L30 -6L${20} ${-50 - fl * 40}Z`} fill="#dceaf2" /><path d={`M0 0L40 0L${50} ${-34 - fl * 34}Z`} fill="#fff" /><path d="M-60 0L-90 -26L-76 2Z" fill="#dceaf2" /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
