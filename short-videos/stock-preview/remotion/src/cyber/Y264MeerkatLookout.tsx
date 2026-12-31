import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Krayon: keluarga meerkat berjaga di atas busut, kepala menoleh serentak; jaga adalah pertahanan pertama. */
const R = mulberry32(264);
const scr = (seed: number, x: number, y: number, w: number, h: number, g: number, sl = 20) => { const r = mulberry32(seed); let d = '', s = 1; const n = Math.ceil(h / g); for (let i = 0; i <= n; i++) { const yy = y + i * g; d += `${i ? 'L' : 'M'}${((s > 0 ? x : x + w) + (r() - 0.5) * 18).toFixed(0)} ${(yy + (r() - 0.5) * 6).toFixed(0)}L${((s > 0 ? x + w : x) + (r() - 0.5) * 18).toFixed(0)} ${(yy - sl + (r() - 0.5) * 6).toFixed(0)}`; s *= -1; } return d; };
const SKY = scr(1, -40, 20, 2000, 760, 15, 50), SKY2 = scr(2, -40, 400, 2000, 380, 19, -40), SV = scr(3, -40, 780, 2000, 330, 14, 30), MD = scr(4, 900, 720, 1000, 380, 12, 60);
const FUR = scr(6, -70, -330, 140, 340, 9, 12), INK = '#4a2e1f';
const GR = Array.from({length: 64}, () => ({x: R() * W, y: 830 + R() * 240, h: 40 + R() * 90, p: R(), c: Math.floor(R() * 3)})).sort((a, b) => a.y - b.y);
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const ACA = [[330, 772, 1], [120, 786, 0.62], [640, 776, 0.5]];

const Meer: React.FC<{t: number; ph: number; up: number; look: number; s: number; id: string}> = ({t, ph, up, look, s, id}) => {
  const br = 2.4 * wave(t, 3, ph), bl = Math.exp(-((((t * 3 + ph) % 1 - 0.5) / 0.022) ** 2)), k = look; // -1 kiri, 1 kanan
  return (
    <g transform={`scale(${s}) translate(0 ${(1 - up) * 330})`}>
      <path d={`M40 -10C96 -20 118 -60 ${110 + 8 * wave(t, 1, ph)} -112`} stroke="#b98350" strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M${113 + 7 * wave(t, 1, ph)} -90L${110 + 8 * wave(t, 1, ph)} -116`} stroke={INK} strokeWidth={20} strokeLinecap="round" />
      <path d={`M-62 0C-${76 + br} -90 -58 -190 -40 -270C-30 -310 30 -310 40 -270C58 -190 ${76 + br} -90 62 0Z`} fill="#cf9a62" /><g clipPath={`url(#${id})`}><path d={FUR} stroke="#e9c08a" strokeWidth={6} fill="none" opacity={0.75} /></g><path d={`M-30 -20C-44 -100 -32 -190 0 -246C32 -190 44 -100 30 -20Z`} fill="#f3dcb4" /><path d={`M-62 0C-${76 + br} -90 -58 -190 -40 -270C-30 -310 30 -310 40 -270C58 -190 ${76 + br} -90 62 0Z`} fill="none" stroke={INK} strokeWidth={5} opacity={0.7} />
      <path d={`M-44 -216C-66 -176 -44 -140 -14 -${132 + br}M44 -216C66 -176 44 -140 14 -${132 + br}`} stroke="#b98350" strokeWidth={21} fill="none" strokeLinecap="round" /><path d={`M-20 -130l8 12M-8 -128l5 13M20 -130l-8 12M8 -128l-5 13`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <path d="M-50 0C-54 -18 -8 -18 -8 0ZM50 0C54 -18 8 -18 8 0Z" fill="#b98350" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${k * 10} ${-304 + br * 0.6}) rotate(${k * 5})`}>
        <circle cx={-42 + k * 9} cy={-4} r={14} fill={INK} /><circle cx={42 + k * 9} cy={-4} r={14} fill={INK} />
        <path d="M0 -56C40 -56 56 -26 50 6C44 34 24 48 0 50C-24 48 -44 34 -50 6C-56 -26 -40 -56 0 -56Z" fill="#d9a870" stroke={INK} strokeWidth={5} strokeOpacity={0.7} /><path d="M-34 -36Q0 -56 34 -36M-28 -44Q0 -60 28 -44" stroke="#eec894" strokeWidth={6} fill="none" opacity={0.8} />
        <g transform={`translate(${k * 17} 0)`}><path d="M0 -8C20 -6 26 14 22 28C16 42 -16 42 -22 28C-26 14 -20 -6 0 -8Z" fill="#f8e6c6" /><ellipse cx={-22} cy={-8} rx={15} ry={17} fill={INK} /><ellipse cx={22} cy={-8} rx={15} ry={17} fill={INK} /><g transform={`translate(0 -8) scale(1 ${1 - 0.9 * bl})`}><circle cx={-21 + k * 3} r={7.5} fill="#fff3d9" /><circle cx={23 + k * 3} r={7.5} fill="#fff3d9" /><circle cx={-20 + k * 5} r={4.4} fill="#1d120c" /><circle cx={24 + k * 5} r={4.4} fill="#1d120c" /></g><ellipse cx={k * 3} cy={16} rx={9} ry={6.5} fill="#1d120c" /><path d={`M${k * 3} 22V30M${k * 3 - 9} 32Q${k * 3} 36 ${k * 3 + 9} 32`} stroke={INK} strokeWidth={3.6} fill="none" strokeLinecap="round" /></g>
      </g>
      <defs><clipPath id={id}><path d="M-62 0C-76 -90 -58 -190 -40 -270C-30 -310 30 -310 40 -270C58 -190 76 -90 62 0Z" /></clipPath></defs>
    </g>
  );
};

export const Y264MeerkatLookout: React.FC = () => {
  const t = useT();
  const L = (d: number) => { const u = (((t - d) % 1) + 1) % 1; return -1 + 2 * (ss((u - 0.18) / 0.07) - ss((u - 0.5) / 0.07)) + 1 * (ss((u - 0.76) / 0.05) - ss((u - 0.86) / 0.05)); };
  const pop = (a: number, b: number) => 1 - (ss((t - a) / 0.05) - ss((t - b) / 0.04));
  const sun = 16 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#f8c67a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fb6d9" /><stop offset="0.45" stopColor="#ffd98f" /><stop offset="0.75" stopColor="#ff9d5c" /></linearGradient><clipPath id="mc"><path d="M860 1090C960 900 1080 770 1230 740C1380 712 1500 730 1620 790C1760 860 1850 980 1900 1090Z" /></clipPath></defs>
        <rect width={W} height={H} fill="url(#s)" /><path d={SKY} stroke="#fff3cf" strokeWidth={10} fill="none" opacity={0.2} /><path d={SKY2} stroke="#ff8a4a" strokeWidth={9} fill="none" opacity={0.22} />
        <circle cx={560} cy={600} r={170 + sun * 0.3} fill="#fff0b8" /><circle cx={560} cy={600} r={225 + sun} fill="none" stroke="#fff0b8" strokeWidth={13} strokeDasharray="42 30" opacity={0.7} transform={`rotate(${(72 / 1413.7) * 360 * t * 0} 560 600)`} strokeDashoffset={-t * 72 * 3} />
        <path d="M0 770C300 740 700 768 1100 752C1500 740 1760 760 1920 748V1080H0Z" fill="#d98f45" /><path d={SV} stroke="#f2b566" strokeWidth={9} fill="none" opacity={0.6} />
        {ACA.map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s}) rotate(${0.9 * wave(t, 1, i * 0.3)})`}><path d="M-6 6C-4 -60 -30 -110 -76 -150M2 6C4 -70 24 -110 70 -160M-2 -70C-4 -110 0 -140 4 -166" stroke={INK} strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M-190 -150C-170 -196 -60 -206 0 -200C70 -208 170 -198 188 -156C150 -138 -150 -134 -190 -150Z" fill="#6a7a3a" /><path d="M-160 -160Q0 -184 150 -164M-140 -174Q0 -196 130 -178" stroke="#9aa854" strokeWidth={8} fill="none" /></g>)}
        {/* bayang helang/dron ancaman di langit */}
        {(() => { const u = (t * 1 + 0.2) % 1, x = -120 + u * 2160, y = 240 + 50 * Math.sin(u * 9), f = wave(t, 6) * 16; return <path d={`M${x - 74} ${y - 10 - f}Q${x - 34} ${y - 20 - f * 0.4} ${x} ${y}Q${x + 34} ${y - 20 - f * 0.4} ${x + 74} ${y - 10 - f}Q${x + 30} ${y + 4} ${x} ${y + 20}Q${x - 30} ${y + 4} ${x - 74} ${y - 10 - f}Z`} fill={INK} opacity={0.75} />; })()}
        {/* meerkat di belakang busut */}
        <g transform="translate(1100 860)"><Meer t={t} ph={0.3} up={pop(0.28, 0.44)} look={L(0.03)} s={0.82} id="m1" /></g><g transform="translate(1610 880)"><Meer t={t} ph={0.6} up={pop(0.6, 0.74)} look={L(0.05)} s={0.8} id="m2" /></g>
        {/* busut */}
        <path d="M860 1090C960 900 1080 770 1230 740C1380 712 1500 730 1620 790C1760 860 1850 980 1900 1090Z" fill="#b86f36" /><g clipPath="url(#mc)"><path d={MD} stroke="#d99350" strokeWidth={9} fill="none" opacity={0.7} /></g><path d="M1030 1000C1040 950 1120 950 1130 1000C1132 1040 1028 1040 1030 1000Z" fill={INK} /><path d="M1600 960C1610 924 1674 924 1680 962C1680 990 1600 990 1600 960Z" fill={INK} />
        <g transform="translate(1290 768)"><Meer t={t} ph={0} up={1} look={L(0)} s={1.42} id="m3" /></g><g transform="translate(1466 790)"><Meer t={t} ph={0.45} up={1} look={L(0.02)} s={1.02} id="m4" /></g>
        {GR.map((g, i) => { const a = 13 * wave(t, 2, -g.x / 1400 + g.p * 0.1), c = ['#e9b85a', '#c98a3c', '#a8a04a'][g.c]; return <path key={i} d={`M${g.x} ${g.y + 24}q${a * 0.3} ${-g.h * 0.5} ${a} ${-g.h}M${g.x + 9} ${g.y + 24}q${8 + a * 0.3} ${-g.h * 0.4} ${20 + a} ${-g.h * 0.8}M${g.x - 8} ${g.y + 24}q${-8 + a * 0.3} ${-g.h * 0.4} ${-20 + a} ${-g.h * 0.75}`} stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
