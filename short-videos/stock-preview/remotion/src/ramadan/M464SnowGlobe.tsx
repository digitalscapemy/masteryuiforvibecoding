import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bebola kaca di ambang tingkap senja: glitter emas berpusar mengelilingi masjid kecil. */
const CX = 960, CY = 480, R = 360;
type G = {a: number; q: number; y: number; s: number; k: number; c: string; p: number};
const GL: G[] = (() => { const r = mulberry32(63); return Array.from({length: 230}, () => ({a: r(), q: 0.12 + Math.sqrt(r()) * 0.84, y: r(), s: 2.4 + r() * 5, k: 1 + Math.floor(r() * 2), c: ['#ffe08a', '#fff6d6', '#ffc34d', '#bfe6ff'][Math.floor(r() * 4)], p: r()})); })();
const BOK = (() => { const r = mulberry32(6); return Array.from({length: 46}, () => ({x: r() * W, y: 330 + r() * 400, s: 10 + r() * 34, c: ['#ffc36b', '#ff9d5c', '#ffe0a3', '#9fc4ff'][Math.floor(r() * 4)], o: 0.12 + r() * 0.35, p: r()})); })();

export const M464SnowGlobe: React.FC = () => {
  const t = useT();
  const parts = GL.map((g) => { const u = (g.y + t) % 1, y = -0.93 + u * 1.55, hw = Math.sqrt(Math.max(0, 0.93 - y * y)) * g.q, a = TAU * (g.a + g.k * t + 0.25 * u); return {x: CX + Math.cos(a) * hw * R, y: CY + y * R + Math.sin(a) * hw * 46, z: Math.sin(a), s: g.s * (0.75 + 0.35 * Math.sin(a)) * Math.min(1, u * 9, (1 - u) * 9), c: g.c, f: 0.55 + 0.45 * Math.sin(TAU * (g.k * 5 * t + g.p))}; });
  const flakes = (front: boolean) => parts.filter((p) => p.z > 0 === front).map((p, i) => <path key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${p.s.toFixed(2)} ${(p.s * (0.35 + 0.65 * p.f)).toFixed(2)})`} d="M0 -1.5L1.1 0L0 1.5L-1.1 0Z" fill={p.c} opacity={0.55 + 0.45 * p.f} />);
  const win = (x: number, y: number, w: number, h: number, k: number) => <path key={`${x}${y}`} d={`M${x - w} ${y}V${y - h}Q${x - w} ${y - h - w} ${x} ${y - h - w * 1.6}Q${x + w} ${y - h - w} ${x + w} ${y - h}V${y}Z`} fill="#ffd778" opacity={0.85 + 0.15 * wave(t, 3, k)} />;
  return (
    <AbsoluteFill style={{background: '#24315e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1c2a5c" /><stop offset=".45" stopColor="#4a5793" /><stop offset=".72" stopColor="#d58a87" /><stop offset="1" stopColor="#ffc48a" /></linearGradient>
          <radialGradient id="in" cx=".5" cy=".42" r=".62"><stop offset="0" stopColor="#7f9fd6" /><stop offset=".55" stopColor="#2f4a8c" /><stop offset="1" stopColor="#101d49" /></radialGradient>
          <radialGradient id="rim"><stop offset=".84" stopColor="#fff" stopOpacity="0" /><stop offset=".95" stopColor="#dceaff" stopOpacity=".32" /><stop offset="1" stopColor="#fff" stopOpacity=".75" /></radialGradient>
          <radialGradient id="sh1" cx=".5" cy="1" r=".6"><stop offset="0" stopColor="#ffd38a" stopOpacity=".75" /><stop offset="1" stopColor="#ffd38a" stopOpacity="0" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3c1c12" /><stop offset=".3" stopColor="#a35a34" /><stop offset=".5" stopColor="#7e3f24" /><stop offset="1" stopColor="#2c120b" /></linearGradient>
          <linearGradient id="gd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7a4d12" /><stop offset=".3" stopColor="#ffe9a6" /><stop offset=".6" stopColor="#d49a36" /><stop offset="1" stopColor="#6b400d" /></linearGradient>
          <linearGradient id="dm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1c8a86" /><stop offset=".35" stopColor="#6fe0d0" /><stop offset="1" stopColor="#0d4a57" /></linearGradient>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e9e2f2" /><stop offset=".35" stopColor="#ffffff" /><stop offset="1" stopColor="#8f94c2" /></linearGradient>
          <linearGradient id="si" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0e3dc" /><stop offset="1" stopColor="#a98f94" /></linearGradient>
          <clipPath id="gb"><circle cx={CX} cy={CY} r={R - 4} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {BOK.map((b, i) => <circle key={i} cx={b.x} cy={b.y + 90} r={b.s} fill={b.c} opacity={b.o * (0.75 + 0.25 * wave(t, 2, b.p))} />)}
        <path d="M0 860V720Q300 660 620 730T1300 700T1920 720V860Z" fill="#28305c" opacity={0.75} />
        {/* bingkai tingkap */}
        <g fill="#e9dcd8"><rect x={0} y={0} width={70} height={860} /><rect x={W - 70} y={0} width={70} height={860} /><rect x={0} y={0} width={W} height={40} /></g><g fill="#a98f94" opacity={0.8}><rect x={62} y={40} width={10} height={820} /><rect x={W - 72} y={40} width={10} height={820} /><rect x={62} y={36} width={W - 124} height={10} /></g>
        <rect y={860} width={W} height={220} fill="url(#si)" /><rect y={856} width={W} height={10} fill="#fff" opacity={0.7} />
        <ellipse cx={CX + 60} cy={992} rx={420} ry={36} fill="#3a2340" opacity={0.45} />
        <circle cx={CX} cy={CY} r={R} fill="url(#in)" />
        <g clipPath="url(#gb)">
          {flakes(false)}
          <ellipse cx={CX} cy={CY + 330} rx={400} ry={150} fill="#dfe9ff" /><ellipse cx={CX - 60} cy={CY + 322} rx={330} ry={110} fill="#fff" /><rect x={CX - R} y={CY - 40} width={R * 2} height={R} fill="url(#sh1)" opacity={0.6} />
          <g transform={`translate(${CX} ${CY + 226})`}>
            {[-196, 196].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-19 10V-262H19V10Z" fill="url(#wl)" /><path d="M-26 -178H26V-164H-26ZM-26 -268H26V-254H-26Z" fill="url(#gd)" /><path d="M-19 -268C-22 -306 0 -322 0 -350C0 -322 22 -306 19 -268Z" fill="url(#dm)" /><circle cy={-354} r={5} fill="#ffe08a" />{win(0, -200, 6, 22, 0.1)}{win(0, -90, 6, 22, 0.5)}</g>)}
            <path d="M-150 16V-120H150V16Z" fill="url(#wl)" /><path d="M-160 -120H160V-134H-160Z" fill="url(#gd)" />
            {[-106, 106].map((x) => <path key={x} transform={`translate(${x} -134)`} d="M-40 0C-46 -40 -14 -54 0 -80C14 -54 46 -40 40 0Z" fill="url(#dm)" />)}
            <path d="M-78 -134V-166H78V-134Z" fill="url(#wl)" /><path d="M-84 -166C-100 -254 -34 -286 0 -342C34 -286 100 -254 84 -166Z" fill="url(#dm)" /><path d="M-48 -180C-58 -240 -24 -266 -8 -292" stroke="#d8fff6" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
            <path d="M0 -340V-368" stroke="#ffe08a" strokeWidth={5} /><path transform="translate(0 -386)" d="M7 -18A20 20 0 1 0 19 11A16 16 0 1 1 7 -18Z" fill="#ffe08a" />
            <path d="M-34 16V-52Q-34 -84 0 -104Q34 -84 34 -52V16Z" fill="#c98a2a" />{win(0, 16, 25, 62, 0)}{win(-92, -6, 15, 48, 0.3)}{win(92, -6, 15, 48, 0.7)}
          </g>
          <path d={`M${CX - R} ${CY + 262}Q${CX - 150} ${CY + 214} ${CX} ${CY + 246}T${CX + R} ${CY + 256}V${CY + R}H${CX - R}Z`} fill="#f4f8ff" />
          {flakes(true)}
        </g>
        <circle cx={CX} cy={CY} r={R} fill="url(#rim)" />
        <path d={`M${CX - 268} ${CY - 118}A294 294 0 0 1 ${CX - 92} ${CY - 280}C${CX - 170} ${CY - 236} ${CX - 226} ${CY - 180} ${CX - 268} ${CY - 118}Z`} fill="#fff" opacity={0.75} /><ellipse cx={CX - 288} cy={CY - 52} rx={9} ry={26} transform={`rotate(12 ${CX - 288} ${CY - 52})`} fill="#fff" opacity={0.6} />
        <path d={`M${CX + 306} ${CY + 90}A320 320 0 0 1 ${CX + 170} ${CY + 270}`} stroke="#ffd9b0" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.5} /><g opacity={0.16} fill="#fff"><path d={`M${CX + 120} ${CY - 270}L${CX + 210} ${CY - 220}L${CX + 200} ${CY - 110}L${CX + 104} ${CY - 150}Z`} /></g>
        <path d={`M${CX - 236} ${CY + 280}Q${CX} ${CY + 340} ${CX + 236} ${CY + 280}L${CX + 256} ${CY + 330}Q${CX} ${CY + 392} ${CX - 256} ${CY + 330}Z`} fill="url(#gd)" /><path d={`M${CX - 252} ${CY + 328}Q${CX} ${CY + 390} ${CX + 252} ${CY + 328}L${CX + 316} ${CY + 470}Q${CX} ${CY + 552} ${CX - 316} ${CY + 470}Z`} fill="url(#wd)" /><path d={`M${CX - 316} ${CY + 470}Q${CX} ${CY + 552} ${CX + 316} ${CY + 470}V${CY + 494}Q${CX} ${CY + 578} ${CX - 316} ${CY + 494}Z`} fill="url(#gd)" />
        {[-2, -1, 0, 1, 2].map((i) => <path key={i} transform={`translate(${CX + i * 104} ${CY + 440 - Math.abs(i) * Math.abs(i) * 6}) scale(${1 - Math.abs(i) * 0.12} 1)`} d="M0 -34L9 -10L32 0L9 10L0 34L-9 10L-32 0L-9 -10Z" fill="url(#gd)" />)}
      </svg>
    </AbsoluteFill>
  );
};
