import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** Otak sisi dengan lima bahagian berwarna: setiap lobus terangkat dan menyala bergilir, titik isyarat melompat antara lobus. */
const OUT = 'M-300 40C-335 -20 -312 -112 -240 -150C-220 -222 -120 -262 -50 -240C20 -282 130 -272 180 -220C262 -212 322 -142 318 -70C352 -18 342 62 290 100C280 152 230 182 170 170C150 212 60 222 20 190C-20 222 -90 212 -110 170C-170 182 -212 152 -210 110C-262 122 -302 92 -300 40Z';
const LB: {p: string; c: string; d: string; l: string; v: number[]; g: string}[] = [
  {p: 'M-360 -320H-42C-20 -200 -92 -140 -56 -80C-34 -30 -64 10 -40 46C-120 44 -190 84 -360 66Z', c: '#f58f7c', d: '#c8604f', l: '#ffc3b4', v: [-26, -16], g: 'M-240 -150C-200 -112 -222 -72 -172 -52C-132 -42 -142 8 -192 18M-150 -206C-128 -152 -172 -122 -122 -82M-268 -58C-240 -40 -262 0 -232 14M-90 -236C-70 -190 -108 -160 -84 -112M-112 -20C-90 -4 -100 24 -80 38M-302 20C-270 20 -262 44 -236 50'},
  {p: 'M-42 -320H168C166 -230 214 -190 196 -130C184 -84 230 -50 214 2C150 0 90 40 -40 46C-64 10 -34 -30 -56 -80C-92 -140 -20 -200 -42 -320Z', c: '#f7c95e', d: '#c9952c', l: '#ffe9a8', v: [4, -30], g: 'M30 -256C60 -202 22 -162 62 -122C92 -92 62 -42 22 -30M120 -240C112 -190 160 -162 132 -112C112 -82 150 -40 176 -22M-14 -120C10 -100 -8 -60 14 -52M84 -20C100 -40 96 -70 112 -78'},
  {p: 'M168 -320H420V140H262C260 90 206 60 214 2C230 -50 184 -84 196 -130C214 -190 166 -230 168 -320Z', c: '#7cc7b2', d: '#46957f', l: '#bfeadd', v: [30, -6], g: 'M318 -72C262 -82 254 -32 226 -62M330 20C282 12 292 -26 250 -20M232 -170C262 -150 244 -120 276 -108M296 92C262 82 256 50 282 34'},
  {p: 'M-360 66C-190 84 -120 44 -40 46C90 40 150 0 214 2C206 60 260 90 262 140L240 320H-360Z', c: '#8d9ee8', d: '#5a6cc0', l: '#c9d2ff', v: [-14, 26], g: 'M-210 112C-162 100 -132 132 -92 112C-42 90 0 132 42 112C92 90 132 132 182 102M-120 168C-80 140 -40 172 0 150C40 130 80 168 130 146M-232 80C-200 92 -180 70 -150 82'},
];
const PT = [[-190, -90], [70, -140], [250, -40], [20, 110], [208, 214]];
export const D151BrainLobes: React.FC = () => {
  const t = useT(), on = (i: number) => pulse(t, 0.1 + i * 0.2, 0.075);
  return (
    <AbsoluteFill style={{background: '#eef3fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.48" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#edf2fb" /><stop offset="1" stopColor="#cfd9ee" /></radialGradient>
          {LB.map((l, i) => <clipPath key={i} id={`l${i}`}><path d={l.p} /></clipPath>)}<clipPath id="o"><path d={OUT} /></clipPath><radialGradient id="sh"><stop offset="0" stopColor="#4c5a86" stopOpacity="0.36" /><stop offset="1" stopColor="#4c5a86" stopOpacity="0" /></radialGradient>
          <radialGradient id="hl" cx="0.36" cy="0.2" r="0.8"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.6" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <pattern id="dt" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx={23} cy={23} r={2.6} fill="#aebbdc" opacity={0.5} /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#dt)" />
        {LB.map((l, i) => <circle key={i} cx={1240} cy={500} r={430 + 30 * on(i)} fill={l.c} opacity={0.13 * on(i)} />)}<circle cx={1240} cy={500} r={430 + 30 * on(4)} fill="#d58fd0" opacity={0.13 * on(4)} />
        <ellipse cx={1250} cy={985} rx={340} ry={32} fill="url(#sh)" />
        <g transform={`translate(1230 ${500 + 7 * wave(t, 1)}) scale(1.3)`} strokeLinecap="round" strokeLinejoin="round">
          <path d="M70 150C96 210 92 270 74 340H150C146 280 160 230 190 180Z" fill="#e4c4b0" stroke="#b58c74" strokeWidth={6} /><path d="M104 230C112 270 108 300 100 336" stroke="#fff" strokeWidth={8} opacity={0.5} fill="none" />
          {(() => { const k = on(4); return <g transform={`translate(${208 + 22 * k} ${202 + 22 * k}) scale(${1 + 0.05 * k})`}><ellipse rx={108} ry={78} fill="#d58fd0" stroke="#9c5a99" strokeWidth={6} />{[-50, -30, -10, 10, 30, 50].map((y) => <path key={y} d={`M${-Math.sqrt(1 - (y / 78) ** 2) * 98} ${y}Q0 ${y + 16} ${Math.sqrt(1 - (y / 78) ** 2) * 98} ${y - 4}`} stroke="#9c5a99" strokeWidth={4.5} fill="none" opacity={0.75} />)}<ellipse cx={-30} cy={-40} rx={46} ry={18} fill="#fff" opacity={0.28} /></g>; })()}
          {LB.map((l, i) => { const k = on(i); return <g key={i} transform={`translate(${l.v[0] * k} ${l.v[1] * k})`}><g clipPath={`url(#l${i})`}><g clipPath="url(#o)"><path d={l.p} fill={l.c} /><path d={l.p} fill="#fff" opacity={0.3 * k} /><path d={l.g} stroke={l.d} strokeWidth={8} fill="none" /><path d={l.g} transform="translate(-3 -5)" stroke={l.l} strokeWidth={4} fill="none" opacity={0.9} /><path d={l.p} stroke="#fff" strokeWidth={9} fill="none" /><path d={OUT} stroke={l.d} strokeWidth={11} fill="none" /></g></g></g>; })}
          <path d={OUT} fill="url(#hl)" />
          {/* isyarat melompat dari lobus ke lobus */}
          {(() => { const u = ((t - 0.1 + 1) * 5) % 5, i = Math.floor(u), f = u - i, A = PT[i], B = PT[(i + 1) % 5], e = f < 0.35 ? 0 : (f - 0.35) / 0.65, s = e * e * (3 - 2 * e), x = A[0] + (B[0] - A[0]) * s, y = A[1] + (B[1] - A[1]) * s - 110 * Math.sin(Math.PI * s); return <g><circle cx={x} cy={y} r={26} fill="#fff" opacity={0.5} /><circle cx={x} cy={y} r={13} fill="#fff" stroke="#46548a" strokeWidth={5} />{[0, 1].map((q) => { const v = (f / 0.35 + q * 0.5) % 1; return f < 0.35 ? <circle key={q} cx={A[0]} cy={A[1]} r={16 + 46 * v} fill="none" stroke="#fff" strokeWidth={5} opacity={(1 - v) * Math.sin((Math.PI * f) / 0.35)} /> : null; })}</g>; })()}
        </g>
        {[...LB.map((l) => l.c), '#d58fd0'].map((c, i) => <g key={i}><rect x={170} y={350 + i * 82} width={330 + 90 * on(i)} height={30} rx={15} fill={c} opacity={0.35 + 0.65 * on(i)} /><circle cx={130} cy={365 + i * 82} r={15 + 6 * on(i)} fill={c} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
