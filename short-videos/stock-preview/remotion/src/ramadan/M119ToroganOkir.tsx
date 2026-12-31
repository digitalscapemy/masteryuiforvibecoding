import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Rumah diraja torogan Maranao: hujung rasuk panolong berukir okir warna-warni, warna mengalir dalam sulur, panji panjang berkibar. */
const Y = '#f6c21c', RD = '#d62a2f', G = '#138a55', PU = '#6b2c91', IN = '#1d1b4c', CR = '#fff3d3', OR = '#f0782a', BL = '#1f6fc4';
const RAIN = [RD, OR, Y, G, BL, PU];
const cyc = (k: number) => { const n = RAIN.length, v = (((k % 1) + 1) % 1) * n, i = Math.floor(v), f = v - i, h = (c: string) => [1, 3, 5].map((q) => parseInt(c.slice(q, q + 2), 16)), a = h(RAIN[i]), b = h(RAIN[(i + 1) % n]), s = f * f * (3 - 2 * f); return `rgb(${a.map((v2, q) => Math.round(v2 + (b[q] - v2) * s)).join(' ')})`; };
// panolong: bentuk haluan naga melentik ke kiri bawah->atas
const PAN = 'M150 -46C60 -60 0 -40 -50 6C-100 52 -160 60 -206 20C-246 -16 -240 -80 -196 -104C-214 -70 -200 -40 -172 -40C-140 -42 -130 -80 -150 -120C-90 -100 -70 -62 -84 -22C-30 -64 40 -110 150 -110Z';
const CURL = ['M130 -78C60 -88 0 -68 -44 -26C-76 4 -120 34 -160 20', 'M-160 20C-196 6 -204 -36 -188 -66', 'M-96 -4C-80 -34 -90 -70 -116 -92', 'M20 -72C10 -46 26 -30 48 -38C62 -44 58 -62 44 -60', 'M84 -84C76 -62 90 -50 108 -56'];
const SPLIT = 'M0 0C-14 -20 -10 -46 8 -60C12 -40 22 -36 20 -16C18 -4 10 2 0 0Z';
const WAVES = Array.from({length: 5}, (_, i) => ({y: 948 + i * 30, a: 11 + i * 4, l: 90 + i * 24, k: 1 + (i % 2), c: [BL, '#195aa6', '#2f86d6', '#164c90', '#103a72'][i]}));

const Panji: React.FC<{x: number; h: number; c: [string, string, string]; ph: number; t: number; b: number}> = ({x, h, c, ph, t, b}) => { // panji menegak pada tiang
  const n = 14, w = 128, off = (v: number, u: number) => (Math.sin(TAU * (2 * t - v * 1.25 + ph)) * 30 + Math.sin(TAU * (3 * t - v * 2 + ph * 2)) * 9) * u;
  const pt = (u: number, v: number): [number, number] => [x + u * w + Math.abs(off(v, u)) * -0.12, b - h + 26 + v * h * 0.66 + off(v, u) * 0.5 + u * 18];
  const strip = (u0: number, u1: number) => 'M' + [...Array.from({length: n + 1}, (_, i) => pt(u0, i / n)), ...Array.from({length: n + 1}, (_, i) => pt(u1, 1 - i / n))].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z';
  return (
    <g><path d={`M${x} ${b}V${b - h}`} stroke={IN} strokeWidth={13} strokeLinecap="round" /><path d={`M${x - 3} ${b}V${b - h}`} stroke={Y} strokeWidth={4} /><path d={`M${x} ${b - h - 46}Q${x + 20} ${b - h - 16} ${x} ${b - h}Q${x - 20} ${b - h - 16} ${x} ${b - h - 46}`} fill={RD} stroke={IN} strokeWidth={4} />
      <path d={strip(0.02, 1)} fill={c[0]} stroke={IN} strokeWidth={5} strokeLinejoin="round" /><path d={strip(0.14, 0.86)} fill={c[1]} /><path d={strip(0.3, 0.7)} fill={c[2]} />
      {Array.from({length: 7}, (_, i) => { const v = (i + 0.7) / 7.6, p = pt(0.5, v); return <path key={i} d="M0 -17L15 0L0 17L-15 0Z" fill={CR} stroke={IN} strokeWidth={3} transform={`translate(${p[0]} ${p[1]})`} />; })}
      {Array.from({length: 11}, (_, i) => { const p = pt(1, i / 10); return <path key={i} d={`M${p[0]} ${p[1] - 9}L${p[0] + 26} ${p[1] + 4}L${p[0]} ${p[1] + 13}Z`} fill={i % 2 ? c[1] : c[2]} stroke={IN} strokeWidth={3} strokeLinejoin="round" />; })}
    </g>
  );
};

export const M119ToroganOkir: React.FC = () => {
  const t = useT();
  const pan = (x: number, y: number, s: number, i: number, flip = 1) => (
    <g key={i} transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
      <path d={PAN} fill={IN} transform="translate(10 14)" opacity={0.35} /><path d={PAN} fill={i % 2 ? RD : G} stroke={IN} strokeWidth={7} strokeLinejoin="round" />
      {CURL.map((d, k) => <g key={k}><path d={d} stroke={IN} strokeWidth={21 - k * 1.6} fill="none" strokeLinecap="round" /><path d={d} stroke={cyc(t * 1 - k * 0.13 - i * 0.12)} strokeWidth={14 - k * 1.4} fill="none" strokeLinecap="round" /><path d={d} stroke={CR} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.85} pathLength={100} strokeDasharray="3 7" strokeDashoffset={-t * 60} /></g>)}
      {[[-24, -44, -50], [-60, 8, 200], [-128, 26, 170], [66, -92, 20], [100, -50, 150]].map(([a, b, q], k) => <path key={k} d={SPLIT} fill={cyc(t - k * 0.17 - i * 0.12 + 0.4)} stroke={IN} strokeWidth={4} transform={`translate(${a} ${b}) rotate(${q + wave(t, 2, k * 0.2) * 6}) scale(0.72)`} />)}
      <circle cx={-196} cy={-20} r={12} fill={Y} stroke={IN} strokeWidth={5} />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#ffe9b8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2cc" /><stop offset="1" stopColor="#ffcf7a" /></linearGradient>
          <pattern id="ht" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="6" cy="6" r="2.6" fill="#f3a93c" opacity="0.4" /><circle cx="19" cy="19" r="2.6" fill="#f3a93c" opacity="0.4" /></pattern>
          <pattern id="nipah" width="54" height="34" patternUnits="userSpaceOnUse"><rect width="54" height="34" fill="#b9722c" /><path d="M0 0Q13 40 27 0Q41 40 54 0" fill="#d98f3e" stroke="#5c3010" strokeWidth="3" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" /><rect width={W} height={620} fill="url(#ht)" />
        <path d="M900 860C1080 700 1200 760 1330 690C1480 600 1600 720 1720 680C1820 650 1880 690 1920 700V960H900Z" fill="#8fbf6a" /><path d="M1000 900C1200 800 1400 840 1560 790S1840 800 1920 780V960H1000Z" fill={G} />
        <Panji x={1330} h={760} c={[Y, RD, PU]} ph={0.1} t={t} b={950} /><Panji x={1540} h={640} c={[RD, Y, G]} ph={0.45} t={t} b={950} /><Panji x={1730} h={540} c={[G, OR, Y]} ph={0.75} t={t} b={950} />
        {/* bumbung */}
        <path d="M-60 330L230 -30H760L1180 330Q1120 350 1090 344H-60Z" fill="url(#nipah)" stroke={IN} strokeWidth={8} strokeLinejoin="round" /><path d="M-60 326H1150Q1124 356 1090 356H-60Z" fill={RD} stroke={IN} strokeWidth={6} /><path d="M-40 341H1110" stroke={Y} strokeWidth={6} strokeDasharray="22 14" strokeDashoffset={-t * 36 * 6} />
        <path d="M-60 0L20 356H300L230 0Z" fill={IN} opacity={0.12} />
        {/* dinding */}
        <rect x={-20} y={356} width={1010} height={250} fill={OR} stroke={IN} strokeWidth={7} />
        {Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${14 + i * 164} 372)`}><rect width={148} height={218} fill={i % 2 ? PU : G} stroke={IN} strokeWidth={6} /><rect x={14} y={14} width={120} height={190} fill={i % 2 ? '#8b43b4' : '#1da468'} />
          <g transform="translate(74 109)">{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a}) scale(0.94)`}><path d="M0 -6C-30 -20 -44 -54 -14 -76C4 -86 22 -66 8 -54C-2 -46 -10 -56 -4 -62" stroke={IN} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M0 -6C-30 -20 -44 -54 -14 -76C4 -86 22 -66 8 -54C-2 -46 -10 -56 -4 -62" stroke={cyc(t + a / 720 + i * 0.16)} strokeWidth={8.5} fill="none" strokeLinecap="round" /></g>)}<path d="M0 -20L20 0L0 20L-20 0Z" fill={Y} stroke={IN} strokeWidth={5} transform={`rotate(${t * 180})`} /></g></g>)}
        <path d="M980 340V606" stroke={IN} strokeWidth={34} /><path d="M980 344V600" stroke={Y} strokeWidth={20} /><path d="M980 350V600" stroke={RD} strokeWidth={20} strokeDasharray="22 22" strokeDashoffset={-t * 44 * 5} />
        {/* lantai */}
        <rect x={-20} y={604} width={1060} height={64} fill={RD} stroke={IN} strokeWidth={7} /><path d={'M-10 636' + 'q22 -34 44 0t44 0'.repeat(12)} fill="none" stroke={Y} strokeWidth={9} /><path d={'M-10 636' + 'q22 34 44 0t44 0'.repeat(12)} fill="none" stroke={CR} strokeWidth={5} opacity={0.9} />
        {/* tiang */}
        {[90, 360, 630, 900].map((x, i) => <g key={x}><path d={`M${x - 46} 668H${x + 46}L${x + 34} 960H${x - 34}Z`} fill="#8a4a1e" stroke={IN} strokeWidth={7} /><path d={`M${x - 40} 672H${x - 14}L${x - 12} 950H${x - 30}Z`} fill="#c98440" /><path d={`M${x - 42} 730H${x + 42}M${x - 40} 760H${x + 40}`} stroke={i % 2 ? Y : RD} strokeWidth={11} /></g>)}
        {[1010, 740, 470, 200].map((x, i) => pan(x + 60, 740 + (i === 0 ? 8 : 0), i === 0 ? 1.3 : 1.08, i, i === 0 ? -1 : -1))}
        {/* tasik */}
        {WAVES.map((w, i) => { const n = Math.ceil(W / (w.l * 2)) + 3; return <path key={i} d={`M${-w.l * 4 + ((t * w.k + i * 0.3) % 1) * w.l * 2 * (i % 2 ? 1 : -1) + (i % 2 ? 0 : w.l * 2)} ${w.y}` + `q${w.l / 2} ${-w.a * 2} ${w.l} 0t${w.l} 0`.repeat(n) + `V${H + 20}H-900Z`} fill={w.c} stroke={i % 2 ? CR : IN} strokeWidth={4} />; })}
      </svg>
    </AbsoluteFill>
  );
};
