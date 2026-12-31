import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, useVideoConfig} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bima Sakti zarah canvas mengalir di atas padang garam bercermin; khemah kecil bercahaya. */
const HOR = 700;
const R = mulberry32(101);
const g = () => (R() + R() + R() - 1.5) / 1.5;
const COL = ['255,255,255', '170,200,255', '255,190,150', '255,120,200', '150,130,255', '120,230,255'];
const BAND = Array.from({length: 7000}, () => ({u: R(), v: g() * (0.5 + R() * 0.8), s: 0.7 + R() ** 5 * 2.4, c: Math.floor(R() * 6), o: 0.15 + R() * 0.6, p: R(), k: 1 + Math.floor(R() * 3)}));
const FAR = Array.from({length: 520}, () => ({x: R() * W, y: R() * HOR, s: 0.5 + R() ** 4 * 2.2, p: R(), k: 1 + Math.floor(R() * 3)}));
const NEB = Array.from({length: 56}, () => ({u: R(), v: g() * 0.5, r: 70 + R() * 170, c: ['110,80,230', '230,70,160', '60,130,230', '255,150,90'][Math.floor(R() * 4)], o: 0.05 + R() * 0.09}));
const DARK = Array.from({length: 46}, () => ({u: R(), v: g() * 0.16 + 0.03, r: 26 + R() * 70, o: 0.18 + R() * 0.22}));
const CRACK = Array.from({length: 26}, (_, i) => ({y: HOR + 6 + (i / 26) ** 2 * 380, a: R(), b: R()}));

export const M261MilkyWaySalt: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), {width} = useVideoConfig();
  const S = 2 * (width / W);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d')!;
    c.setTransform(S, 0, 0, S, 0, 0);
    const sky = c.createLinearGradient(0, 0, 0, HOR); sky.addColorStop(0, '#040718'); sky.addColorStop(0.6, '#0d1b47'); sky.addColorStop(0.92, '#2b4a86'); sky.addColorStop(1, '#5d7fae');
    c.globalCompositeOperation = 'source-over'; c.fillStyle = sky; c.fillRect(0, 0, W, HOR);
    // paksi jalur: dari kiri bawah melengkung ke kanan atas; aliran satu panjang penuh
    const at = (u: number, v: number): [number, number, number] => { const x = 420 + 1560 * u, y = 790 - 1010 * u + 170 * Math.sin(Math.PI * u), w = 90 + 150 * Math.sin(Math.PI * Math.min(1, u * 1.1)); return [x + v * w * 0.72, y + v * w * 0.8, Math.min(1, u * 9, (1 - u) * 9)]; };
    const blob = (x: number, y: number, r: number, rgb: string, o: number) => { const q = c.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rgb},${o})`); q.addColorStop(1, `rgba(${rgb},0)`); c.fillStyle = q; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
    c.save(); c.beginPath(); c.rect(0, 0, W, HOR); c.clip();
    c.globalCompositeOperation = 'lighter';
    for (const s of FAR) { c.fillStyle = `rgba(220,232,255,${0.45 + 0.4 * wave(t, s.k, s.p)})`; c.beginPath(); c.arc(s.x, s.y, s.s, 0, TAU); c.fill(); }
    for (const n of NEB) { const [x, y, f] = at((n.u + t) % 1, n.v); blob(x, y, n.r, n.c, n.o * f * 1.5); }
    c.globalCompositeOperation = 'source-over';
    for (const d of DARK) { const [x, y, f] = at((d.u + t) % 1, d.v); blob(x, y, d.r, '8,8,30', d.o * f); }
    c.globalCompositeOperation = 'lighter';
    for (const s of BAND) { const [x, y, f] = at((s.u + t) % 1, s.v); c.fillStyle = `rgba(${COL[s.c]},${s.o * f * (0.75 + 0.25 * wave(t, s.k, s.p))})`; c.fillRect(x - s.s / 2, y - s.s / 2, s.s, s.s); if (s.s > 2.85) blob(x, y, s.s * 4.5, COL[s.c], 0.3 * f); }
    c.restore(); c.globalCompositeOperation = 'source-over';
    // gunung
    c.fillStyle = '#0c1636'; c.beginPath(); c.moveTo(0, HOR); for (let x = 0; x <= W; x += 16) c.lineTo(x, HOR - 26 - 30 * Math.abs(Math.sin(x / 170 + 1)) - 18 * Math.abs(Math.sin(x / 61)) - 34 * Math.exp(-(((x - 1650) / 220) ** 2))); c.lineTo(W, HOR); c.fill();
    // pantulan berjalur
    for (let y = 0; y < H - HOR; y += 3) { const sx = wave(t, 2, y / 46) * (0.6 + y * 0.016) + wave(t, 3, -y / 21) * (0.3 + y * 0.008); const sy = HOR - y * 1.35 - 4; if (sy > 0) c.drawImage(ref.current!, 0, sy * S, W * S, 4 * S, sx, HOR + y, W, 3.4); }
    const w = c.createLinearGradient(0, HOR, 0, H); w.addColorStop(0, 'rgba(150,190,235,0.30)'); w.addColorStop(0.25, 'rgba(20,40,95,0.28)'); w.addColorStop(1, 'rgba(3,6,22,0.72)'); c.fillStyle = w; c.fillRect(0, HOR, W, H - HOR);
    // retakan garam heksagon berperspektif
    c.lineWidth = 1.4;
    for (const [i, q] of CRACK.entries()) { const n = CRACK[i + 1]; if (!n) break; const cell = 14 + (q.y - HOR) * 0.62, o = Math.min(0.32, 0.06 + (q.y - HOR) / 1100); c.strokeStyle = `rgba(200,225,255,${o})`; c.beginPath(); let k = 0; for (let x = -cell + (i % 2) * cell * 0.5; x < W + cell; x += cell / 2, k++) { const y = q.y + (k % 2 ? 0.22 : -0.22) * (n.y - q.y); k ? c.lineTo(x, y) : c.moveTo(x, y); if (k % 2 && i % 2 === 0 || !(k % 2) && i % 2) { c.lineTo(x, n.y - 0.22 * (n.y - q.y)); c.moveTo(x, y); } } c.stroke(); }
  }, [t, S]);
  const gl = 0.85 + 0.1 * wave(t, 3) + 0.05 * wave(t, 7, 0.4);
  const Tent = (
    <g><circle cy={-40} r={210} fill="url(#lg)" opacity={gl} /><path d="M-132 0C-90 -26 -46 -76 0 -138C46 -76 90 -26 132 0Z" fill="url(#tn)" /><path d="M0 -138C46 -76 90 -26 132 0H40C30 -50 14 -96 0 -138Z" fill="#8a2f3c" opacity={0.75} /><path d="M-34 0C-28 -44 -12 -84 0 -110C10 -84 22 -44 26 0Z" fill="#ffeab0" opacity={gl} />
      <path d="M-132 0L-176 6M132 0L176 6M0 -138V-162" stroke="#1b1030" strokeWidth={4} /><path d="M8 -186A14 14 0 1 0 8 -162A11 11 0 1 1 8 -186Z" fill="#ffdf9a" />
      <path d="M-96 -20Q-60 -50 -36 -78M96 -20Q66 -46 46 -70" stroke="#ffd98a" strokeWidth={3} fill="none" /></g>);
  return (
    <AbsoluteFill style={{background: '#040718'}}>
      <canvas ref={ref} width={W * S} height={H * S} style={{width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="lg"><stop offset="0" stopColor="#ffb75e" stopOpacity="0.6" /><stop offset="1" stopColor="#ffb75e" stopOpacity="0" /></radialGradient><linearGradient id="tn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c4473f" /><stop offset="1" stopColor="#ffb06a" /></linearGradient></defs>
        <g transform={`translate(560 730) scale(1 -0.75) skewX(${wave(t, 2) * 2})`} opacity={0.35}>{Tent}</g><ellipse cx={560} cy={732} rx={190} ry={9} fill="#040718" opacity={0.7} /><g transform="translate(560 728)">{Tent}</g>
      </svg>
    </AbsoluteFill>
  );
};
