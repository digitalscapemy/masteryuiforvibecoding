import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Telur disuluh dalam gelap: urat bercabang, embrio kecil bergerak dan jantungnya berdenyut; kantung udara di atas. */
const r = mulberry32(82), EX = 720, EY = 540;
const EGG = 'M0 -430C190 -430 340 -150 340 70C340 280 190 420 0 420C-190 420 -340 280 -340 70C-340 -150 -190 -430 0 -430Z';
type Seg = {d: string; w: number; g: number; L: number};
const VEIN: Seg[] = (() => {
  const o: Seg[] = [];
  const go = (x: number, y: number, a: number, w: number, g: number) => {
    let d = `M${x.toFixed(1)} ${y.toFixed(1)}`, L = 0; const n = 5 + Math.floor(r() * 4);
    for (let i = 0; i < n; i++) { a += (r() - 0.5) * 0.62; const l = 17 + r() * 18, nx = x + Math.cos(a) * l, ny = y + Math.sin(a) * l; if ((nx / 312) ** 2 + ((ny - 20) / 380) ** 2 > 0.94) break; d += `Q${(x + (nx - x) * 0.5 + (r() - 0.5) * 9).toFixed(1)} ${(y + (ny - y) * 0.5 + (r() - 0.5) * 9).toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}`; x = nx; y = ny; L += l; }
    if (L > 0) o.push({d, w, g, L});
    if (g < 6 && w > 1.1 && L > 40) { go(x, y, a + 0.36 + r() * 0.4, w * 0.7, g + 1); go(x, y, a - 0.36 - r() * 0.4, w * 0.7, g + 1); }
  };
  for (let i = 0; i < 7; i++) go(-30 + Math.cos(i * 0.9) * 46, 40 + Math.sin(i * 0.9) * 40, i * 0.9 + r() * 0.3, 9 + r() * 3, 0);
  return o;
})();
const PORE = Array.from({length: 420}, () => { const a = r() * TAU, q = Math.sqrt(r()); return {x: Math.cos(a) * q * 330, y: Math.sin(a) * q * 410 + 10, s: 1 + r() * 2.6}; });
const DUST = Array.from({length: 40}, () => ({x: r() * W, y: r() * H, s: 1 + r() * 2.4, ph: r(), k: 1 + Math.floor(r() * 2)}));

export const F082EggCandling: React.FC = () => {
  const t = useT(), BPM = 14, c = (t * BPM) % 1;
  /** Degup dua ketuk. */
  const beat = Math.exp(-(((c - 0.12) / 0.07) ** 2)) + 0.6 * Math.exp(-(((c - 0.34) / 0.08) ** 2)), br = wave(t, 1), sw = wave(t, 2, 0.2);
  const fl = 1 + 0.03 * wave(t, 3) + 0.02 * wave(t, 7);
  return (
    <AbsoluteFill style={{background: '#0a0405'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={EX} cy={EY + 120} r="1150"><stop offset="0" stopColor="#5a1709" /><stop offset="0.45" stopColor="#230906" /><stop offset="1" stopColor="#070304" /></radialGradient>
          <radialGradient id="eg" cx="0.48" cy="0.62" r="0.66"><stop offset="0" stopColor="#ffd06a" /><stop offset="0.3" stopColor="#ff9330" /><stop offset="0.65" stopColor="#e24a14" /><stop offset="0.9" stopColor="#8e1b0a" /><stop offset="1" stopColor="#4d0c07" /></radialGradient>
          <radialGradient id="air" cx="0.5" cy="0.2" r="0.9"><stop offset="0" stopColor="#ffe6b0" stopOpacity="0.95" /><stop offset="1" stopColor="#ffb45a" stopOpacity="0.55" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ff7a2a" stopOpacity="0.6" /><stop offset="0.5" stopColor="#e23c10" stopOpacity="0.2" /><stop offset="1" stopColor="#e23c10" stopOpacity="0" /></radialGradient>
          <radialGradient id="lamp"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.3" stopColor="#ffd77a" stopOpacity="0.9" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5e646e" /><stop offset="0.2" stopColor="#23262c" /><stop offset="1" stopColor="#0d0e11" /></linearGradient>
          <clipPath id="ec"><path d={EGG} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* cincin sasaran halus di latar */}
        {[520, 640, 780, 940].map((q, i) => <circle key={q} cx={EX} cy={EY} r={q} fill="none" stroke="#ff8a4a" strokeWidth={1.6} opacity={0.07 + 0.08 * Math.max(0, wave(t, 2, -i * 0.18))} strokeDasharray={i % 2 ? '3 15' : undefined} />)}
        <circle cx={EX} cy={EY + 60} r={760 * fl} fill="url(#gl)" />
        <g transform={`translate(${EX} ${EY - 20}) rotate(${sw * 1.1})`}>
          <path d={EGG} fill="url(#eg)" />
          <g clipPath="url(#ec)">
            {/* kantung udara */}
            <path d={`M-360 -250C-200 ${-190 + br * 9} 140 ${-300 - br * 9} 360 -210V-460H-360Z`} fill="url(#air)" /><path d={`M-360 -250C-200 ${-190 + br * 9} 140 ${-300 - br * 9} 360 -210`} stroke="#a12a0c" strokeWidth={7} fill="none" opacity={0.75} />
            <ellipse cx={-30} cy={410} rx={190} ry={130} fill="url(#lamp)" opacity={0.85 * fl} />
            <ellipse cx={50} cy={170} rx={210} ry={170} fill="#ffc25a" opacity={0.22} />
            {/* urat: denyut merambat keluar */}
            {VEIN.map((v, i) => { const p = Math.exp(-Math.pow((((c - 0.1 - v.g * 0.09 + 1.5) % 1) - 0.5) / 0.13, 2)); return <g key={i}><path d={v.d} stroke="#5e0a08" strokeWidth={v.w * (1 + p * 0.35) + 2} fill="none" strokeLinecap="round" opacity={0.8} /><path d={v.d} stroke={p > 0.4 ? '#e2231a' : '#a81410'} strokeWidth={v.w * (0.6 + p * 0.4)} fill="none" strokeLinecap="round" opacity={0.75 + p * 0.25} /></g>; })}
            {/* embrio */}
            <g transform={`translate(${-24 + sw * 9} ${42 + br * 8}) rotate(${sw * 7})`}>
              <ellipse rx={150} ry={138} fill="#ffe0a0" opacity={0.22} /><ellipse rx={150} ry={138} fill="none" stroke="#c23a14" strokeWidth={4} opacity={0.5} />
              <path d="M-66 -46C-56 -96 14 -100 34 -58C44 -34 36 -14 52 4C82 34 74 86 28 92C-14 96 -34 74 -30 56C-14 66 14 62 18 42C22 20 -6 14 -20 -2C-56 0 -76 -14 -66 -46Z" fill="#5a0f0a" opacity={0.92} /><path d="M-44 -62C-24 -82 10 -78 20 -52C26 -34 24 -18 36 0C54 24 54 58 32 72" stroke="#c9442a" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" />
              <circle cx={-26} cy={-48} r={19} fill="#160304" /><circle cx={-32} cy={-54} r={5} fill="#ff9a6a" opacity={0.8} /><path d="M-68 -40L-92 -30L-66 -24Z" fill="#5a0f0a" />
              <path d={`M22 12C${-6 + sw * 7} 26 ${-20 + sw * 9} 44 ${-10 + sw * 8} 58`} stroke="#5a0f0a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d={`M30 88C10 ${104 + sw * 5} -14 ${104 + sw * 5} -34 ${96 + sw * 7}`} stroke="#5a0f0a" strokeWidth={11} fill="none" strokeLinecap="round" />
              <g transform={`translate(4 20) scale(${1 + beat * 0.36})`}><circle r={40} fill="#ff3a1e" opacity={0.25 + beat * 0.3} /><path d="M0 15C-19 1 -17 -15 -6 -15C-2 -15 0 -11 0 -9C0 -11 3 -15 7 -15C18 -15 19 1 0 15Z" fill="#ff2a1a" /><ellipse cx={-6} cy={-7} rx={4} ry={3} fill="#ffc0a0" /></g>
            </g>
            {PORE.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.s} fill={i % 3 ? '#ffd9a0' : '#5a1208'} opacity={0.2} />)}
            <path d="M-262 -120C-290 40 -240 230 -130 330" stroke="#ffd9a0" strokeWidth={26} opacity={0.16} fill="none" strokeLinecap="round" /><path d="M150 -330C230 -240 286 -110 296 10" stroke="#fff0d0" strokeWidth={13} opacity={0.3} fill="none" strokeLinecap="round" />
          </g>
          <path d={EGG} fill="none" stroke="#ff9a4a" strokeWidth={4} opacity={0.55} />
        </g>
        {/* dudukan lampu suluh */}
        <ellipse cx={EX} cy={944} rx={330} ry={46} fill="url(#lamp)" opacity={0.8 * fl} /><path d={`M${EX - 260} 930C${EX - 190} 980 ${EX + 190} 980 ${EX + 260} 930L${EX + 300} 1100H${EX - 300}Z`} fill="url(#ring)" /><path d={`M${EX - 260} 930C${EX - 190} 980 ${EX + 190} 980 ${EX + 260} 930`} stroke="#ffb060" strokeWidth={7} fill="none" />
        {/* garis degup di kanan, sangat halus */}
        <g opacity={0.5}>{(() => { let d = ''; for (let x = 0; x <= 620; x += 4) { const q = (((x / 620) * 4 - t * 7) % 1 + 1) % 1, y = -80 * Math.exp(-(((q - 0.4) / 0.022) ** 2)) + 34 * Math.exp(-(((q - 0.46) / 0.022) ** 2)) - 14 * Math.exp(-(((q - 0.68) / 0.05) ** 2)); d += `${x ? 'L' : 'M'}${1240 + x} ${(880 + y).toFixed(1)}`; } return <path d={d} stroke="#ff7a3a" strokeWidth={4} fill="none" strokeLinejoin="round" />; })()}</g>
        {DUST.map((d, i) => <circle key={i} cx={d.x + wave(t, d.k, d.ph) * 40} cy={d.y + wave(t, d.k, d.ph + 0.25) * 30} r={d.s} fill="#ffb27a" opacity={0.25 + 0.25 * wave(t, 2, d.ph * 3)} />)}
      </svg>
    </AbsoluteFill>
  );
};
