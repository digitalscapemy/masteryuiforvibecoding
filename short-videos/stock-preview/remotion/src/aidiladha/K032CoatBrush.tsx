import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Berus kayu menyisir bulu kambing karamel: helaian kusut menjadi licin berkilat di belakang berus. */
/** Canvas deterministik: dilukis semula setiap frame, resolusi q kali ganda untuk 4K. */
const Cv: React.FC<{draw: (c: CanvasRenderingContext2D) => void; w?: number; h?: number; q?: number; style?: React.CSSProperties}> = ({draw, w = W, h = H, q = 2, style}) => {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, w, h); draw(c); });
  return <canvas ref={ref} width={w * q} height={h * q} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
type Hr = {x: number; y: number; l: number; a: number; h: number; s: number; b: number; w: number; p: number};
const HR: Hr[] = (() => { const r = mulberry32(12), o: Hr[] = [], rows = 62, cols = 128; for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = ((i + r()) / cols) * 2080 - 110, y = ((j + r()) / rows) * 1240 - 110; o.push({x, y, l: 44 + r() * 42, a: (r() - 0.5) * 1.5, h: 22 + r() * 9, s: 52 + r() * 18, b: r(), w: 2.4 + r() * 2.6, p: r()}); } return o; })();
const back = (x: number) => 250 + 26 * Math.sin(x / 300 + 0.6) - Math.max(0, x - 1420) ** 1.55 / 26 + Math.max(0, 260 - x) ** 1.6 / 30;
const BX = (t: number) => 1000 + 700 * -Math.cos(TAU * t), up = (t: number) => Math.max(0, -Math.sin(TAU * t)); // ke kanan: sikat; balik: terangkat
export const K032CoatBrush: React.FC = () => {
  const t = useT(), bx = BX(t), lift = Math.min(1, up(t) * 2.6), by = 560 - lift * 150 + wave(t, 1) * 0, going = Math.sin(TAU * t) > 0;
  const draw = (c: CanvasRenderingContext2D) => {
    const bg = c.createLinearGradient(0, 0, W, 600); bg.addColorStop(0, '#fdf0d8'); bg.addColorStop(1, '#f3cf9c'); c.fillStyle = bg; c.fillRect(0, 0, W, H); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, back(x) + 10); c.lineTo(W, H); c.closePath(); c.fillStyle = '#6b3a18'; c.fill(); c.lineCap = 'round';
    for (const q of HR) {
      if (q.y < back(q.x)) continue;
      const white = Math.hypot((q.x - 330) / 330, (q.y - 1010) / 300) + 0.12 * Math.sin(q.x / 60) < 1 || Math.hypot((q.x - 1500) / 210, (q.y - 1000) / 230) + 0.1 * Math.sin(q.y / 40) < 1, edge = Math.max(0, 1 - (q.y - back(q.x)) / 70);
      const inBand = Math.exp(-(((q.y - 590) / 240) ** 6)); // jalur yang dilalui berus
      // licin 0..1: disisir ketika berus lalu; perlahan-lahan kusut semula semasa berus pulang
      const pass = Math.acos(Math.max(-1, Math.min(1, -(q.x - 1000) / 700))) / TAU; let s = 0; const age = (t - pass + 1) % 1; if (age < 0.62) s = 1; else s = 1 - (age - 0.62) / 0.38; if (age < 0.012) s = age / 0.012; s = s * s * (3 - 2 * s) * inBand;
      const near = going && lift < 0.2 ? Math.exp(-(((q.x - bx - 90) / 90) ** 2)) * inBand : 0;
      const wind = wave(t, 2, -q.x / 1500 + q.p * 0.1) * 0.09, a = 0.42 + q.a * (1 - s * 0.88) + wind - near * 0.7, sheen = Math.exp(-((((q.x * 0.5 + q.y * 0.9) / 1500 - t * 1 + 3) % 1 - 0.5) ** 2) / 0.006) * s;
      const wv = Math.sin(q.x / 95 + q.y / 60) * 0.5 + 0.5, L = 22 + q.b * 24 + s * (10 + wv * 14) + sheen * 26 + (white ? 46 : 0) + edge * 20;
      const l = q.l * (1 + s * 0.35), x2 = q.x + Math.cos(a) * l, y2 = q.y + Math.sin(a) * l; c.strokeStyle = `hsl(${q.h + 6} ${white ? 40 : q.s}% ${Math.min(95, L)}%)`; c.lineWidth = q.w; c.beginPath(); c.moveTo(q.x, q.y); c.quadraticCurveTo(q.x + Math.cos(a - 0.5 * (1 - s * 0.6)) * l * 0.55, q.y + Math.sin(a - 0.5 * (1 - s * 0.6)) * l * 0.55, x2, y2); c.stroke();
    }
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,214,150,.0)'); g.addColorStop(0.4, 'rgba(255,214,150,0)'); g.addColorStop(1, 'rgba(48,20,6,.45)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  };
  return (
    <AbsoluteFill>
      <Cv draw={draw} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0d6" /><stop offset=".45" stopColor="#e3b981" /><stop offset="1" stopColor="#a8743e" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#2a1004" stopOpacity=".7" /><stop offset="1" stopColor="#2a1004" stopOpacity="0" /></radialGradient></defs>
        <ellipse cx={bx + 20 + lift * 60} cy={680 + lift * 60} rx={250 - lift * 20} ry={(96 - lift * 26)} fill="url(#sh)" opacity={1 - lift * 0.45} />
        <g transform={`translate(${bx} ${by}) rotate(${-14 - lift * 9})`}>
          {[0, 1, 2].map((z) => Array.from({length: 30}, (_, i) => { const x = -192 + i * 13.2 + z * 4, bend = going && lift < 0.3 ? -22 : 6; return <path key={z + '-' + i} d={`M${x} ${30 + z * 14}q${bend * 0.3} 40 ${bend} ${78 - z * 6}`} stroke={['#5a3216', '#7a4a24', '#a8743e'][z]} strokeWidth={5} fill="none" strokeLinecap="round" />; }))}
          <path d="M-214 -26C-214 -72 -150 -86 0 -86S214 -72 214 -26V22C214 54 160 62 0 62S-214 54 -214 22Z" fill="#7a4a24" /><path d="M-214 -34C-214 -84 -150 -100 0 -100S214 -84 214 -34S150 30 0 30S-214 16 -214 -34Z" fill="url(#wd)" />
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-190 + i * 14} ${-50 + i * 17}C-80 ${-74 + i * 20} 80 ${-70 + i * 21} ${188 - i * 14} ${-46 + i * 16}`} stroke="#b98048" strokeWidth={3} fill="none" opacity={0.6} />)}
          <path d="M-150 -14C-150 -120 150 -120 150 -14" stroke="#3a2012" strokeWidth={40} fill="none" opacity={0.3} transform="translate(8 16)" /><path d="M-150 -22C-150 -150 150 -150 150 -22" stroke="#c9512f" strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M-150 -30C-150 -160 150 -160 150 -30" stroke="#ef8a5e" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M-137 -22C-137 -130 137 -130 137 -22" stroke="#fff0d6" strokeWidth={3} strokeDasharray="10 9" fill="none" opacity={0.8} />
          {[-150, 150].map((x) => <circle key={x} cx={x} cy={-14} r={10} fill="#e9c98f" stroke="#8a5a2e" strokeWidth={3} />)}
        </g>
        {Array.from({length: 26}, (_, i) => { const u = (t * 2 + i * 0.618) % 1, k = 1 - lift; return <path key={i} d={`M${bx - 120 - u * 190 + (i % 5) * 40} ${540 - u * 230 + ((i * 53) % 160)}q9 -10 20 -4`} stroke="#ffe2b0" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.7 * k} />; })}
      </svg>
    </AbsoluteFill>
  );
};
