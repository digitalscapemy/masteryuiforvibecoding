import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Antibiogram: agar amber penuh koloni (canvas), cakera antibiotik; zon jernih mengembang bergilir dan surut. */
const r = mulberry32(347), CX = 640, CY = 540, R = 470;
const DS = [[0, 0, 150], [-250, -150, 118], [-30, -290, 96], [230, -190, 132], [300, 90, 60], [90, 280, 124], [-210, 210, 104]].map(([x, y, z], i) => ({x, y, z, p: i / 7}));
const CO: {x: number; y: number; s: number; c: number; p: number}[] = [];
for (let i = 0; i < 9000; i++) { const a = i * 2.39996, d = Math.sqrt((i + 0.5) / 9000) * (R - 16); CO.push({x: Math.cos(a) * d + (r() - 0.5) * 6, y: Math.sin(a) * d + (r() - 0.5) * 6, s: 2.4 + r() * 2.8, c: Math.floor(r() * 3), p: r()}); }
const SP = Array.from({length: 90}, () => [r() * W, r() * H, 1 + r() * 2]);

export const D347ZoneDiscs: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  const Z = DS.map((d) => 40 + d.z * (0.62 + 0.38 * -Math.cos(TAU * (t + d.p))));
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, 980, 980); g.translate(490, 490);
    for (const c of CO) { let k = 1; for (let i = 0; i < 7; i++) { const d = Math.hypot(c.x - DS[i].x, c.y - DS[i].y) - Z[i] - 5 * Math.sin(c.p * 40); if (d < 0) { k = 0; break; } if (d < 16) k = Math.min(k, d / 16); } if (k < 0.05) continue; const s = c.s * k * (1 + 0.06 * Math.sin(TAU * (t * 2 + c.p))); g.fillStyle = '#8a5a14'; g.globalAlpha = 0.35; g.beginPath(); g.arc(c.x + 1.4, c.y + 1.8, s, 0, TAU); g.fill(); g.globalAlpha = 1; g.fillStyle = ['#fff3cf', '#f7e2a6', '#efd48a'][c.c]; g.beginPath(); g.arc(c.x, c.y, s, 0, TAU); g.fill(); }
  });
  return (
    <div style={{width: W, height: H, position: 'relative', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="a" cx="0.33" cy="0.45" r="1"><stop offset="0" stopColor="#6f8794" /><stop offset="1" stopColor="#2f4350" /></radialGradient><radialGradient id="ag" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#ffd36b" /><stop offset="0.7" stopColor="#e39c2d" /><stop offset="1" stopColor="#a8651a" /></radialGradient><radialGradient id="sh"><stop offset="0.8" stopColor="#101c24" stopOpacity="0.6" /><stop offset="1" stopColor="#101c24" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#a)" />{SP.map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.12} />)}
        <circle cx={CX + 26} cy={CY + 34} r={R + 62} fill="url(#sh)" /><circle cx={CX} cy={CY} r={R + 26} fill="#dfe9ee" opacity={0.85} /><circle cx={CX} cy={CY} r={R + 12} fill="#8fa4b0" opacity={0.6} /><circle cx={CX} cy={CY} r={R} fill="url(#ag)" />
        {/* penutup piring di kanan */}
        <g transform={`translate(1560 860) rotate(${2 * wave(t, 1)})`}><circle cx={14} cy={20} r={330} fill="url(#sh)" opacity={0.6} /><circle r={300} fill="#fff" opacity={0.1} stroke="#dfe9ee" strokeWidth={12} /><circle r={276} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} /><path d="M-230 -110A256 256 0 0 1 -90 -238" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" opacity={0.7} /></g>
      </svg>
      <canvas ref={ref} width={1960} height={1960} style={{position: 'absolute', left: CX - 490, top: CY - 490, width: 980, height: 980}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="df"><stop offset="0" stopColor="#8ff0e4" stopOpacity="0.55" /><stop offset="1" stopColor="#8ff0e4" stopOpacity="0" /></radialGradient></defs>
        {DS.map((d, i) => <g key={i} transform={`translate(${CX + d.x} ${CY + d.y})`}><circle r={Z[i]} fill="none" stroke="#fff6d8" strokeWidth={3} opacity={0.5} /><circle r={Z[i] * 0.92} fill="url(#df)" />{[0, 1].map((k) => { const q = (t * 2 + k / 2 + d.p) % 1; return <circle key={k} r={34 + (Z[i] - 34) * q} fill="none" stroke="#e9fffb" strokeWidth={4 * (1 - q)} opacity={0.6 * Math.sin(Math.PI * q)} />; })}<circle cx={5} cy={8} r={36} fill="#7a4a10" opacity={0.4} /><circle r={35} fill="#fffdf7" /><circle r={35} fill="none" stroke="#d8d3c4" strokeWidth={4} /><g fill={['#2f8f9e', '#d4573f', '#5a6fc4'][i % 3]}>{i % 3 === 0 ? <><rect x={-15} y={-4} width={30} height={8} rx={4} /><rect x={-4} y={-15} width={8} height={30} rx={4} /></> : i % 3 === 1 ? <circle r={11} /> : <path d="M0 -13L13 10H-13Z" />}</g></g>)}
        <path d={`M${CX - 420} ${CY - 170}A452 452 0 0 1 ${CX - 170} ${CY - 420}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.7} /><path d={`M${CX + 440} ${CY + 130}A460 460 0 0 1 ${CX + 330} ${CY + 320}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.5} />
      </svg>
    </div>
  );
};
