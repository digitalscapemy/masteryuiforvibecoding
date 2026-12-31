import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Cermin mata pintar gaya kaca: kanta memaparkan kotak imbasan atas bokeh, kilauan menyapu permukaan. */
const BOK = (() => { const r = mulberry32(61); return Array.from({length: 26}, () => ({x: r() * W, y: r() * 760, r: 40 + r() * 130, p: r(), c: ['#a995ff', '#7cc8ff', '#ffb3dc', '#c7f0ff'][Math.floor(r() * 4)]})); })();
const LENS = 'M-252 -118C-262 -160 -220 -172 -150 -174H130C214 -174 262 -150 258 -86C252 20 210 142 78 156C-10 164 -118 160 -174 96C-220 44 -240 -50 -252 -118Z';

export const Y323SmartGlassesScan: React.FC = () => {
  const t = useT(), fl = 10 * wave(t, 1), sweep = ((t * 2) % 1) * 760 - 380;
  const Lens: React.FC<{x: number; m?: boolean; k: number}> = ({x, m, k}) => (
    <g transform={`translate(${x} 560) ${m ? 'scale(-1 1)' : ''}`}>
      <clipPath id={`l${k}`}><path d={LENS} /></clipPath>
      <path d={LENS} fill="url(#ln)" />
      <g clipPath={`url(#l${k})`}>
        {BOK.slice(k * 9, k * 9 + 9).map((b, i) => <circle key={i} cx={((b.x / W) * 560 - 280) + 14 * wave(t, 1, b.p)} cy={(b.y / 760) * 330 - 170} r={b.r * 0.42} fill={b.c} opacity={0.5} />)}
        <g transform={m ? 'scale(-1 1)' : undefined}>
          {(k ? [[-90, -40, 120, 130, 0.1], [90, 30, 90, 100, 0.55]] : [[-70, 10, 150, 160, 0.3], [110, -60, 90, 90, 0.75]]).map(([cx, cy, w, h, p], i) => { const on = 0.35 + 0.65 * Math.max(0, wave(t, 2, p)), z = 1 + 0.07 * wave(t, 3, p), a = w / 2, b = h / 2, X = cx + 24 * wave(t, 1, p), Y = cy + 14 * wave(t, 2, p + 0.2); return <g key={i} transform={`translate(${X} ${Y}) scale(${z})`} opacity={on} fill="none" stroke={i ? '#ffffff' : '#ff3f77'} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round"><path d={`M${-a} ${-b + 28}V${-b}H${-a + 28}M${a - 28} ${-b}H${a}V${-b + 28}M${a} ${b - 28}V${b}H${a - 28}M${-a + 28} ${b}H${-a}V${b - 28}`} /><circle r={5} fill={i ? '#fff' : '#ff3f77'} />{i ? <path d={`M${-a + 14} ${b + 16}H${a - 30}`} strokeWidth={5} /> : <><path d={`M${-a} ${b * wave(t, 3, p)}H${a}`} strokeWidth={4} /><path d={`M${a + 14} ${-b + 8}h46M${a + 14} ${-b + 24}h28`} strokeWidth={5} /></>}</g>; })}
          {Array.from({length: 12}, (_, i) => <rect key={i} x={-190 + i * 13} y={112 - 26 * (0.5 + 0.5 * wave(t, 4, i * 0.17))} width={7} height={26 * (0.5 + 0.5 * wave(t, 4, i * 0.17)) + 3} fill="#fff" opacity={0.8} />)}
        </g>
        <path d={`M${sweep - 60} 200L${sweep + 100} -200H${sweep + 190}L${sweep + 30} 200Z`} fill="#fff" opacity={0.34} /><path d={`M${sweep + 60} 200L${sweep + 220} -200H${sweep + 236}L${sweep + 76} 200Z`} fill="#fff" opacity={0.34} />
        <path d="M-252 -118C-262 -160 -220 -172 -150 -174H130C100 -120 -120 -110 -240 -60Z" fill="#fff" opacity={0.24} />
      </g>
      <path d={LENS} fill="none" stroke="#2e2752" strokeWidth={28} strokeLinejoin="round" /><path d={LENS} fill="none" stroke="#6c5fb0" strokeWidth={9} strokeLinejoin="round" transform="translate(-3 -6)" opacity={0.85} /><path d={LENS} fill="none" stroke="#fff" strokeWidth={2.5} transform="translate(-4 -9)" opacity={0.7} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#cfc8ff'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#efeaff" /><stop offset="0.5" stopColor="#c9c4ff" /><stop offset="1" stopColor="#9ec9f5" /></linearGradient>
          <linearGradient id="ln" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8a7cf0" stopOpacity="0.78" /><stop offset="0.5" stopColor="#5f8df0" stopOpacity="0.66" /><stop offset="1" stopColor="#ff9fd6" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="1" stopColor="#fff" stopOpacity="0.1" /></linearGradient>
          <linearGradient id="ar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4a3f86" /><stop offset="1" stopColor="#1f1a3b" /></linearGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#3f2f8a" stopOpacity="0.5" /><stop offset="1" stopColor="#3f2f8a" stopOpacity="0" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor="#ff3f77" stopOpacity="0.9" /><stop offset="1" stopColor="#ff3f77" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x + 22 * wave(t, 1, b.p)} cy={b.y + 18 * wave(t, 1, b.p + 0.25)} r={b.r} fill={b.c} opacity={0.26} />)}
        {/* meja kaca */}
        <path d="M0 800H1920V1080H0Z" fill="url(#tb)" /><path d="M0 800H1920" stroke="#fff" strokeWidth={4} opacity={0.8} />
        <ellipse cx={960} cy={842} rx={680} ry={50} fill="url(#sh)" opacity={0.9 - fl * 0.012} />
        {/* pantulan */}
        <g transform="translate(0 1590) scale(1 -1)" opacity={0.15}>{[628, 1292].map((x, k) => <path key={k} d={LENS} transform={`translate(${x} 700) ${k ? 'scale(-1 1)' : ''}`} fill="#5f8df0" stroke="#2e2752" strokeWidth={28} />)}</g>
        <g transform={`translate(0 ${100 + fl}) translate(960 560) scale(1.12) translate(-960 -560)`}>
          {/* gagang ke belakang */}
          {[-1, 1].map((s) => <g key={s} transform={`translate(960 0) scale(${s} 1)`}><path d="M566 420L604 414C640 420 600 300 520 250L500 262C560 320 590 390 560 470Z" fill="url(#ar)" /><path d="M592 414C610 390 580 310 516 258" stroke="#8d80d6" strokeWidth={4} fill="none" /></g>)}
          <Lens x={628} k={0} /><Lens x={1292} m k={1} />
          <path d="M872 452C910 410 1010 410 1048 452L1042 500C1010 462 910 462 878 500Z" fill="#2e2752" /><path d="M880 448C914 416 1006 416 1040 448" stroke="#8d80d6" strokeWidth={6} fill="none" />
          {/* kamera di engsel */}
          {[374, 1546].map((x, i) => <g key={x}><rect x={x - 34} y={404} width={68} height={62} rx={20} fill="#1f1a3b" /><circle cx={x} cy={435} r={21} fill="#0c0a19" stroke="#8d80d6" strokeWidth={4} />{i ? <><circle cx={x} cy={435} r={80} fill="url(#rg)" opacity={0.45 + 0.35 * wave(t, 4)} /><circle cx={x} cy={435} r={9} fill="#ff3f77" /></> : <circle cx={x} cy={435} r={10} fill="#4a7dff" />}<circle cx={x - 7} cy={428} r={4} fill="#fff" /></g>)}
        </g>
        {/* zarah wajah tanpa wajah: titik data naik */}
        {Array.from({length: 30}, (_, i) => { const k = (t * (1 + (i % 2)) + i * 0.618) % 1, x = 1720 + Math.sin(i * 3 + k * 4) * 90, y = 480 - k * 400; return <rect key={i} x={x} y={y} width={7 + (i % 3) * 4} height={7 + (i % 3) * 4} rx={2} fill={i % 3 ? '#fff' : '#ff3f77'} opacity={Math.sin(Math.PI * k) * 0.85} transform={`rotate(${k * 180} ${x} ${y})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
