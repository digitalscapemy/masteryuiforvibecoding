import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Top-down: rotor emparan logam, 12 tiub jingga berputar, kilauan konik tetap pada logam (tidak ikut berputar). */
const CX = 650, CY = 540;
const wedge = (R: number, a: number, b: number) => `M0 0L${Math.cos(a) * R} ${Math.sin(a) * R}A${R} ${R} 0 0 1 ${Math.cos(b) * R} ${Math.sin(b) * R}Z`;
const N = 72, sheen = (a: number) => { const s = Math.max(0, Math.cos((a - 0.9) * 2)) ** 5 + 0.45 * Math.max(0, Math.cos((a - 2.1) * 3)) ** 8; return s; };

export const D359RotorSpin: React.FC = () => {
  const t = useT(), a = t * 360 * 3;
  const metal = (R: number, lo: number, hi: number) => Array.from({length: N}, (_, i) => { const q = (i / N) * TAU, v = Math.round(lo + (hi - lo) * Math.min(1, sheen(q))); return <path key={i} d={wedge(R, q - 0.004, q + TAU / N + 0.004)} fill={`rgb(${v},${v + 4},${v + 9})`} />; });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eceff1" /><stop offset="1" stopColor="#b3bcc3" /></linearGradient><radialGradient id="bw"><stop offset="0.6" stopColor="#20262b" /><stop offset="0.9" stopColor="#3a434a" /><stop offset="1" stopColor="#12161a" /></radialGradient><radialGradient id="sh"><stop offset="0.75" stopColor="#1b2329" stopOpacity="0.55" /><stop offset="1" stopColor="#1b2329" stopOpacity="0" /></radialGradient><radialGradient id="cp" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd0a3" /><stop offset="0.5" stopColor="#ff8a3c" /><stop offset="1" stopColor="#b84c12" /></radialGradient><linearGradient id="gl" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.45" /><stop offset="0.4" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#a)" />
      <circle cx={CX + 24} cy={CY + 34} r={590} fill="url(#sh)" /><circle cx={CX} cy={CY} r={520} fill="#d3dade" /><circle cx={CX - 4} cy={CY - 6} r={512} fill="#f7f9fa" /><circle cx={CX} cy={CY} r={480} fill="url(#bw)" />
      <circle cx={CX} cy={CY} r={468} fill="none" stroke="#5b666e" strokeWidth={4} />
      <g transform={`translate(${CX} ${CY})`}>
        {/* jejak kabur gerakan */}
        {[0.05, 0.1, 0.15].map((o, i) => <g key={i} transform={`rotate(${a - 7 - i * 6})`} opacity={0.24 - i * 0.07}>{Array.from({length: 12}, (_, k) => <circle key={k} cy={-318} r={44} transform={`rotate(${k * 30})`} fill="#ff8a3c" />)}</g>)}
        <circle cx={10} cy={16} r={412} fill="#0a0d10" opacity={0.6} />{metal(404, 118, 250)}<circle r={404} fill="none" stroke="#eef2f4" strokeWidth={4} /><circle r={236} fill="none" stroke="#5b666e" strokeWidth={5} opacity={0.6} />
        <g transform={`rotate(${a})`}>{Array.from({length: 12}, (_, k) => <g key={k} transform={`rotate(${k * 30}) translate(0 -318)`}><circle r={60} fill="#2a3238" /><circle r={52} fill="#0d1114" /><circle r={45} fill="#dfe9ee" /></g>)}{Array.from({length: 12}, (_, k) => <path key={k} d="M0 -250V-190" transform={`rotate(${k * 30 + 15})`} stroke="#5b666e" strokeWidth={14} strokeLinecap="round" />)}</g>
        {/* penutup tiub: cahaya kekal dari kiri atas */}
        {Array.from({length: 12}, (_, k) => { const q = ((k * 30 + a - 90) * Math.PI) / 180, x = Math.cos(q) * 318, y = Math.sin(q) * 318; return <g key={k} transform={`translate(${x} ${y})`}><circle r={41} fill={k % 6 === 0 ? '#2f9fb0' : 'url(#cp)'} /><circle r={27} fill="none" stroke={k % 6 === 0 ? '#1d6a78' : '#c25a1a'} strokeWidth={4} /><ellipse cx={-13} cy={-15} rx={13} ry={8} fill="#fff" opacity={0.75} transform="rotate(-40 -13 -15)" /></g>; })}
        <circle cx={6} cy={10} r={166} fill="#1b2329" opacity={0.45} />{metal(158, 150, 255)}<circle r={158} fill="none" stroke="#fff" strokeWidth={4} /><circle r={96} fill="#3a434a" />{metal(88, 90, 230)}
        <g transform={`rotate(${a})`}>{Array.from({length: 6}, (_, k) => <circle key={k} cy={-124} r={11} transform={`rotate(${k * 60})`} fill="#2a3238" />)}<path d="M-46 0H46" stroke="#20262b" strokeWidth={20} strokeLinecap="round" /></g>
        <path d="M-470 -60A474 474 0 0 1 60 -470L30 -404A404 404 0 0 0 -400 -50Z" fill="url(#gl)" />
      </g>
      {/* panel kawalan kanan */}
      <g transform="translate(1530 800)"><rect x={-230} y={-120} width={520} height={240} rx={40} fill="#f7f9fa" /><rect x={-230} y={-120} width={520} height={240} rx={40} fill="none" stroke="#c3ccd2" strokeWidth={5} /><rect x={-196} y={-84} width={250} height={168} rx={20} fill="#20262b" />{Array.from({length: 11}, (_, i) => <rect key={i} x={-178 + i * 20} y={64 - (26 + i * 9 + 14 * wave(t, 3, i * 0.12))} width={12} height={26 + i * 9 + 14 * wave(t, 3, i * 0.12)} rx={4} fill={i > 7 ? '#ff8a3c' : '#7fd6c9'} />)}<circle cx={166} r={76} fill="#dfe5e9" /><circle cx={164} cy={-3} r={66} fill="#fff" /><g transform={`translate(164 -3) rotate(${50 + 30 * wave(t, 1)})`}><path d="M0 -56V-32" stroke="#ff8a3c" strokeWidth={12} strokeLinecap="round" /></g></g>
    </svg>
  );
};
