import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Zarah canvas: serbuk oren mengalir dari sachet ke dalam bekas air gelap dan berpusar menjadi awan bercahaya. */
const r = mulberry32(281);
const N = 5200;
const P = Array.from({length: N}, () => ({p: r(), a: r() * TAU, q: r(), z: r(), k: 1 + Math.floor(r() * 2), s: 0.8 + r() * 1.9, h: r()}));
const ST = Array.from({length: 520}, () => ({p: r(), x: (r() - 0.5), k: 3 + Math.floor(r() * 3), s: 1.3 + r() * 2.8, h: r()}));
const PUF = Array.from({length: 60}, () => ({p: r(), a: r() * TAU, q: r(), h: r()}));
export const D281SachetPowder: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  const CX = 680, WY = 430;
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d', {willReadFrequently: true})!;
    g.setTransform(2, 0, 0, 2, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const bg = g.createRadialGradient(CX, 640, 60, CX, 600, 1350); bg.addColorStop(0, '#1b4b86'); bg.addColorStop(0.45, '#0c2a56'); bg.addColorStop(1, '#040d22'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const top = g.createLinearGradient(0, 0, 0, WY); top.addColorStop(0, '#0b1730'); top.addColorStop(1, '#13294f'); g.fillStyle = top; g.fillRect(0, 0, W, WY);
    // sinar dari atas dalam air
    for (let i = 0; i < 6; i++) {const x = 200 + i * 230 + Math.sin(TAU * (t + i * 0.17)) * 40, q = g.createLinearGradient(0, WY, 0, H); q.addColorStop(0, 'rgba(150,205,255,0.16)'); q.addColorStop(1, 'rgba(150,205,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, WY); g.lineTo(x + 90, WY); g.lineTo(x - 60, H); g.lineTo(x - 260, H); g.fill();}
    // kedudukan awan: turun, mengembang, berpusar
    const pos = (u: number, a: number, q: number, z: number): [number, number] => {
      const dn = 1 - (1 - u) ** 1.7, R = (24 + u ** 0.8 * 330) * Math.sqrt(q), sw = a + u * 4.4 + Math.sin(TAU * t + a) * 0.3, y = WY + 18 + dn * 470 - Math.sin(u * Math.PI) * 40 * z;
      return [CX + Math.cos(sw) * R * (1 + 0.24 * Math.sin(3 * sw + TAU * (t + z))) + Math.sin(u * 7 + z * 3 - TAU * t) * 26 * u, y + Math.sin(sw) * R * 0.42 + Math.sin(sw * 2 - TAU * t) * 24 * u];
    };
    for (const p of PUF) {const u = (t + p.p) % 1, [x, y] = pos(u, p.a, p.q, p.h), R = 50 + u * 170, o = Math.sin(u * Math.PI) ** 0.8 * 0.2 * (1 - u * 0.4), q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(255,${Math.round(120 + p.h * 70)},30,${o})`); q.addColorStop(1, 'rgba(255,110,20,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2);}
    for (const p of P) {const u = (t * p.k + p.p) % 1, [x, y] = pos(u, p.a, p.q, p.z); if (y < WY) continue; const o = Math.min(1, u * 9) * (1 - u) ** 0.9, l = 0.55 + p.h * 0.6 - u * 0.12; g.fillStyle = `rgba(${Math.min(255, 262 * l + 60) | 0},${Math.min(255, 150 * l + p.h * 50) | 0},${Math.min(255, 40 * l + p.h * 60) | 0},${o})`; const s = p.s * (1 + p.z * 0.5); g.fillRect(x - s / 2, y - s / 2, s, s);}
    // aliran dari sachet
    for (const s of ST) {const u = (t * s.k + s.p) % 1, v = u * u * 0.6 + u * 0.4, y = 214 + v * (WY - 206), w = 24 - 9 * u, x = CX + s.x * w * 2 + Math.sin(u * 5 + s.h * 6) * 2; g.fillStyle = `rgb(255,${(150 + s.h * 80) | 0},${(50 + s.h * 70) | 0})`; g.beginPath(); g.arc(x, y, s.s, 0, TAU); g.fill();}
    // permukaan air
    const sf = g.createLinearGradient(0, WY - 22, 0, WY + 26); sf.addColorStop(0, 'rgba(120,190,255,0)'); sf.addColorStop(0.5, 'rgba(175,220,255,0.55)'); sf.addColorStop(1, 'rgba(90,150,230,0)'); g.fillStyle = sf; g.fillRect(0, WY - 22, W, 48);
    g.beginPath(); for (let x = 0; x <= W; x += 16) {const d = Math.abs(x - CX), y = WY + Math.sin(d / 34 - TAU * 5 * t) * 6 * Math.exp(-d / 320) + Math.sin(x / 190 + TAU * t) * 2.5; if (x) g.lineTo(x, y); else g.moveTo(x, y);} g.strokeStyle = 'rgba(214,238,255,0.9)'; g.lineWidth = 3.5; g.stroke();
    for (let i = 0; i < 4; i++) {const u = (t * 5 + i / 4) % 1; g.strokeStyle = `rgba(214,238,255,${0.65 * (1 - u)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(CX, WY + 2, 26 + u * 260, 3 + u * 15, 0, 0, TAU); g.stroke();}
    const v = g.createLinearGradient(W * 0.55, 0, W, 0); v.addColorStop(0, 'rgba(4,10,26,0)'); v.addColorStop(1, 'rgba(4,10,26,0.6)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  });
  const j = Math.sin(TAU * 6 * t) * 1.6;
  return (
    <AbsoluteFill style={{background: '#040d22'}}>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="fo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8b98a8" /><stop offset="0.25" stopColor="#ffffff" /><stop offset="0.6" stopColor="#dfe6ee" /><stop offset="1" stopColor="#7b8898" /></linearGradient><linearGradient id="bn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c95300" /><stop offset="0.3" stopColor="#ffa040" /><stop offset="1" stopColor="#d96400" /></linearGradient></defs>
        <g transform={`translate(${CX + 14} 150) rotate(${157 + j})`}>
          <path d="M-46 -72L-128 -6V330H128V-6L58 -72L44 -56L30 -70L14 -54L-4 -70L-20 -56L-34 -70Z" fill="url(#fo)" /><path d="M-128 60H128V250H-128Z" fill="url(#bn)" /><circle cy={155} r={62} fill="#fff" /><path d="M0 118C20 142 32 156 32 174A32 32 0 0 1 -32 174C-32 156 -20 142 0 118Z" fill="#ff8a1c" /><path d="M-104 4V320" stroke="#fff" strokeWidth={11} opacity={0.6} strokeLinecap="round" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-118 + i * 19.6} 306V330`} stroke="#7b8898" strokeWidth={5} opacity={0.6} />)}
          <path d="M-46 -72L-34 -70L-20 -56L-4 -70L14 -54L30 -70L44 -56L58 -72L40 -50Q6 -36 -34 -50Z" fill="#c95300" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
