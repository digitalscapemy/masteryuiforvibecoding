import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';
import {rgba, Cv, Svg, clamp, mod, sprite} from './kit0104';
/** Editorial minimal: pisau dan garpu sebagai jarum jam atas pinggan, marmar hijau. */
const marble = () => sprite('mb35', W, H, (c) => { c.fillStyle = '#0f3d30'; c.fillRect(0, 0, W, H); const r = mulberry32(35); for (let i = 0; i < 60; i++) { const X = r() * W, Y = r() * H, g = c.createRadialGradient(X, Y, 0, X, Y, 260); g.addColorStop(0, r() > 0.5 ? 'rgba(40,110,84,.35)' : 'rgba(3,24,18,.4)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); } for (let i = 0; i < 26; i++) { let x = r() * W * 1.2 - 200, y = -20; const s = 0.4 + r() * 1.1; c.strokeStyle = `rgba(${i % 5 ? '214,240,224' : '226,184,104'},${0.07 + r() * 0.3})`; c.lineWidth = 0.8 + r() * r() * 7; c.beginPath(); c.moveTo(x, y); while (y < H + 20) { x += s * 26 + (r() - 0.5) * 60; y += 18 + r() * 22; c.lineTo(x, y); } c.stroke(); } });
export const N0035CutleryClock: React.FC = () => {
  const t = useT(), s = mod(t) * 20, n = Math.floor(s), e = clamp((s - n) / 0.3), k = n + e + 0.22 * Math.sin(e * Math.PI) * (1 - e), ma = k * 18, cx = 1240;
  return (
    <AbsoluteFill>
      <Cv draw={(c) => c.drawImage(marble(), 0, 0, W, H)} res={2} />
      <Svg>
        <defs><radialGradient id="pw" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.75" stopColor="#f1eee6" /><stop offset="1" stopColor="#cbc6b8" /></radialGradient><linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff2c0" /><stop offset="0.45" stopColor="#d9a845" /><stop offset="1" stopColor="#8a5a12" /></linearGradient><linearGradient id="gv" x1="0" x2="1"><stop offset="0" stopColor="#8a5a12" /><stop offset="0.4" stopColor="#ffe9a6" /><stop offset="1" stopColor="#a87420" /></linearGradient></defs>
        <circle cx={cx + 46} cy={596} r={448} fill="#03140f" opacity={0.35} /><circle cx={cx + 24} cy={566} r={446} fill="#03140f" opacity={0.4} />
        <circle cx={cx} cy={540} r={446} fill="url(#pw)" /><circle cx={cx} cy={540} r={436} fill="none" stroke="url(#gd)" strokeWidth={9} /><circle cx={cx} cy={540} r={306} fill="#00000010" /><circle cx={cx} cy={544} r={302} fill="url(#pw)" />
        {Array.from({length: 12}, (_, i) => <rect key={i} x={-5} y={-404} width={i % 3 ? 7 : 12} height={i % 3 ? 30 : 56} rx={4} fill="url(#gv)" transform={`translate(${cx} 540) rotate(${i * 30})`} />)}
        {[0, 1].map((sh) => <g key={sh} transform={sh ? '' : 'translate(18 26)'} opacity={sh ? 1 : 0.22}>
          <g transform={`translate(${cx} 540) rotate(${-30 + 2 * wave(t, 1)})`} fill={sh ? 'url(#gv)' : '#1c1408'}><path d="M-13 70Q0 92 13 70L8 -60L-8 -60Z" /><path d="M-34 -236L-34 -130Q-34 -70 -8 -56L8 -56Q34 -70 34 -130L34 -236Q34 -244 28 -244Q22 -244 22 -236L21 -150Q16 -142 13 -150L8 -240Q0 -250 -8 -240L-13 -150Q-16 -142 -21 -150L-22 -236Q-22 -244 -28 -244Q-34 -244 -34 -236Z" /></g>
          <g transform={`translate(${cx} 540) rotate(${ma})`} fill={sh ? 'url(#gv)' : '#1c1408'}><path d="M-12 96Q0 116 12 96L9 -90L-9 -90Z" /><path d="M-9 -84L-9 -330Q-6 -366 8 -366Q30 -330 26 -190Q24 -110 9 -84Z" /></g></g>)}
        <circle cx={cx} cy={540} r={22} fill="url(#gd)" /><circle cx={cx} cy={540} r={8} fill="#6b430c" />
        {Array.from({length: 26}, (_, i) => { const x = 90 + ((i * 167) % 620), y = 70 + ((i * 283) % 940), a = Math.max(0, wave(t, 1 + (i % 2), i * 0.19)); return <path key={i} d="M0 -12L3 -3L12 0L3 3L0 12L-3 3L-12 0L-3 -3Z" fill="#f0cf86" transform={`translate(${x} ${y}) rotate(${i * 30}) scale(${0.5 + (i % 3) * 0.5})`} opacity={0.15 + 0.75 * a} />; })}
      </Svg>
    </AbsoluteFill>
  );
};
