import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
const leaf = (l: number, w: number) => `M0 0C${f1(l * 0.25)} ${f1(-w)} ${f1(l * 0.75)} ${f1(-w * 0.8)} ${f1(l)} 0C${f1(l * 0.75)} ${f1(w * 0.8)} ${f1(l * 0.25)} ${f1(w)} 0 0Z`;
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const T: React.FC<{x?: number; y?: number; s?: number | string; r?: number; o?: number; children?: React.ReactNode}> = ({x = 0, y = 0, s, r, o, children}) => <g transform={`translate(${f1(x)} ${f1(y)})${r ? ` rotate(${Math.round(r * 100) / 100})` : ''}${s !== undefined ? ` scale(${s})` : ''}`} opacity={o}>{children}</g>;

export const X0442ToucanBauble: React.FC = () => {
  const t = useT(), h = ss(-0.5, 0.7, wave(t, 1)) * 15 - 8, bl = pulse(t, 0.1, 0.014) + pulse(t, 0.55, 0.014);
  const P = (d: string, c: string, k?: number | string) => <g key={k}><path d={d} fill="#06251f" opacity={0.3} transform="translate(8 11)" /><path d={d} fill={c} /></g>;
  const fern = (x: number, y: number, r: number, l: number, c: string, e: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${f1(r + wave(t, 1, k * 0.17) * 4)})`}>{ar(13, (i) => { const u = 0.1 + i * 0.07, L = 130 * Math.sin(Math.PI * (0.2 + u * 0.72)); return [-1, 1].map((s) => <g key={i + '' + s} transform={`translate(${f1(u * l)} 0) rotate(${s * 52})`}>{P(leaf(L, 20), i % 2 ? c : e)}</g>); })}<path d={`M0 0H${l}`} stroke={e} strokeWidth={9} /></g>;
  const ban = (x: number, y: number, r: number, s: number, c: string, e: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${f1(r + wave(t, 1, k * 0.23) * 4)}) scale(${s})`}>{P('M0 0C60 -110 300 -150 520 -20C540 -8 540 8 520 20C300 150 60 110 0 0Z', c)}{[90, 170, 250, 330, 410].map((u) => <path key={u} d={`M${u} 0L${u + 70} ${-84 + Math.abs(u - 230) * 0.16}M${u} 0L${u + 70} ${84 - Math.abs(u - 230) * 0.16}`} stroke={e} strokeWidth={7} strokeLinecap="round" />)}<path d="M0 0H500" stroke={e} strokeWidth={10} strokeLinecap="round" /></g>;
  const hib = (x: number, y: number, s: number, c: string, e: string, k: number) => <T key={k} x={x} y={y} s={s} r={wave(t, 1, k * 0.3) * 6}>{ar(5, (i) => <g key={i} transform={`rotate(${i * 72})`}>{P('M0 0C-64 -30 -70 -110 -22 -122C-8 -112 8 -112 22 -122C70 -110 64 -30 0 0Z', i % 2 ? c : e)}</g>)}<path d="M0 0Q30 -40 66 -76" stroke="#ffe27a" strokeWidth={11} strokeLinecap="round" />{[[50, -70], [66, -84], [76, -66]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill="#ffb52e" />)}</T>;
  return (
    <Svg bg="#0f5a4c">
      <rect width={W} height={H} fill="#177a62" /><circle cx={1240} cy={470} r={470} fill="#f7c65b" /><circle cx={1240} cy={470} r={390} fill="#ffdc85" />
      {fern(40, 200, 24, 620, '#1f9a74', '#157a5f', 1)}{fern(1900, 760, 200, 560, '#1f9a74', '#157a5f', 2)}{ban(1940, 90, 150, 1, '#2fb07f', '#1c8a66', 3)}{ban(-40, 900, -28, 1.1, '#2fb07f', '#1c8a66', 4)}
      {P('M560 850C800 800 1000 850 1300 826C1560 806 1760 840 1960 800V866C1760 900 1560 872 1300 890C1000 912 800 870 566 900C540 890 540 860 560 850Z', '#8a4b2c')}<path d="M570 872C800 832 1000 880 1300 856C1560 836 1760 868 1940 830" stroke="#b56c3d" strokeWidth={8} fill="none" strokeDasharray="120 30 60 20" />
      <g transform="translate(1290 560)">
        {P('M60 200C40 320 70 440 120 500L190 480C170 400 170 300 180 210Z', '#15171f')}<path d="M90 300C90 380 110 440 140 480" stroke="#3a3f52" strokeWidth={8} fill="none" />
        {P('M-130 -130C-160 40 -90 230 40 270C160 290 220 190 210 60C200 -80 120 -210 0 -230C-80 -236 -120 -190 -130 -130Z', '#1d202b')}
        <g transform={`rotate(${f1(wave(t, 2) * 2)} 60 -100)`}>{P('M-10 -110C60 -140 170 -60 200 60C220 150 200 250 160 300C100 250 30 190 -10 110C-40 40 -50 -60 -10 -110Z', '#2b3040')}{ar(4, (i) => <path key={i} d={`M${10 + i * 30} ${-60 + i * 30}C${40 + i * 24} ${20 + i * 30} ${70 + i * 22} ${110 + i * 26} ${110 + i * 14} ${180 + i * 24}`} stroke="#4a5168" strokeWidth={8} fill="none" strokeLinecap="round" />)}</g>
        {[-20, 50].map((x) => <g key={x}><path d={`M${x} 262V296`} stroke="#4f8fe0" strokeWidth={15} /><path d={`M${x - 26} 306C${x - 20} 280 ${x - 6} 284 ${x - 4} 300C${x - 2} 280 ${x + 14} 280 ${x + 14} 300C${x + 20} 284 ${x + 34} 288 ${x + 32} 308Z`} fill="#4f8fe0" /></g>)}
        <g transform={`rotate(${f1(h)} -30 -170)`}>
          {P('M-130 -100C-170 -190 -150 -310 -40 -330C60 -340 110 -260 90 -160C80 -80 40 -20 -30 -20C-80 -24 -116 -60 -130 -100Z', '#1d202b')}<path d="M-124 -96C-150 -160 -140 -220 -100 -236C-50 -250 20 -220 20 -150C16 -70 -20 -30 -40 -28C-84 -30 -112 -60 -124 -96Z" fill="#fff6e0" /><path d="M-60 -24C-30 -20 20 -30 46 -60C40 -30 10 0 -30 2C-50 0 -60 -10 -60 -24Z" fill="#e2403a" />
          {P('M-110 -256C-220 -330 -440 -320 -500 -180C-510 -140 -490 -120 -470 -130C-400 -170 -240 -170 -118 -150Z', '#ff9a26')}<path d="M-110 -256C-220 -330 -440 -320 -500 -180C-420 -270 -240 -270 -112 -216Z" fill="#ffc745" /><path d="M-500 -180C-510 -140 -490 -120 -470 -130C-452 -140 -430 -148 -410 -154C-420 -190 -450 -210 -484 -208C-492 -198 -496 -190 -500 -180Z" fill="#1d202b" />{P(`M-118 -150C-240 -168 -380 -164 -456 -134C-420 -96 -220 -84 -122 -112Z`, '#e8641e')}<path d="M-440 -142C-340 -166 -220 -162 -122 -148" stroke="#8a2f12" strokeWidth={6} fill="none" /><path d="M-126 -262C-96 -240 -96 -120 -126 -104" stroke="#1d202b" strokeWidth={15} fill="none" />
          <circle cx={-30} cy={-218} r={37} fill="#4fb8e8" /><circle cx={-30} cy={-218} r={22} fill="#1d202b" /><circle cx={-38} cy={-226} r={7} fill="#fff" />{bl > 0.4 && <circle cx={-30} cy={-218} r={38} fill="#4fb8e8" />}
          <g transform={`rotate(${f1(-h + wave(t, 2, 0.1) * 9)} -420 -140)`}><path d="M-420 -146V-62" stroke="#fff3cf" strokeWidth={5} /><rect x={-438} y={-66} width={36} height={24} rx={4} fill="#ffd05a" /><circle cx={-412} cy={34} r={84} fill="#06251f" opacity={0.3} /><circle cx={-420} cy={26} r={84} fill="#e2303c" /><path d="M-503 14C-460 40 -380 40 -337 14L-337 40C-380 66 -460 66 -503 40Z" fill="#fff3cf" /><path d="M-470 -24A70 70 0 0 1 -430 -44" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.85} />{ar(5, (i) => <circle key={i} cx={-474 + i * 27} cy={f1(37 + Math.sin(i / 4 * 3.14) * 12)} r={6} fill="#177a62" />)}</g>
        </g>
      </g>
      {ban(1980, 1010, 196, 1.1, '#0f6a52', '#2f9a74', 5)}{fern(-20, 1060, -24, 560, '#0f6a52', '#1f8a68', 6)}{hib(1760, 900, 1.1, '#ff5f6d', '#e8394e', 1)}{hib(190, 940, 1, '#ff8f5a', '#f26a3a', 2)}{hib(560, 1020, 0.75, '#ff5f6d', '#e8394e', 3)}
    </Svg>
  );
};
