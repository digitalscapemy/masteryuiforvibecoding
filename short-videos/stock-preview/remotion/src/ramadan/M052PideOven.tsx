import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Roti pide Ramadan mengembang dalam ketuhar batu, api di belakang. */
const CX = 720, BASE = 800, R0 = 470;
const BR = (() => { const r = mulberry32(4); return Array.from({length: 17}, (_, i) => ({a: Math.PI + ((i + 0.5) / 17) * Math.PI, c: ['#b5543a', '#a3452f', '#c4684a', '#8f3a28', '#bb5f3c'][Math.floor(r() * 5)]})); })();
const WALL = (() => { const r = mulberry32(12); return Array.from({length: 90}, () => ({x: r() * W, y: r() * 800, w: 40 + r() * 140, o: 0.03 + r() * 0.06, l: r() > 0.5})); })();
const SES = (() => { const r = mulberry32(8); return Array.from({length: 130}, () => { const a = r() * TAU, d = Math.sqrt(r()) * 0.86; return {x: Math.cos(a) * d * 262, y: Math.sin(a) * d * 66, r: r() * 180, k: r() > 0.6}; }); })();
const EMB = (() => { const r = mulberry32(18); return Array.from({length: 44}, () => ({x: 440 + r() * 560, ph: r(), k: 1 + Math.floor(r() * 2), s: 2 + r() * 4, d: (r() - 0.5) * 120})); })();

const flame = (x: number, w: number, h: number, t: number, ph: number) => {
  const a = wave(t, 5, ph) * w * 0.28, b = wave(t, 7, ph + 0.3) * w * 0.2, hh = h * (1 + 0.13 * wave(t, 6, ph * 2));
  return `M${x - w} 0C${x - w * 1.1} ${-hh * 0.35} ${x - w * 0.3 + b} ${-hh * 0.5} ${x + a} ${-hh}C${x + w * 0.35 + b} ${-hh * 0.62} ${x + w * 1.15} ${-hh * 0.36} ${x + w} 0Z`;
};

export const M052PideOven: React.FC = () => {
  const t = useT(), puff = 0.5 - 0.5 * Math.cos(TAU * t), glow = 0.8 + 0.08 * wave(t, 5) + 0.06 * wave(t, 8, 0.2);
  return (
    <AbsoluteFill style={{background: '#6b4a3a'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="pl" x1="0" x2="1"><stop offset="0" stopColor="#a5684a" /><stop offset="0.45" stopColor="#c98d66" /><stop offset="1" stopColor="#7d5241" /></linearGradient>
          <radialGradient id="cave" cx="0.5" cy="0.75" r="0.75"><stop offset="0" stopColor="#ffb03d" /><stop offset="0.4" stopColor="#d9571a" /><stop offset="0.75" stopColor="#6b1f10" /><stop offset="1" stopColor="#260b08" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd35a" /><stop offset="1" stopColor="#ff7a1c" /></linearGradient>
          <radialGradient id="bread" cx="0.45" cy="0.3" r="0.75"><stop offset="0" stopColor="#ffd98c" /><stop offset="0.55" stopColor="#e39a3c" /><stop offset="1" stopColor="#9a4d14" /></radialGradient>
          <radialGradient id="spill"><stop offset="0" stopColor="#ffb45a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff8a30" stopOpacity="0" /></radialGradient>
          <linearGradient id="slab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a7668" /><stop offset="0.12" stopColor="#5b4a41" /><stop offset="1" stopColor="#33251f" /></linearGradient>
          <clipPath id="mouth"><path d={`M${CX - 390} ${BASE}V640A390 390 0 0 1 ${CX + 390} 640V${BASE}Z`} /></clipPath>
          <clipPath id="loafC"><ellipse rx={300} ry={86} cy={-34} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#pl)" />
        {WALL.map((w, i) => <rect key={i} x={w.x} y={w.y} width={w.w} height={4} rx={2} fill={w.l ? '#fff' : '#3a1a10'} opacity={w.o} />)}
        <g opacity={glow}><ellipse cx={CX} cy={620} rx={900} ry={620} fill="url(#spill)" opacity={0.55} /></g>
        {/* bata gerbang */}
        <path d={`M${CX - R0 - 24} ${BASE}V640A${R0 + 24} ${R0 + 24} 0 0 1 ${CX + R0 + 24} 640V${BASE}Z`} fill="#5a2a1c" />
        {BR.map((b, i) => <g key={i} transform={`translate(${CX} 640) rotate(${(b.a * 180) / Math.PI})`}><rect x={394} y={-38} width={88} height={76} rx={7} fill={b.c} /><rect x={398} y={-34} width={12} height={68} fill="#ffb45a" opacity={0.45 * glow} /></g>)}
        {[0, 1, 2].map((i) => [-1, 1].map((s) => <rect key={`${i}${s}`} x={s < 0 ? CX - 482 : CX + 394} y={646 + i * 52} width={88} height={46} rx={6} fill={BR[i * 3 + (s > 0 ? 1 : 0)].c} />))}
        <g clipPath="url(#mouth)">
          <rect x={300} y={200} width={850} height={700} fill="url(#cave)" />
          {Array.from({length: 6}, (_, r) => Array.from({length: 9}, (_, k) => <rect key={`${r}${k}`} x={320 + k * 100 - (r % 2) * 50} y={262 + r * 62} width={92} height={54} rx={5} fill="none" stroke="#2a0b06" strokeWidth={5} opacity={0.35} />))}
          <g transform={`translate(${CX - 130} 716)`} opacity={0.95}>
            {[[-190, 56, 210, 0], [-95, 74, 330, 0.23], [10, 70, 280, 0.51], [105, 56, 220, 0.77], [190, 44, 150, 0.4]].map((f, i) => <path key={i} d={flame(f[0], f[1], f[2], t, f[3])} fill="#ff6a16" opacity={0.85} />)}
            {[[-150, 42, 150, 0.1], [-70, 52, 240, 0.35], [30, 48, 190, 0.62], [120, 36, 140, 0.9]].map((f, i) => <path key={i} d={flame(f[0], f[1], f[2], t, f[3])} fill="url(#fl)" />)}
            {[[-70, 26, 130, 0.5], [34, 22, 100, 0.15]].map((f, i) => <path key={i} d={flame(f[0], f[1], f[2], t, f[3])} fill="#fff1b0" />)}
            {[-200, -110, -10, 90, 170].map((x, i) => <g key={i} transform={`translate(${x} 4) rotate(${i % 2 ? 7 : -6})`}><rect x={-80} y={-20} width={170} height={36} rx={18} fill="#3a1710" /><ellipse cx={88} cy={-2} rx={11} ry={17} fill="#ff8a30" opacity={glow} /></g>)}
          </g>
          <path d={`M250 712H1190V900H250Z`} fill="#8a3f22" /><path d="M250 712H1190V722H250Z" fill="#ffae52" opacity={0.7 * glow} />
          {[380, 520, 660, 800, 940, 1080].map((x) => <path key={x} d={`M${CX + (x - CX) * 0.8} 712L${CX + (x - CX) * 1.15} 810`} stroke="#5a2413" strokeWidth={4} />)}
          {EMB.map((e, i) => { const p = (t * e.k + e.ph) % 1; return <circle key={i} cx={e.x + e.d * p + wave(t, 3, e.ph) * 12} cy={700 - p * 430} r={e.s * Math.sin(p * Math.PI)} fill="#ffe08a" />; })}
          {/* roti */}
          <g transform={`translate(${CX + 40} 776)`}>
            <ellipse rx={330} ry={42} cy={10} fill="#2a0c06" opacity={0.6} />
            <g transform={`scale(${1 + puff * 0.035} ${1 + puff * 0.34})`}>
              <ellipse rx={300} ry={86} cy={-34} fill="url(#bread)" />
              <g clipPath="url(#loafC)">
                {[-3, -2, -1, 0, 1, 2, 3].map((i) => <React.Fragment key={i}><path d={`M${i * 86 - 90} 60Q${i * 80} -44 ${i * 70 + 70} -140`} stroke="#a55a18" strokeWidth={13} fill="none" opacity={0.75} /><path d={`M${i * 86 + 90} 60Q${i * 80} -44 ${i * 70 - 70} -140`} stroke="#a55a18" strokeWidth={13} fill="none" opacity={0.75} /><path d={`M${i * 86 - 82} 60Q${i * 80 + 8} -44 ${i * 70 + 78} -140`} stroke="#ffe6a8" strokeWidth={4} fill="none" opacity={0.5} /></React.Fragment>)}
                <ellipse rx={300} ry={86} cy={-34} fill="none" stroke="#8c4210" strokeWidth={26} opacity={0.4} />
              </g>
              {SES.map((s, i) => <ellipse key={i} rx={6.5} ry={3.1} transform={`translate(${s.x} ${s.y - 38}) rotate(${s.r})`} fill={s.k ? '#2b1a12' : '#fff2cc'} />)}
              <path d="M-230 -72C-140 -112 20 -124 120 -104" stroke="#fff3cf" strokeWidth={10} strokeLinecap="round" opacity={0.55} fill="none" />
            </g>
          </g>
        </g>
        {/* ambang batu */}
        <path d={`M0 ${BASE}H${W}V${H}H0Z`} fill="url(#slab)" />
        <ellipse cx={CX} cy={850} rx={620} ry={60} fill="url(#spill)" opacity={0.8 * glow} />
        {[200, 560, 980, 1400, 1760].map((x, i) => <path key={i} d={`M${x} ${BASE + 26}L${x + (x - CX) * 0.18} ${H}`} stroke="#201511" strokeWidth={6} />)}
        <path d={`M0 ${BASE + 26}H${W}`} stroke="#201511" strokeWidth={5} />
        {/* penyodok kayu */}
        <g transform="translate(1500 930) rotate(-6)"><ellipse cx={20} cy={54} rx={420} ry={22} fill="#000" opacity={0.35} /><path d="M-340 -8L60 -20V22L-340 12Z" fill="#a8703c" /><path d="M50 -52Q130 -78 330 -66Q372 -60 372 0Q372 56 330 62Q130 74 50 50Z" fill="#c78f55" /><path d="M80 -34Q200 -50 340 -42M80 0H356M80 32Q200 48 340 40" stroke="#9a642f" strokeWidth={4} fill="none" opacity={0.6} /></g>
        <g transform="translate(150 960)"><ellipse cx={8} cy={52} rx={130} ry={18} fill="#000" opacity={0.4} /><path d="M-104 -30Q-92 56 -40 58H40Q92 56 104 -30Z" fill="#d8c3a5" /><ellipse cy={-30} rx={104} ry={24} fill="#f3e4c8" /><ellipse cy={-32} rx={88} ry={18} fill="#fffaf0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
