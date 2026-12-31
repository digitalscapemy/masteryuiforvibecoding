import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kambing origami oren: faset menangkap cahaya, kepala dan badan melipat perlahan, burung kertas melintas. */
type Q = [number, number];
const pts = (p: Q[]) => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const tone = (k: number) => { const a = [122, 46, 18], b = [240, 116, 40], c = [255, 196, 120]; const m = (u: number[], v: number[], q: number) => u.map((x, i) => Math.round(x + (v[i] - x) * q)); return `rgb(${(k < 0.5 ? m(a, b, k * 2) : m(b, c, k * 2 - 1)).join(',')})`; };
const cream = (k: number) => `rgb(${[196 + 58 * k, 180 + 66 * k, 158 + 72 * k].map(Math.round).join(',')})`;
export const K027OrigamiGoat: React.FC = () => {
  const t = useT(), u = wave(t, 1), v = wave(t, 2), bow = wave(t, 2, 0.1) * 12;
  const F: React.FC<{p: Q[]; k: number; ph?: number; w?: boolean}> = ({p, k, ph = 0, w}) => { const q = Math.max(0.03, Math.min(1, k + 0.13 * wave(t, 1, ph) + 0.05 * wave(t, 2, ph * 2))); const f = w ? cream(q) : tone(q); return <polygon points={pts(p)} fill={f} stroke={f} strokeWidth={1.2} strokeLinejoin="round" />; };
  // titik utama; badan mengembang sedikit bila "bernafas"
  const rump: Q = [470, 520 - v * 5], back: Q = [700, 480 - v * 9], with_: Q = [900, 450 - v * 6], bel1: Q = [560, 700 + v * 7], bel2: Q = [860, 720 + v * 7], ch: Q = [1000, 620 + v * 3];
  const nk: Q = [1040 + bow * 0.5, 300 + bow], hd: Q = [1130 + bow, 250 + bow * 1.6], ns: Q = [1300 + bow * 1.2, 380 + bow * 2.6], jw: Q = [1130 + bow, 400 + bow * 2];
  const h = (x: number, y: number): Q => [hd[0] + x, hd[1] + y];
  const leg = (x: number, y: number, fx: number, k: number, d: number) => <g><F p={[[x - 48, y], [x + 8, y - 20], [fx + 6, 958], [fx - 18, 958]]} k={k} ph={d} /><F p={[[x + 8, y - 20], [x + 52, y], [fx + 26, 958], [fx + 6, 958]]} k={k - 0.26} ph={d + 0.2} /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1f3f4" /><stop offset="1" stopColor="#c9d1d6" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe5e8" /><stop offset="1" stopColor="#b5c0c6" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#3d4a52" stopOpacity=".55" /><stop offset="1" stopColor="#3d4a52" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bukit kertas berlipat */}
        {Array.from({length: 11}, (_, i) => { const r = mulberry32(i + 5), x = -100 + i * 200, y = 560 + r() * 130, k = 0.5 + 0.5 * wave(t, 1, i * 0.13); return <g key={i}><polygon points={pts([[x - 190, 800], [x, y], [x + 30, 800]])} fill={`rgb(${[214, 222, 227].map((c) => Math.round(c + k * 16)).join(',')})`} /><polygon points={pts([[x, y], [x + 210, 800], [x + 30, 800]])} fill={`rgb(${[182, 194, 201].map((c) => Math.round(c + k * 12)).join(',')})`} /></g>; })}
        <rect y={795} width={W} height={285} fill="url(#fl)" /><path d="M0 795L700 1080M1920 795L1340 1080M960 795L1000 1080" stroke="#fff" strokeWidth={3} opacity={0.5} />
        <circle cx={300} cy={230} r={92} fill="#fff" opacity={0.75} /><polygon points={pts(Array.from({length: 8}, (_, i): Q => [300 + Math.cos((i / 8) * TAU + t * TAU / 8) * 118, 230 + Math.sin((i / 8) * TAU + t * TAU / 8) * 118]))} fill="none" stroke="#fff" strokeWidth={6} />
        <ellipse cx={790} cy={966} rx={520} ry={44} fill="url(#sh)" />
        <g>
          {leg(640, 660, 660, 0.24, 0.3)}{leg(958, 640, 962, 0.26, 0.5)}
          <F p={[rump, [400, 440 + v * 16], [372, 330 + v * 26], [448, 420 + v * 10]]} k={0.75} ph={0.1} w /><F p={[rump, [448, 420 + v * 10], [372, 330 + v * 26], [512, 470]]} k={0.4} ph={0.3} w />
          <F p={[rump, back, bel1]} k={0.66} ph={0} /><F p={[rump, bel1, [476, 640]]} k={0.34} ph={0.2} /><F p={[back, bel2, bel1]} k={0.46} ph={0.35} /><F p={[back, with_, bel2]} k={0.74} ph={0.15} /><F p={[with_, ch, bel2]} k={0.42} ph={0.5} />
          <F p={[with_, nk, ch]} k={0.84} ph={0.25} /><F p={[nk, jw, ch]} k={0.52} ph={0.6} />
          {leg(540, 640, 520, 0.62, 0.1)}{leg(890, 650, 880, 0.68, 0.4)}
          {/* tanduk */}
          <F p={[h(-40, 20), h(-14, -14), h(-120 - u * 6, -168), h(-150 - u * 6, -150)]} k={0.3} ph={0.7} w /><F p={[h(-120 - u * 6, -168), h(-150 - u * 6, -150), h(-268 - u * 9, -188)]} k={0.55} ph={0.8} w />
          <F p={[h(-6, 6), h(32, -4), h(-52 - u * 6, -176), h(-82 - u * 6, -160)]} k={0.8} ph={0.2} w /><F p={[h(-52 - u * 6, -176), h(-82 - u * 6, -160), h(-196 - u * 9, -222)]} k={1} ph={0.3} w />
          {/* kepala */}
          <F p={[nk, hd, jw]} k={0.7} ph={0.45} /><F p={[hd, ns, jw]} k={0.92} ph={0.1} /><F p={[hd, [ns[0] - 30, ns[1] - 58], ns]} k={0.62} ph={0.65} /><F p={[jw, ns, [ns[0] - 46, ns[1] + 48]]} k={0.36} ph={0.8} />
          <F p={[[ns[0] - 74, ns[1] + 38], [ns[0] - 40, ns[1] + 44], [ns[0] - 78 + v * 10, ns[1] + 156]]} k={0.9} ph={0.5} w /><F p={[[ns[0] - 74, ns[1] + 38], [ns[0] - 96, ns[1] + 28], [ns[0] - 78 + v * 10, ns[1] + 156]]} k={0.45} ph={0.7} w />
          <F p={[h(-20, 40), h(-130, 56 + v * 14), h(-206, 112 + v * 30), h(-84, 104)]} k={0.5} ph={0.33} /><F p={[h(-20, 40), h(-130, 56 + v * 14), h(-206, 112 + v * 30)]} k={0.95} ph={0.2} />
          <polygon points={pts([h(40, 48), h(72, 56), h(48, 74)])} fill="#2b1a12" /><polygon points={pts([h(48, 52), h(58, 55), h(50, 61)])} fill="#fff" />
        </g>
        {/* burung kertas */}
        {Array.from({length: 5}, (_, i) => { const q = (t + i * 0.21) % 1, x = -200 + q * 2320, y = 150 + i * 62 + Math.sin(q * TAU * 2 + i) * 40, fl = wave(t, 10 + i, i * 0.2) * 46, s = 0.55 + (i % 3) * 0.2; return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><polygon points={pts([[0, 0], [60, -16], [-20, -90 - fl]])} fill="#ffffff" /><polygon points={pts([[0, 0], [-60, 10], [-20, -90 - fl]])} fill="#dfe5e8" /><polygon points={pts([[60, -16], [118, -34], [40, 8]])} fill="#cdd6db" /><polygon points={pts([[0, 0], [40, 8], [-90, 22]])} fill="#f3a05a" /></g>; })}
        {/* helaian kertas segi empat di lantai kanan */}
        {[[1560, 930, 0, '#f07428'], [1710, 900, 18, '#ffffff'], [1650, 990, -12, '#8fa3ae']].map(([x, y, r, c], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${(r as number) + wave(t, 1, i * 0.3) * 2})`}><polygon points="-92,12 6,-34 108,14 10,62" fill="#3d4a52" opacity={0.25} transform="translate(8 12)" /><polygon points="-92,12 6,-34 108,14 10,62" fill={c as string} /><polygon points={pts([[6, -34], [108, 14], [40 + wave(t, 1, i * 0.3) * 14, 4 - 30 - wave(t, 1, i * 0.3) * 10]])} fill="#fff" opacity={0.45} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
