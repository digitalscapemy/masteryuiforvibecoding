import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Agar-agar kubah berlapis delima dan pandan bergoyang kenyal setiap kali biji delima jatuh ke pinggan. */
const CX = 960, BY = 812;
/** Profil kubah acuan: [t 0 bawah..1 atas] -> separuh lebar, tinggi. */
const HT = 560;
const prof = (q: number) => q < 0.16 ? 318 - 10 * Math.sin((q / 0.16) * Math.PI) : q < 0.2 ? 318 - ((q - 0.16) / 0.04) * 46 : q < 0.36 ? 272 : q < 0.4 ? 272 - ((q - 0.36) / 0.04) * 26 : (() => { const s = (q - 0.4) / 0.6; return s < 0.3 ? 246 + 34 * Math.sin((s / 0.3) * Math.PI * 0.62) : (246 + 34 * Math.sin(Math.PI * 0.62)) * Math.max(0, 1 - ((s - 0.3) / 0.7) ** 1.75) ** 0.86 + 4 * (1 - s); })();
const DROPS = (() => { const r = mulberry32(18); return Array.from({length: 12}, (_, i) => ({x: (i % 2 ? 1 : -1) * (395 + r() * 130), b: i % 2, y: r() * 26, a: r() * 360, d: (i % 6) * 0.018, s: 0.8 + r() * 0.5})); })();
const Aril: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M0 -24C20 -20 25 6 14 19C6 28 -8 28 -15 19C-26 4 -18 -20 0 -24Z" fill="url(#ar)" /><ellipse cx={-6} cy={-7} rx={5} ry={9} transform="rotate(20)" fill="#fff" opacity={0.75} /></g>;

export const M500JellyWobble: React.FC = () => {
  const t = (useT() + 0.03) % 1, hit = (t * 2) % 1;
  // goyangan: dua hentaman setiap gelung, teredam sepenuhnya sebelum hentaman seterusnya
  const ev = hit < 0.94 ? Math.min(1, hit * 40) * Math.exp(-hit * 4.6) * (1 - Math.max(0, (hit - 0.7) / 0.24) ** 2 * (hit > 0.7 ? 1 : 0)) : 0, dir = t < 0.5 ? 1 : -1;
  const sway = 74 * ev * Math.sin(hit * TAU * 6.5) * dir, sq = 0.13 * ev * Math.cos(hit * TAU * 7.5), rip = ev * 10;
  const P = (q: number, s: number, k = 1): [number, number] => { const bend = q ** 1.6, w = prof(q) * k * (1 + sq * (1 - q * 0.5) + (rip / 300) * Math.sin(q * 9 - hit * 60)); return [CX + s * w + sway * bend, BY - q * HT * (1 - sq * 0.9)]; };
  const side = (a: number, b: number, s: number, k = 1, n = 40) => Array.from({length: n + 1}, (_, i) => P(a + ((b - a) * i) / n, s, k).map((v) => v.toFixed(1)).join(' ')).join('L');
  const band = (a: number, b: number, k = 1) => { const l = P(a, -1, k), r = P(a, 1, k), lt = P(b, -1, k), rt = P(b, 1, k), ra = (r[0] - l[0]) / 2, rb = (rt[0] - lt[0]) / 2; return `M${side(a, b, -1, k)}` + (b < 0.995 ? `A${rb} ${rb * 0.13} 0 0 0 ${rt[0]} ${rt[1]}` : '') + `L${side(b, a, 1, k)}A${ra} ${ra * 0.13} 0 0 1 ${l[0]} ${l[1]}Z`; };
  const full = band(0, 1), topP = P(1, 0);
  const flute = (f: number) => 'M' + Array.from({length: 41}, (_, i) => { const q = 0.4 + (0.595 * i) / 40, a = P(q, f); return `${a[0].toFixed(1)} ${(a[1] + Math.sqrt(Math.max(0, 1 - f * f)) * prof(q) * 0.13).toFixed(1)}`; }).join('L');
  const flB = (f: number, a: number, b: number) => 'M' + Array.from({length: 11}, (_, i) => { const q = a + ((b - a) * i) / 10, p = P(q, f); return `${p[0].toFixed(1)} ${(p[1] + Math.sqrt(Math.max(0, 1 - f * f)) * prof(q) * 0.13).toFixed(1)}`; }).join('L');
  const FS = [-0.92, -0.72, -0.44, -0.15, 0.15, 0.44, 0.72, 0.92];
  return (
    <AbsoluteFill style={{background: '#fbe9dd'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".4" r=".8"><stop offset="0" stopColor="#fff9f2" /><stop offset=".6" stopColor="#fde3d6" /><stop offset="1" stopColor="#eeb5a6" /></radialGradient>
          <linearGradient id="rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f0d2e" /><stop offset=".25" stopColor="#ef3f5c" /><stop offset=".5" stopColor="#d61f45" /><stop offset=".8" stopColor="#ff5f6e" /><stop offset="1" stopColor="#a30f34" /></linearGradient>
          <linearGradient id="cr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9b9a0" /><stop offset=".3" stopColor="#fffaf0" /><stop offset="1" stopColor="#e2c3a8" /></linearGradient>
          <linearGradient id="pd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f6b34" /><stop offset=".25" stopColor="#6fd06a" /><stop offset=".55" stopColor="#38a04c" /><stop offset=".85" stopColor="#7fdc72" /><stop offset="1" stopColor="#1f6b34" /></linearGradient>
          <radialGradient id="in" cx=".62" cy=".72" r=".6"><stop offset="0" stopColor="#ffd9a8" stopOpacity=".75" /><stop offset="1" stopColor="#ffb08a" stopOpacity="0" /></radialGradient>
          <radialGradient id="ar" cx=".4" cy=".35" r=".75"><stop offset="0" stopColor="#ff8a94" /><stop offset=".5" stopColor="#d61f45" /><stop offset="1" stopColor="#7a0a26" /></radialGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9fc9d0" stopOpacity=".7" /><stop offset=".3" stopColor="#fff" stopOpacity=".85" /><stop offset=".7" stopColor="#d9eef0" stopOpacity=".6" /><stop offset="1" stopColor="#8fbcc6" stopOpacity=".8" /></linearGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#ff6a7a" stopOpacity=".55" /><stop offset="1" stopColor="#ff6a7a" stopOpacity="0" /></radialGradient><clipPath id="jc"><path d={full} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g fill="none" stroke="#e79a86" strokeWidth={3} opacity={0.24}>{Array.from({length: 26}, (_, i) => { const x = (i % 13) * 160, y = 120 + Math.floor(i / 13) * 420 + (i % 2) * 200; return <path key={i} transform={`translate(${x} ${y})`} d="M-54 80V-6C-54 -50 -18 -56 0 -90C18 -56 54 -50 54 -6V80Z" />; })}</g>
        <path d="M0 850H1920V1080H0Z" fill="#f3bfa8" /><path d="M0 850H1920" stroke="#fff" strokeWidth={5} opacity={0.6} /><ellipse cx={CX + 40} cy={980} rx={640} ry={60} fill="#b8604f" opacity={0.28} /><ellipse cx={CX + 160} cy={985} rx={430} ry={46} fill="url(#ca)" />
        {/* pinggan berkaki kaca */}
        <path d={`M${CX - 60} 880C${CX - 40} 930 ${CX - 50} 950 ${CX - 170} 976Q${CX} 1012 ${CX + 170} 976C${CX + 50} 950 ${CX + 40} 930 ${CX + 60} 880Z`} fill="url(#gl)" stroke="#fff" strokeWidth={3} /><path d={`M${CX - 620} 818C${CX - 560} 880 ${CX - 300} 908 ${CX} 908S${CX + 560} 880 ${CX + 620} 818Z`} fill="url(#gl)" /><ellipse cx={CX} cy={818} rx={620} ry={66} fill="#eaf7f6" opacity={0.85} /><ellipse cx={CX} cy={818} rx={620} ry={66} fill="none" stroke="#fff" strokeWidth={6} /><ellipse cx={CX} cy={822} rx={540} ry={50} fill="none" stroke="#9fc9d0" strokeWidth={3} opacity={0.7} />
        <ellipse cx={CX + 14} cy={BY + 10} rx={360 * (1 + sq)} ry={44} fill="#c9304e" opacity={0.35} />
        {/* biji delima belakang */}
        {[[-470, -16, 40], [-420, -30, 100], [440, -26, 200], [496, -10, 300], [400, -34, 20]].map(([x, y, a], i) => <g key={i} transform={`translate(${CX + x} ${812 + y}) rotate(${a})`}><Aril s={0.9} /></g>)}
        {/* agar-agar */}
        <g opacity={0.97}><path d={band(0, 0.2)} fill="url(#pd)" /><path d={band(0.2, 0.38)} fill="url(#cr)" /><path d={band(0.38, 1)} fill="url(#rb)" /></g>
        <g clipPath="url(#jc)"><path d={full} fill="url(#in)" /><g fill="none" strokeLinecap="round">{FS.map((f) => <g key={f}><path d={flute(f)} stroke="#7a0a26" strokeWidth={12} opacity={0.35} /><path d={flute(f)} stroke="#ffb0b4" strokeWidth={5} opacity={0.6} transform="translate(-9 0)" /><path d={flB(f, 0.005, 0.19)} stroke="#144f26" strokeWidth={11} opacity={0.35} /><path d={flB(f, 0.02, 0.18)} stroke="#d9ffc9" strokeWidth={5} opacity={0.6} transform="translate(-9 0)" /><path d={flB(f, 0.21, 0.37)} stroke="#b98f70" strokeWidth={8} opacity={0.35} /></g>)}</g>
          {/* buah terperangkap */}
          {[[-0.5, 0.52], [0.36, 0.6], [-0.1, 0.72], [0.62, 0.48], [-0.28, 0.6], [0.12, 0.5]].map(([f, q], i) => { const p = P(q, f * 0.8); return <g key={i} transform={`translate(${p[0]} ${p[1] + 14}) rotate(${i * 60})`} opacity={0.55}><Aril s={0.85} /></g>; })}
          <path d={`M${side(0.03, 0.9, -1, 0.8)}`} stroke="#fff" strokeWidth={30} fill="none" strokeLinecap="round" opacity={0.42} /><path d={`M${side(0.46, 0.8, -1, 0.64)}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75} /><path d={`M${side(0.05, 0.7, 1, 0.92)}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.32} /></g>
        <path d={full} fill="none" stroke="#fff" strokeWidth={3.5} opacity={0.5} />
        <g transform={`translate(${topP[0]} ${topP[1] + 4}) rotate(${sway * 0.24})`}><path d="M0 6V-22" stroke="#c98a2a" strokeWidth={7} strokeLinecap="round" /><path transform="translate(0 -58)" d="M13 -40A42 42 0 1 0 40 22A34 34 0 1 1 13 -40Z" fill="#f6bf4a" stroke="#c98a2a" strokeWidth={4} strokeLinejoin="round" /><path transform="translate(0 -58)" d="M-26 -14Q-32 8 -18 24" stroke="#fff3c4" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        {/* biji delima jatuh dan melantun */}
        {DROPS.map((d, i) => { const u = (((t - d.b * 0.5 - d.d + 0.13) % 1) + 1) % 1, gy = 826 + d.y; let y = gy, x = CX + d.x, r = d.a; if (u < 0.13) { const q = u / 0.13; y = gy - 900 * (1 - q * q); r += 200 * (q - 1); } else if (u < 0.21) { const q = (u - 0.13) / 0.08; y = gy - 4 * 66 * q * (1 - q); x += 14 * q; } else if (u < 0.255) { const q = (u - 0.21) / 0.045; y = gy - 4 * 16 * q * (1 - q); x += 14 + 6 * q; } else x += 20; const f = u > 0.86 ? 1 - (u - 0.86) / 0.13 : 1; return f > 0 ? <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${f})`}><Aril s={d.s} /></g> : null; })}
        {[-560, -330, 330, 560].map((x, i) => <g key={i} transform={`translate(${CX + x} ${842 + (Math.abs(x) < 400 ? 26 : 0)}) rotate(${(x > 0 ? 20 : 160) + 3 * wave(t, 2, i * 0.2)})`}><path d="M0 0C22 -26 66 -26 92 0C66 22 22 22 0 0Z" fill="#4fae5a" /><path d="M6 0H82M26 0l10 -11M46 0l10 -12M26 0l10 9M46 0l10 10" stroke="#2f7f3f" strokeWidth={3} fill="none" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
