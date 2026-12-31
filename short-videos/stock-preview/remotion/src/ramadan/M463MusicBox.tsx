import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak muzik mahogani terbuka: silinder berpin memetik sikat loyang, menara kecil berpusing di atasnya. */
const BX = 170, BW = 1080, BY = 560, CYX0 = 330, CYX1 = 1080, CYY = 700, CR = 82, TEETH = 26;
const TW = (CYX1 - CYX0 - 40) / TEETH;
const PINS = (() => { const r = mulberry32(14), o: {k: number; a: number}[] = []; for (let k = 0; k < TEETH; k++) { const n = 2 + Math.floor(r() * 3); for (let i = 0; i < n; i++) o.push({k, a: (i + r() * 0.8) / n}); } return o; })();
const hatch = (n: number, x: number, y: number, w: number, h: number, seed: number) => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => { const yy = y + ((i + 0.5) / n) * h, a = (r() - 0.5) * 8; return `M${x} ${yy}C${x + w * 0.3} ${yy + a} ${x + w * 0.6} ${yy - a} ${x + w} ${yy + a * 0.5}`; }).join(''); };
const MOTE = (() => { const r = mulberry32(77); return Array.from({length: 40}, () => ({x: 300 + r() * 900, p: r(), s: 2 + r() * 4, q: r(), k: r() > 0.5})); })();
const star = (R: number, q = 0.7) => 'M' + Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU, k = i % 2 ? R * q : R; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';

export const M463MusicBox: React.FC = () => {
  const t = useT(), TURN = 2;
  const pluck = (k: number) => PINS.filter((p) => p.k === k).reduce((s, p) => { const u = (((t * TURN + p.a) % 1) + 1) % 1; const d = u < 0.5 ? u : 9; return s + (d < 0.16 ? Math.exp(-d * 34) * Math.cos(d * 300) * 7 : 0) + (u > 0.965 ? -(u - 0.965) * 170 : 0); }, 0);
  const th = TAU * t;
  return (
    <AbsoluteFill style={{background: '#e9d6b0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".4" cy=".4" r=".85"><stop offset="0" stopColor="#fbf0d3" /><stop offset=".6" stopColor="#ead5a8" /><stop offset="1" stopColor="#b98f5c" /></radialGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9a4a2a" /><stop offset=".5" stopColor="#742f1a" /><stop offset="1" stopColor="#4a1a0f" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a5418" /><stop offset=".22" stopColor="#fff0b4" /><stop offset=".5" stopColor="#d9a441" /><stop offset="1" stopColor="#5e3b0e" /></linearGradient>
          <linearGradient id="co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e2ac" /><stop offset="1" stopColor="#b98434" /></linearGradient>
          <radialGradient id="ve" cx=".5" cy=".75" r=".8"><stop offset="0" stopColor="#1f7a6d" /><stop offset="1" stopColor="#0b3a38" /></radialGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".85" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
          <clipPath id="ld"><path d="M206 552V150C206 110 230 86 270 86H1150C1190 86 1214 110 1214 150V552Z" /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><g fill="none" stroke="#a27a45" strokeWidth={2} opacity={0.25}><path d={star(430)} transform="translate(1610 460)" /><path d={star(330)} transform="translate(1610 460)" /><path d={star(230)} transform="translate(1610 460)" /></g>
        <rect y={920} width={W} height={160} fill="#6d3d22" /><rect y={920} width={W} height={7} fill="#e0a86a" opacity={0.7} /><path d={hatch(12, 0, 930, W, 145, 3)} stroke="#3f1f0f" strokeWidth={2.4} fill="none" opacity={0.5} />
        <ellipse cx={710} cy={952} rx={660} ry={30} fill="#1c0b05" opacity={0.5} />
        {/* penutup */}
        <path d="M170 560V140C170 84 212 50 264 50H1156C1208 50 1250 84 1250 140V560Z" fill="url(#wd)" /><path d={hatch(20, 176, 56, 1068, 500, 9)} stroke="#2e0f07" strokeWidth={2} fill="none" opacity={0.35} />
        <g clipPath="url(#ld)"><rect x={200} y={80} width={1020} height={480} fill="url(#ve)" />
          {Array.from({length: 45}, (_, i) => { const x = 250 + (i % 9) * 116 + (Math.floor(i / 9) % 2) * 58, y = 120 + Math.floor(i / 9) * 96; return <g key={i} transform={`translate(${x} ${y})`} fill="none" stroke="#e8c16a" strokeWidth={2.2} opacity={0.28}><path d={star(34)} /><path d={star(16)} /></g>; })}
          <ellipse cx={710} cy={470} rx={430} ry={330} fill="url(#gw)" opacity={0.7 + 0.12 * wave(t, 2)} /></g>
        <path d="M206 552V150C206 110 230 86 270 86H1150C1190 86 1214 110 1214 150V552" fill="none" stroke="#e8b85a" strokeWidth={6} />
        {/* menara berpusing */}
        <g transform="translate(710 540)">
          <ellipse cy={6} rx={196} ry={30} fill="#5e3b0e" /><ellipse cy={-6} rx={196} ry={30} fill="#d9a441" /><ellipse cy={-9} rx={180} ry={25} fill="#f1cd78" />
          {Array.from({length: 24}, (_, i) => { const a = th + (i / 24) * TAU; return Math.cos(a) > 0 ? <circle key={i} cx={Math.sin(a) * 190} cy={-1 + Math.cos(a) * 29} r={5} fill="#fff3c8" /> : null; })}
          {[0, 1, 2, 3].map((k) => ({k, a: th + (k / 4) * TAU})).filter((m) => Math.cos(m.a) <= 0).map(({k, a}) => <g key={k} transform={`translate(${Math.sin(a) * 146} ${-10 + Math.cos(a) * 20}) scale(.92)`}><path d="M-11 0V-190L0 -226L11 -190V0Z" fill="#c9a26b" /><rect x={-16} y={-150} width={32} height={9} fill="#a97c3f" /></g>)}
          <path d="M-86 -8V-132H86V-8Z" fill="#fbf0d3" /><path d="M20 -8V-132H86V-8Z" fill="#cda978" opacity={0.6} />
          {Array.from({length: 8}, (_, i) => th * 1 + (i / 8) * TAU).map((a, i) => { const c = Math.cos(a); return c > 0.05 ? <path key={i} transform={`translate(${Math.sin(a) * 82} 0) scale(${c} 1)`} d="M-17 -10V-72C-17 -96 0 -104 0 -114C0 -104 17 -96 17 -72V-10Z" fill="#1f7a6d" stroke="#d9a441" strokeWidth={4} /> : null; })}
          <path d="M-96 -132H96V-146H-96Z" fill="#d9a441" /><path d="M-84 -146C-96 -230 -34 -262 0 -316C34 -262 96 -230 84 -146Z" fill="#d79c37" />
          {Array.from({length: 12}, (_, i) => th + (i / 12) * TAU).map((a, i) => Math.cos(a) > 0 ? <path key={i} d={`M${Math.sin(a) * 84} -146C${Math.sin(a) * 96} -230 ${Math.sin(a) * 34} -262 0 -312`} fill="none" stroke="#8f5f18" strokeWidth={3} opacity={0.7} /> : null)}
          <path d="M-56 -168C-62 -220 -30 -246 -10 -270" stroke="#fff2c0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
          <path d="M0 -316V-352" stroke="#8f5f18" strokeWidth={6} /><g transform={`translate(0 -374) scale(${Math.cos(th * 1)} 1)`}><path d="M8 -20A22 22 0 1 0 21 12A18 18 0 1 1 8 -20Z" fill="#f6d98a" stroke="#8f5f18" strokeWidth={2} /></g>
          {[0, 1, 2, 3].map((k) => ({k, a: th + (k / 4) * TAU})).filter((m) => Math.cos(m.a) > 0).map(({k, a}) => <g key={k} transform={`translate(${Math.sin(a) * 146} ${-10 + Math.cos(a) * 20})`}><path d="M-11 0V-190L0 -226L11 -190V0Z" fill="#fff6dc" /><path d="M3 0V-190L0 -226L11 -190V0Z" fill="#c9a26b" opacity={0.6} /><rect x={-16} y={-150} width={32} height={10} fill="#d9a441" /><rect x={-13} y={-60} width={26} height={7} fill="#d9a441" /></g>)}
        </g>
        {/* badan kotak + tetingkap mekanisme */}
        <rect x={BX - 20} y={BY - 14} width={BW + 40} height={390} rx={12} fill="url(#wd)" /><path d={hatch(26, BX - 16, BY - 10, BW + 32, 382, 5)} stroke="#2e0f07" strokeWidth={2.2} fill="none" opacity={0.4} /><rect x={BX - 20} y={BY - 14} width={BW + 40} height={9} rx={4} fill="#e7955f" opacity={0.7} />
        <rect x={270} y={592} width={870} height={296} rx={18} fill="#1d0a06" /><rect x={270} y={592} width={870} height={296} rx={18} fill="none" stroke="#e8b85a" strokeWidth={7} />
        <rect x={CYX0 - 34} y={CYY - 12} width={CYX1 - CYX0 + 68} height={24} fill="url(#br)" /><rect x={CYX0} y={CYY - CR} width={CYX1 - CYX0} height={CR * 2} rx={6} fill="url(#br)" />
        {[CYX0, CYX1 - 14].map((x) => <rect key={x} x={x} y={CYY - CR - 6} width={14} height={CR * 2 + 12} rx={4} fill="url(#br)" stroke="#5e3b0e" strokeWidth={2} />)}
        {PINS.map((p, i) => { const a = TAU * (t * TURN + p.a) + Math.PI / 2, y = Math.sin(a) * CR, z = -Math.cos(a), x = CYX0 + 20 + (p.k + 0.5) * TW; return z > -0.12 ? <g key={i}><rect x={x - 2.5} y={CYY + y - 4 + (y > 0 ? 3 : -3)} width={7} height={8} fill="#3d2407" opacity={0.6} /><rect x={x - 4} y={CYY + y - 5} width={7} height={9} rx={2} fill="#fff6cf" /></g> : null; })}
        {Array.from({length: TEETH}, (_, k) => { const y = pluck(k), x = CYX0 + 20 + k * TW, top = CYY + CR + 2; return <g key={k}><path d={`M${x + 2} ${top + y}H${x + TW - 3}L${x + TW - 3} 846H${x + 2}Z`} fill="url(#co)" stroke="#6b4512" strokeWidth={1.6} />{Math.abs(y) > 1.5 && <circle cx={x + TW / 2} cy={top + y} r={13} fill="url(#gw)" opacity={Math.min(1, Math.abs(y) / 4)} />}</g>; })}
        <rect x={CYX0} y={834} width={CYX1 - CYX0} height={36} rx={5} fill="url(#br)" />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${CYX0 + 60 + i * 157} 852)`}><circle r={11} fill="#8f5f18" /><path d="M-7 0H7" stroke="#3d2407" strokeWidth={3} transform={`rotate(${i * 40})`} /></g>)}
        {/* engkol */}
        <g transform={`translate(${BX + BW + 20} 740)`}><rect x={0} y={-11} width={52} height={22} fill="url(#br)" /><g transform={`translate(50 0)`}><path d={`M0 0L0 ${Math.cos(th * 2) * 108}`} stroke="#7a5418" strokeWidth={26} strokeLinecap="round" /><path d={`M0 0L0 ${Math.cos(th * 2) * 108}`} stroke="#e9bb58" strokeWidth={16} strokeLinecap="round" /><circle r={20} fill="#d9a441" stroke="#7a5418" strokeWidth={4} /><rect x={0} y={Math.cos(th * 2) * 108 - 15} width={74} height={30} rx={14} fill="#8f2f24" stroke="#4a1a0f" strokeWidth={3} /><rect x={8} y={Math.cos(th * 2) * 108 - 10} width={54} height={7} rx={3} fill="#f3a58a" opacity={0.7} /></g></g>
        {MOTE.map((m, i) => { const u = (t + m.p) % 1; return <path key={i} transform={`translate(${m.x + 40 * wave(t, 1, m.q)} ${600 - u * 560}) scale(${m.s * Math.sin(Math.PI * u) * 1.6})`} d="M0 -3L.7 -.7L3 0L.7 .7L0 3L-.7 .7L-3 0L-.7 -.7Z" fill="#fff0b4" />; })}
      </svg>
    </AbsoluteFill>
  );
};
