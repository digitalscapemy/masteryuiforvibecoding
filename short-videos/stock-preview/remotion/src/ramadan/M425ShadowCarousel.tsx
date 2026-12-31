import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lampu tidur silinder berputar; bentuk unta, kurma, kubah dan bintang bercahaya melintasi dinding bilik. */
const CX = 960, LY = 800;
const R = mulberry32(48);
const star = (r: number, n = 5, k = 0.44) => Array.from({length: n * 2}, (_, i) => { const a = (i * Math.PI) / n - Math.PI / 2, q = i % 2 ? r * k : r; return `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z';
// semua bentuk berdiri di y = 0
const CAMEL = 'M-112 0L-106 -70C-126 -92 -130 -120 -116 -140C-104 -156 -92 -150 -80 -150C-66 -192 -34 -204 -14 -166C-4 -148 4 -148 14 -164C34 -200 66 -188 76 -150C92 -146 104 -152 112 -172C120 -200 118 -226 134 -240C146 -252 166 -250 186 -238L184 -226L160 -220C146 -212 148 -190 142 -166C134 -132 116 -106 92 -98L88 -60L92 0H74L68 -62L60 -92C20 -84 -30 -84 -66 -92L-74 -58L-70 0H-88L-94 -56L-98 0Z';
const PALM = 'M-9 0C-4 -70 -14 -120 0 -178C-40 -190 -70 -176 -88 -140C-86 -186 -60 -212 -24 -204C-50 -226 -78 -226 -104 -210C-84 -246 -40 -250 -8 -214C-12 -248 -28 -266 -48 -274C-14 -282 12 -258 12 -220C34 -254 74 -254 98 -222C70 -230 48 -224 28 -204C62 -212 90 -190 92 -146C72 -178 46 -190 14 -178C6 -120 14 -70 11 0Z';
const DOME = 'M-120 0V-84H-104V-150L-94 -176L-84 -150V-84H-66C-70 -140 -30 -156 0 -200C30 -156 70 -140 66 -84H84V-150L94 -176L104 -150V-84H120V0H26V-34C26 -56 10 -62 0 -76C-10 -62 -26 -56 -26 -34V0Z';
const SH = [CAMEL, PALM, DOME, CAMEL, PALM, DOME];
const ST = Array.from({length: 26}, () => ({u: R(), y: 90 + R() * 260, r: 12 + R() * 26}));
export const M425ShadowCarousel: React.FC = () => {
  const t = useT(), P = 6;
  // dinding: x ikut tangen sudut lampu supaya bentuk melebar di tepi
  const wall = (u: number) => { const a = (u - 0.5) * 2.5; return {x: CX + Math.tan(a * 0.62) * 1480, sx: 1 + (a * 0.62) ** 2 * 0.8, dy: (a * a) * 34, o: Math.min(1, u * 7, (1 - u) * 7)}; };
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="wl" gradientUnits="userSpaceOnUse" cx={CX} cy={690} r={1200}><stop offset="0" stopColor="#8d5bb8" /><stop offset="0.4" stopColor="#5a3a94" /><stop offset="1" stopColor="#241a52" /></radialGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b5674a" /><stop offset="1" stopColor="#5e2d3e" /></linearGradient>
          <linearGradient id="cy"><stop offset="0" stopColor="#2a1c5a" /><stop offset="0.3" stopColor="#6d4bb0" /><stop offset="0.55" stopColor="#5a3a9a" /><stop offset="1" stopColor="#21164a" /></linearGradient>
          <linearGradient id="ins"><stop offset="0" stopColor="#ffc25a" /><stop offset="0.5" stopColor="#fffbd6" /><stop offset="1" stopColor="#ffb84d" /></linearGradient>
          <radialGradient id="ha"><stop offset="0" stopColor="#ffe9a6" stopOpacity={0.75} /><stop offset="1" stopColor="#ffc76a" stopOpacity={0} /></radialGradient>
          <clipPath id="cc"><path d={`M${CX - 118} ${LY - 236}A118 26 0 0 0 ${CX + 118} ${LY - 236}V${LY - 6}A118 26 0 0 1 ${CX - 118} ${LY - 6}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        <path d={Array.from({length: 17}, (_, i) => `M${i * 120} 0V880`).join('')} stroke="#ffffff" strokeWidth={34} opacity={0.022} />
        {/* bentuk cahaya */}
        <g fill="#ffd98a">
          {SH.map((d, i) => { const u = (((i / P + t * (3 / P)) % 1) + 1) % 1, w = wall(u); return <path key={i} d={d} transform={`translate(${w.x} ${650 + w.dy}) scale(${1.3 * w.sx} 1.3)`} opacity={w.o * (0.86 - Math.min(0.4, Math.abs(w.x - CX) / 2600))} />; })}
          {ST.map((s, i) => { const u = (s.u + t) % 1, w = wall(u); return <path key={i} d={star(s.r)} transform={`translate(${w.x} ${s.y - w.dy}) scale(${w.sx} 1) rotate(${wave(t, 1, s.u) * 14})`} opacity={w.o * (0.55 + 0.35 * wave(t, 2, s.u * 3))} />; })}
        </g>
        {/* meja */}
        <path d={`M0 870H${W}V${H}H0Z`} fill="url(#dk)" /><path d={`M0 872H${W}`} stroke="#ffcf9a" strokeWidth={6} opacity={0.65} /><path d={Array.from({length: 7}, (_, i) => `M0 ${905 + i * 26}C500 ${896 + i * 26} 1300 ${914 + i * 26} ${W} ${902 + i * 26}`).join('')} stroke="#4a2034" strokeWidth={3} fill="none" opacity={0.35} />
        <ellipse cx={CX} cy={890} rx={560} ry={70} fill="url(#ha)" opacity={0.8} />
        {/* blok mainan + buku */}
        <g strokeLinejoin="round"><g transform="translate(330 868)"><rect x={-150} y={-44} width={290} height={44} rx={6} fill="#3fa796" /><rect x={-136} y={-38} width={262} height={32} fill="#fff0d2" /><path d="M-150 -44H140V-34H-150Z" fill="#57c2af" /><rect x={-120} y={-92} width={250} height={48} rx={6} fill="#e2596a" /><rect x={-106} y={-85} width={222} height={34} fill="#fff0d2" /><path d="M-120 -92H130V-81H-120Z" fill="#f47c86" /></g>
          <g transform="translate(330 776)"><path d="M-62 0C-74 -40 -44 -74 0 -74C44 -74 74 -40 62 0Z" fill="#f6b84c" /><path d="M-62 0C-74 -40 -44 -74 0 -74" stroke="#ffe09a" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={star(20)} transform="translate(0 -34)" fill="#fff6d6" /></g>
          <g transform="translate(1570 868)"><rect x={-130} y={-104} width={104} height={104} rx={12} fill="#f6b84c" /><path d={star(34)} transform="translate(-78 -52)" fill="#fff6d6" /><rect x={-10} y={-104} width={104} height={104} rx={12} fill="#4aa8d8" /><path d="M42 -88L74 -52L42 -16L10 -52Z" fill="#fff6d6" /><rect x={-72} y={-208} width={104} height={104} rx={12} fill="#e2596a" transform="rotate(-6 -20 -156)" /><path d="M-6 -180A28 28 0 1 0 -2 -134A22 22 0 1 1 -6 -180Z" fill="#fff6d6" transform="rotate(-6 -20 -156)" /></g></g>
        {/* lampu */}
        <ellipse cx={CX} cy={LY - 110} rx={330} ry={300} fill="url(#ha)" opacity={0.7} />
        <path d={`M${CX - 130} ${LY + 60}C${CX - 130} ${LY + 88} ${CX + 130} ${LY + 88} ${CX + 130} ${LY + 60}L${CX + 118} ${LY - 6}H${CX - 118}Z`} fill="url(#cy)" /><path d={`M${CX - 126} ${LY + 36}C${CX - 60} ${LY + 58} ${CX + 60} ${LY + 58} ${CX + 126} ${LY + 36}`} stroke="#f6c76a" strokeWidth={8} fill="none" />
        <ellipse cx={CX} cy={LY - 236} rx={118} ry={26} fill="#fff6c4" />
        <path d={`M${CX - 118} ${LY - 236}A118 26 0 0 0 ${CX + 118} ${LY - 236}V${LY - 6}A118 26 0 0 1 ${CX - 118} ${LY - 6}Z`} fill="url(#cy)" />
        <g clipPath="url(#cc)">
          {SH.map((d, i) => { const a = (((i / P - t * (3 / P)) % 1) + 1) % 1 * TAU, z = Math.cos(a); return z > 0.04 && <path key={i} d={d} fill="url(#ins)" transform={`translate(${CX + Math.sin(a) * 118} ${LY - 44 + z * 26}) scale(${0.46 * z} 0.46)`} />; })}
          {Array.from({length: 12}, (_, i) => { const a = (((i / 12 - t * (3 / P)) % 1) + 1) % 1 * TAU, z = Math.cos(a); return z > 0.04 && <g key={i} fill="url(#ins)"><path d={star(12)} transform={`translate(${CX + Math.sin(a) * 118} ${LY - 200 + z * 26 + (i % 2) * 18}) scale(${z} 1)`} /><circle r={5} transform={`translate(${CX + Math.sin(a) * 118} ${LY - 20 + z * 26}) scale(${z} 1)`} /></g>; })}
        </g>
        <path d={`M${CX - 118} ${LY - 236}A118 26 0 0 0 ${CX + 118} ${LY - 236}M${CX - 118} ${LY - 6}A118 26 0 0 0 ${CX + 118} ${LY - 6}`} stroke="#f6c76a" strokeWidth={9} fill="none" />
      </svg>
    </AbsoluteFill>
  );
};
