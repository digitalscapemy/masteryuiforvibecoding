import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Loteng jerami: takal di palang bumbung mengangkat ikatan jerami melalui lubang lantai; cahaya petang masuk dari tingkap bumbung. */
const VX = 900, VY = 420;
const rnd = mulberry32(264);
const p = (x: number, y: number, z: number): [number, number] => { const s = 1 / z; return [VX + x * s, VY + y * s]; };
const P = (v: [number, number][]) => 'M' + v.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L') + 'Z';
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * (3 - 2 * v); };
const MOTE = Array.from({length: 90}, () => ({x: rnd(), y: rnd(), p: rnd(), k: 1 + Math.floor(rnd() * 2), r: 1.2 + rnd() * 3}));
const straw = (seed: number, n: number, x: number, y: number, w: number, h: number, len: number, flat = 0.5) => { const r = mulberry32(seed); return Array.from({length: n}, () => { const a = (r() - 0.5) * flat * Math.PI, X = x + r() * w, Y = y + r() * h, l = len * (0.5 + r()); return `M${X.toFixed(1)} ${Y.toFixed(1)}l${(Math.cos(a) * l).toFixed(1)} ${(Math.sin(a) * l).toFixed(1)}`; }).join(''); };
const Bale: React.FC<{x: number; y: number; w: number; h: number; s: number; lit: number}> = ({x, y, w, h, s, lit}) => (
  <g transform={`translate(${x} ${y})`}><path d={`M0 0L${w * 0.13} ${-h * 0.24}H${w * 1.13}L${w} 0Z`} fill={lit > 0.5 ? '#ffdf8c' : '#c98f3c'} /><path d={`M${w} 0L${w * 1.13} ${-h * 0.24}V${h * 0.76}L${w} ${h}Z`} fill={lit > 0.5 ? '#c4832f' : '#6d431b'} /><rect width={w} height={h} fill={lit > 0.5 ? '#e7ab4a' : '#9a6427'} />
    <path d={straw(s, 60, 0, 6, w * 0.8, h - 12, w * 0.16)} stroke={lit > 0.5 ? '#fff0b8' : '#d59a4a'} strokeWidth={2.6} opacity={0.65} /><path d={straw(s + 1, 46, 0, 6, w * 0.8, h - 12, w * 0.14)} stroke="#6b3f14" strokeWidth={2.6} opacity={0.5} /><path d={straw(s + 2, 24, w * 0.12, -h * 0.2, w * 0.85, h * 0.18, w * 0.12)} stroke="#fff4cc" strokeWidth={2.4} opacity={0.6} />
    {[0.27, 0.73].map((q) => <path key={q} d={`M${w * (q + 0.13)} ${-h * 0.24}L${w * q} 0V${h}`} stroke="#5b2f12" strokeWidth={4.5} fill="none" />)}</g>
);

export const F264LoftPulley: React.FC = () => {
  const t = useT();
  const up = ss((t - 0.04) / 0.4) * (1 - ss((t - 0.54) / 0.4)), by = 860 - up * 440, sw = Math.sin(TAU * t * 3) * (1.6 + up * 1.4);
  const WY = 118, wx = 1130, rot = -(860 - by) * 1.5;
  const board = (i: number, n: number) => { const x0 = -1500 + (i / n) * 3000, x1 = x0 + 3000 / n - 8; return P([p(x0, 560, 0.62), p(x1, 560, 0.62), p(x1, 560, 3), p(x0, 560, 3)]); };
  return (
    <AbsoluteFill style={{background: '#2a1408'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="r264" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#3b1d0c" /><stop offset="1" stopColor="#8a4d20" /></linearGradient>
          <linearGradient id="q264" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b1408" /><stop offset="1" stopColor="#6b3917" /></linearGradient>
          <linearGradient id="f264" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c07a35" /><stop offset="1" stopColor="#4a2510" /></linearGradient>
          <linearGradient id="l264" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b5" stopOpacity=".62" /><stop offset="1" stopColor="#ffcf70" stopOpacity="0" /></linearGradient>
          <radialGradient id="g264"><stop offset="0" stopColor="#fff3c4" stopOpacity=".9" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient>
          <linearGradient id="b264" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9732f" /><stop offset="1" stopColor="#54290f" /></linearGradient>
          <radialGradient id="v264" cx=".48" cy=".45" r=".72"><stop offset=".5" stopColor="#140702" stopOpacity="0" /><stop offset="1" stopColor="#140702" stopOpacity=".75" /></radialGradient>
        </defs>
        {/* bumbung A: dua cerun */}
        <path d={P([p(-1500, 560, 0.62), p(0, -760, 0.62), p(0, -760, 3), p(-1500, 560, 3)])} fill="url(#r264)" /><path d={P([p(1500, 560, 0.62), p(0, -760, 0.62), p(0, -760, 3), p(1500, 560, 3)])} fill="url(#q264)" />
        {Array.from({length: 13}, (_, i) => { const q = (i + 1) / 14; return [-1, 1].map((s) => { const A = p(s * 1500 * q, -760 + 1320 * q, 0.62), B = p(s * 1500 * q, -760 + 1320 * q, 3); return <path key={`${i}${s}`} d={`M${A}L${B}`} stroke="#1b0b04" strokeWidth={3.5} opacity={0.6} />; }); })}
        {/* dinding hujung + tingkap */}
        <path d={P([p(-1500, 560, 3), p(0, -760, 3), p(1500, 560, 3)])} fill="#7a4319" />{Array.from({length: 20}, (_, i) => { const x = -1425 + i * 150, y = -760 + (Math.abs(x) / 1500) * 1320, A = p(x, y, 3), B = p(x, 560, 3); return <path key={i} d={`M${A}L${B}`} stroke="#3b1d0b" strokeWidth={3} />; })}
        <circle cx={VX} cy={390} r={250} fill="url(#g264)" /><path d="M836 470V366C836 300 964 300 964 366V470Z" fill="#fff4c9" stroke="#4a240e" strokeWidth={10} /><path d="M900 316V470M836 400H964" stroke="#4a240e" strokeWidth={8} />
        {/* lantai */}
        {Array.from({length: 22}, (_, i) => <path key={i} d={board(i, 22)} fill="url(#f264)" />)}
        {Array.from({length: 22}, (_, i) => <path key={i} d={board(i, 22)} fill="none" stroke="#33180a" strokeWidth={3} />)}
        {/* kekuda melintang */}
        {[2.4, 1.7, 1.15, 0.82].map((z, i) => { const w = 60 / z, a = p(-1500, 560, z), b = p(0, -760, z), c = p(1500, 560, z), d1 = p(-770, -80, z), d2 = p(770, -80, z); return <g key={z} strokeLinecap="square"><path d={`M${a}L${b}L${c}`} stroke="#250f05" strokeWidth={w + 6} fill="none" /><path d={`M${a}L${b}L${c}`} stroke={['#a5622a', '#8f5222', '#74401a', '#5a3014'][i]} strokeWidth={w - 4} fill="none" />{i < 3 && <><path d={`M${d1}L${d2}`} stroke="#250f05" strokeWidth={w + 4} /><path d={`M${d1}L${d2}`} stroke={['#b06a2e', '#985826', '#7b451d'][i]} strokeWidth={w - 6} /></>}</g>; })}
        {/* longgokan bale kiri belakang + kanan */}
        <Bale x={420} y={620} w={170} h={92} s={11} lit={0} /><Bale x={250} y={632} w={170} h={92} s={14} lit={0} /><Bale x={345} y={530} w={170} h={92} s={17} lit={0} />
        <Bale x={1420} y={640} w={210} h={112} s={21} lit={1} /><Bale x={1630} y={650} w={210} h={112} s={24} lit={0} /><Bale x={1510} y={530} w={210} h={112} s={27} lit={1} />
        {/* lubang lantai */}
        <path d="M930 862L968 744H1300L1352 862Z" fill="#120602" /><path d="M968 744H1300L1306 760H962Z" fill="#6b3a18" /><path d="M930 862L968 744M1300 744L1352 862" stroke="#d08c45" strokeWidth={9} /><ellipse cx={1140} cy={850} rx={170} ry={40} fill="#ffc05a" opacity={0.16} />
        {/* palang takal */}
        <rect x={700} y={36} width={640} height={52} fill="url(#b264)" stroke="#250f05" strokeWidth={5} /><path d="M712 50H1320" stroke="#e8a55a" strokeWidth={4} opacity={0.7} />
        <path d={`M${wx} 84V${WY}`} stroke="#1a120e" strokeWidth={16} />
        {/* tali: satu ke bale, satu ke tiang kiri */}
        <path d={`M${wx - 44} ${WY}Q880 ${360 + wave(t, 2) * 10} 690 640`} stroke="#5b3517" strokeWidth={13} fill="none" /><path d={`M${wx - 44} ${WY}Q880 ${360 + wave(t, 2) * 10} 690 640`} stroke="#e9c68c" strokeWidth={8} strokeDasharray="13 5" strokeDashoffset={-(860 - by) * 0.98} fill="none" />
        <g transform="translate(676 640)"><rect x={-13} y={-30} width={26} height={150} fill="url(#b264)" stroke="#250f05" strokeWidth={4} /><path d="M-44 -4H54" stroke="#250f05" strokeWidth={20} strokeLinecap="round" /><path d="M-42 -6H52" stroke="#c98343" strokeWidth={11} strokeLinecap="round" />{[-10, 2, 14, 26].map((y) => <path key={y} d={`M-17 ${y + 14}L17 ${y + 4}`} stroke="#e9c68c" strokeWidth={9} strokeLinecap="round" />)}</g>
        <g transform={`rotate(${sw * 0.55} ${wx + 44} ${WY})`}>
          <path d={`M${wx + 44} ${WY}V${by - 128}`} stroke="#5b3517" strokeWidth={13} /><path d={`M${wx + 44} ${WY}V${by - 128}`} stroke="#ffdf9e" strokeWidth={8} strokeDasharray="13 5" strokeDashoffset={by} />
          <clipPath id="c264"><path d={`M600 -100H1700V${H}H1352L1352 862H930V${H}H600Z`} /></clipPath>
          <g clipPath="url(#c264)"><path d={`M${wx + 44} ${by - 132}L${wx - 60} ${by - 24}M${wx + 44} ${by - 132}L${wx + 140} ${by - 24}`} stroke="#e9c68c" strokeWidth={8} /><circle cx={wx + 44} cy={by - 134} r={15} fill="none" stroke="#1a120e" strokeWidth={9} /><Bale x={wx - 86} y={by} w={250} h={136} s={5} lit={1} /></g>
        </g>
        <circle cx={wx} cy={WY} r={50} fill="#1a120e" /><g transform={`translate(${wx} ${WY}) rotate(${rot * 0.9})`}><circle r={43} fill="#8b8179" /><circle r={33} fill="#4e4640" />{[0, 60, 120].map((a) => <path key={a} d="M-34 0H34" stroke="#a79c92" strokeWidth={9} transform={`rotate(${a})`} />)}</g><circle cx={wx} cy={WY} r={10} fill="#1a120e" /><path d={`M${wx - 13} 84H${wx + 13}L${wx + 9} ${WY + 14}H${wx - 9}Z`} fill="#3a302a" />
        {/* bahagian depan lubang */}
        <path d="M900 862H1382V890H890Z" fill="#b8722f" stroke="#33180a" strokeWidth={4} />
        {/* sinar */}
        {[[-60, 0], [40, 0.3], [130, 0.6]].map(([o, q], i) => <path key={i} d={`M${860 + o * 0.5} 330L${900 + o * 0.5} 330L${560 + o * 4} 1080H${240 + o * 4}Z`} fill="url(#l264)" opacity={0.5 + 0.18 * wave(t, 1 + (i % 2), q)} />)}
        <path d={straw(77, 120, 60, 880, 1700, 170, 60)} stroke="#f3c265" strokeWidth={3.4} opacity={0.75} strokeLinecap="round" />
        {MOTE.map((m, i) => <circle key={i} cx={200 + m.x * 1200 + wave(t, m.k, m.p) * 40} cy={260 + m.y * 740 + wave(t, 1, m.p * 3) * 46} r={m.r} fill="#ffe9a6" opacity={0.35 + 0.35 * wave(t, 2, m.p * 7)} />)}
        <rect width={W} height={H} fill="url(#v264)" />
      </svg>
    </AbsoluteFill>
  );
};
