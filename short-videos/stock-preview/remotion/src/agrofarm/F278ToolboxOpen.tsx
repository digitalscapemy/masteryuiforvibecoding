import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak alat kantilever gaya mainan licin: dulang bertingkat naik dan merebak ke kiri kanan, alat timbul, kemudian tertutup. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * v * (v * (v * 6 - 15) + 10); };
const back = (x: number) => { const v = Math.min(1, Math.max(0, x)); return 1 + 2.2 * (v - 1) ** 3 + 1.2 * (v - 1) ** 2; };
const rnd = mulberry32(278);
const CONF = Array.from({length: 16}, (_, i) => ({x: 120 + i * 112 + rnd() * 50, y: 120 + rnd() * 640, r: 8 + rnd() * 14, p: rnd(), k: Math.floor(rnd() * 3)}));
const Tray: React.FC<{w: number; h: number; c: string; children?: React.ReactNode}> = ({w, h, c, children}) => (
  <g><g clipPath="url(#c278)">{children}</g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={`url(#${c})`} /><rect x={-w / 2 + 12} y={-h / 2 + 9} width={w - 24} height={9} rx={4.5} fill="#fff" opacity={0.42} /><rect x={-w / 2} y={h / 2 - 20} width={w} height={20} rx={10} fill="#5b0d18" opacity={0.18} /><rect x={-34} y={-7} width={68} height={16} rx={8} fill="#fff3d6" opacity={0.92} /></g>
);
/** alat: muncul dari belakang dulang */
const Tool: React.FC<{k: number; x: number; up: number; r?: number}> = ({k, x, up, r = 0}) => {
  const H0 = [150, 170, 140, 150, 160, 130][k];
  return (
    <g transform={`translate(${x} ${40 - up * H0}) rotate(${r * up})`}>
      {k === 0 && <><rect x={-9} y={-10} width={18} height={150} rx={6} fill="url(#st278)" /><path d="M-32 -52C-40 -20 -22 6 0 6C22 6 40 -20 32 -52L14 -60V-26L0 -18L-14 -26V-60Z" fill="url(#st278)" /></>}
      {k === 1 && <><rect x={-8} y={-30} width={16} height={170} rx={5} fill="#ffcf5a" /><rect x={-44} y={-66} width={76} height={40} rx={9} fill="url(#st278)" /><path d="M32 -64C54 -60 62 -44 60 -30L32 -34Z" fill="#8ea0b8" /></>}
      {k === 2 && <><rect x={-15} y={-60} width={30} height={78} rx={13} fill="#ff7a3d" /><path d="M-6 -52V8M6 -52V8" stroke="#ffb48a" strokeWidth={5} strokeLinecap="round" /><rect x={-5} y={14} width={10} height={120} fill="url(#st278)" /></>}
      {k === 3 && <><path d="M-24 -64C-34 -30 -20 -10 -6 0L-26 130H-4L4 14L14 130H34L10 0C26 -10 36 -34 24 -64L10 -30H-10Z" fill="#2f9e8f" /><path d="M-24 -64C-30 -40 -22 -18 -8 -8H10C24 -18 32 -40 24 -64L10 -30H-10Z" fill="url(#st278)" /><circle cy={-2} r={9} fill="#28384e" /></>}
      {k === 4 && <><rect x={-26} y={-70} width={52} height={200} rx={8} fill="#ffcf5a" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M26 ${-54 + i * 18}h${i % 2 ? -14 : -24}`} stroke="#9a5a14" strokeWidth={4} />)}</>}
      {k === 5 && <><circle cy={-10} r={46} fill="#28384e" /><circle cy={-10} r={38} fill="#ffcf5a" /><circle cy={-10} r={14} fill="#28384e" /><rect x={30} y={14} width={34} height={14} rx={3} fill="#fff3d6" /></>}
    </g>
  );
};

export const F278ToolboxOpen: React.FC = () => {
  const t = (useT() + 0.42) % 1, q = useT();
  const o = (a: number, b: number) => (t < 0.55 ? back((t - a) / 0.2) : 1 - ss((t - b) / 0.2)) * (t < a ? 0 : 1);
  const A = o(0.03, 0.78), B = o(0.12, 0.7), up = (i: number) => (t < 0.55 ? back((t - 0.24 - i * 0.02) / 0.13) : 1 - ss((t - 0.62 - i * 0.012) / 0.1)) * (t < 0.24 + i * 0.02 ? 0 : 1);
  const hop = Math.sin(Math.min(1, Math.max(0, (t - 0.0) / 0.06)) * Math.PI) * 10 + Math.sin(Math.min(1, Math.max(0, (t - 0.965) / 0.035)) * Math.PI) * 5;
  const BX = 960, BY = 800, bw = 640;
  // kedudukan dulang: tertutup → terbuka
  const p1 = (s: number) => [BX + s * (160 + A * 160), BY - 116 - A * 84], p2 = (s: number) => [BX + s * (160 + A * 160 + B * 170), BY - 186 - A * 92 - B * 88];
  const arm = (x0: number, y0: number, x1: number, y1: number) => <g><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#28384e" strokeWidth={20} strokeLinecap="round" /><path d={`M${x0} ${y0}L${x1} ${y1}`} stroke="#8ea0b8" strokeWidth={10} strokeLinecap="round" /><circle cx={x0} cy={y0} r={8} fill="#ffcf5a" /><circle cx={x1} cy={y1} r={8} fill="#ffcf5a" /></g>;
  return (
    <AbsoluteFill style={{background: '#8ed0ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b278" cx=".5" cy=".5" r=".75"><stop offset="0" stopColor="#d8f0ff" /><stop offset="1" stopColor="#74bdf2" /></radialGradient>
          <linearGradient id="rd278" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7d6e" /><stop offset=".5" stopColor="#ee3f43" /><stop offset="1" stopColor="#c4243a" /></linearGradient>
          <linearGradient id="rf278" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb06b" /><stop offset=".5" stopColor="#ff7a3d" /><stop offset="1" stopColor="#dc5527" /></linearGradient>
          <linearGradient id="st278" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4f8fc" /><stop offset="1" stopColor="#8ea0b8" /></linearGradient>
          <linearGradient id="fl278" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b8" /><stop offset="1" stopColor="#ffd283" /></linearGradient>
          <clipPath id="c278"><rect x={-400} y={-500} width={800} height={520} /></clipPath>
          <radialGradient id="s278"><stop offset="0" stopColor="#8a5a1c" stopOpacity=".55" /><stop offset="1" stopColor="#8a5a1c" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b278)" /><rect y={880} width={W} height={200} fill="url(#fl278)" />
        {CONF.map((c, i) => <g key={i} transform={`translate(${c.x} ${c.y + wave(q, 1, c.p) * 18}) rotate(${wave(q, 1, c.p * 2) * 30})`} opacity={0.5}>{c.k === 0 ? <circle r={c.r} fill="none" stroke="#fff" strokeWidth={6} /> : c.k === 1 ? <path d={`M${-c.r} 0H${c.r}M0 ${-c.r}V${c.r}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" /> : <path d={Array.from({length: 6}, (_, k) => `${k ? 'L' : 'M'}${Math.cos((k * TAU) / 6) * c.r} ${Math.sin((k * TAU) / 6) * c.r}`).join('') + 'Z'} fill="none" stroke="#fff" strokeWidth={6} strokeLinejoin="round" />}</g>)}
        <ellipse cx={BX} cy={906} rx={440 + A * 160 + B * 120} ry={36} fill="url(#s278)" />
        <g transform={`translate(0 ${-hop})`}>
          {/* pemegang: dua bahagian mengikut dulang atas */}
          {[-1, 1].map((s) => { const [x2, y2] = p2(s); return <g key={s} transform={`translate(${x2 - s * 104} ${y2 - 34}) rotate(${s * B * 96} ${s * 96} 4) scale(${s} 1)`}><path d="M96 4V-44C96 -66 84 -74 66 -74H-56" stroke="#28384e" strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M92 -46C92 -60 82 -68 66 -68H-52" stroke="#6b7f9b" strokeWidth={7} fill="none" strokeLinecap="round" /></g>; })}
          {[-1, 1].map((s) => { const [x1, y1] = p1(s), [x2, y2] = p2(s); return (
            <g key={s}>
              {/* tuil belakang */}
              {arm(BX + s * 210, BY - 40, x2 - s * 40, y2)}
              {/* dulang atas */}
              <g transform={`translate(${x2} ${y2})`}><Tray w={312} h={64} c="rf278">{(s < 0 ? [2, 5, 0] : [3, 4, 2]).map((k, i) => <Tool key={i} k={k} x={-92 + i * 92} up={up(i + (s > 0 ? 3 : 0))} r={(i - 1) * 7} />)}</Tray></g>
              <g transform={`translate(${x1} ${y1})`}><Tray w={312} h={64} c="rd278">{A > 0.5 && (s < 0 ? [1] : [0]).map((k) => <Tool key={k} k={k} x={-s * 104} up={up(6) * 0.86} r={-s * 9} />)}</Tray></g>
              {arm(BX + s * 262, BY - 20, x1 + s * 70, y1)}{arm(x1 + s * 118, y1, x2 + s * 60, y2)}
            </g>); })}
          {/* badan */}
          <rect x={BX - bw / 2} y={BY - 84} width={bw} height={182} rx={26} fill="url(#rd278)" /><rect x={BX - bw / 2 + 20} y={BY - 72} width={bw - 40} height={13} rx={6.5} fill="#fff" opacity={0.45} /><rect x={BX - bw / 2} y={BY + 56} width={bw} height={42} rx={21} fill="#8d1730" opacity={0.35} />
          <rect x={BX - 190} y={BY - 30} width={380} height={76} rx={16} fill="#fff3d6" /><path d={`M${BX - 160} ${BY + 8}h320`} stroke="#ffd283" strokeWidth={12} strokeLinecap="round" strokeDasharray="1 32" />
          {[-250, 250].map((x) => <g key={x}><rect x={BX + x - 26} y={BY - 88} width={52} height={66} rx={12} fill="#ffcf5a" /><rect x={BX + x - 14} y={BY - 74} width={28} height={36} rx={8} fill="#dc9a22" /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
