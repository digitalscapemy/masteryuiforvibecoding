import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro mata kambing: anak mata mendatar segi empat mengecut dan mengembang, kelip, pantulan padang bergerak, bulu halus beralun. */
const r = mulberry32(96), EX = 1130, EY = 545, IR = 262;
const FIB = Array.from({length: 420}, () => ({a: r() * TAU, i: 0.2 + r() * 0.3, o: 0.72 + r() * 0.27, w: 1.2 + r() * 4, c: ['#ffe28a', '#f0a62c', '#b9641a', '#fff3c0', '#8a4312'][Math.floor(r() * 5)], q: 0.35 + r() * 0.55}));
/** Kelopak: atas dan bawah sebagai y(x) relatif EX,EY; k = buka 0..1. */
const UP = (x: number, k: number) => { const u = x / 470; return Math.abs(u) > 1 ? 20 + u * -34 : (-268 * k + 78 * (1 - k)) * Math.pow(1 - u * u, 0.62) + 20 - u * 34; };
const LO = (x: number) => { const u = x / 470; return Math.abs(u) > 1 ? 20 + u * -34 : 206 * Math.pow(1 - u * u, 0.7) + 20 - u * 34; };
type F = {x: number; y: number; l: number; w: number; c: string; j: number; a: number};
const FUR: F[] = Array.from({length: 2300}, () => { const x = -80 + r() * 2080, y = -60 + r() * 1220; return {x, y, l: 44 + r() * 80, w: 3 + r() * 6, j: r(), a: 0, c: ''}; }).filter((f) => { const dx = f.x - EX, dy = f.y - EY; return !(Math.abs(dx) < 480 && dy > UP(dx, 1) - 26 && dy < LO(dx) + 26); }).map((f) => {
  const dx = f.x - EX, dy = f.y - EY, d = Math.hypot(dx / 1.35, dy), an = Math.atan2(dy, dx / 1.3), n = Math.min(1, Math.max(0, (900 - d) / 600));
  // arah tumbuh: keluar dari mata, melentur ke kiri bawah jauh dari mata
  const a = an + (dy < 0 ? -0.5 : 0.5) * (dx < 0 ? 1 : -1) * 0.7 * n, dark = d < 390, white = f.x < 560 + 90 * Math.sin(f.y / 130);
  return {...f, a, c: dark ? ['#4a2a1a', '#6b4028', '#2c1810'][Math.floor(f.j * 3)] : white ? ['#fff6e6', '#ecd9bd', '#d6bd98', '#fffdf6'][Math.floor(f.j * 4)] : ['#b8733c', '#8f5429', '#d99a5c', '#75401f', '#eab87e'][Math.floor(f.j * 5)]};
}).sort((a, b) => Math.hypot((b.x - EX) / 1.35, b.y - EY) - Math.hypot((a.x - EX) / 1.35, a.y - EY));

export const F096GoatEye: React.FC = () => {
  const t = useT(), bump = (c: number, w: number) => { const d = Math.abs(t - c) / w; return d < 1 ? 0.5 + 0.5 * Math.cos(Math.PI * d) : 0; };
  const k = 1 - Math.max(bump(0.3, 0.032), bump(0.36, 0.028) * 0.8, bump(0.78, 0.034)) , look = wave(t, 1, 0.1) * 20 + wave(t, 2, 0.35) * 7, ly = wave(t, 1, 0.4) * 6;
  const dil = 0.5 + 0.5 * wave(t, 2, 0.05), PW = 168 + dil * 14, PH = 40 + dil * 34;
  const edge = (f: (x: number) => number) => Array.from({length: 49}, (_, i) => { const x = -470 + (i / 48) * 940; return `${(EX + x).toFixed(1)} ${(EY + f(x)).toFixed(1)}`; });
  const upE = edge((x) => UP(x, k)), loE = edge(LO), open = 'M' + upE.join('L') + 'L' + loE.slice().reverse().join('L') + 'Z';
  const px = EX + look, py = EY + ly;
  const pup = `M${-PW} ${-PH * 0.62}C${-PW * 0.6} ${-PH * 1.1} ${-PW * 0.2} ${-PH * 0.82} 0 ${-PH}C${PW * 0.2} ${-PH * 0.82} ${PW * 0.6} ${-PH * 1.1} ${PW} ${-PH * 0.62}C${PW * 1.13} ${-PH * 0.2} ${PW * 1.13} ${PH * 0.3} ${PW} ${PH * 0.7}C${PW * 0.6} ${PH * 1.06} ${-PW * 0.6} ${PH * 1.06} ${-PW} ${PH * 0.7}C${-PW * 1.13} ${PH * 0.3} ${-PW * 1.13} ${-PH * 0.2} ${-PW} ${-PH * 0.62}Z`;
  return (
    <AbsoluteFill style={{background: '#6b4028'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9c09a" /><stop offset="0.3" stopColor="#b88a5a" /><stop offset="0.45" stopColor="#7a4726" /><stop offset="1" stopColor="#8f5429" /></linearGradient>
          <radialGradient id="ir"><stop offset="0" stopColor="#ffdf80" /><stop offset="0.45" stopColor="#f2aa34" /><stop offset="0.8" stopColor="#c06f1c" /><stop offset="1" stopColor="#4a220c" /></radialGradient>
          <radialGradient id="ba" cx="0.5" cy="0.5" r="0.6"><stop offset="0.5" stopColor="#5a2f18" /><stop offset="1" stopColor="#1c0d07" /></radialGradient>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e6f5ff" /><stop offset="1" stopColor="#8fc4e8" /></linearGradient>
          <linearGradient id="sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#120604" stopOpacity="0.85" /><stop offset="1" stopColor="#120604" stopOpacity="0" /></linearGradient>
          <clipPath id="op"><path d={open} /></clipPath><clipPath id="ic"><circle cx={px} cy={py} r={IR} /></clipPath>
          <clipPath id="rf"><path d={`M${EX - 190} ${EY - 176}C${EX - 60} ${EY - 236} ${EX + 110} ${EY - 226} ${EX + 170} ${EY - 170}C${EX + 176} ${EY - 110} ${EX + 150} ${EY - 74} ${EX + 110} ${EY - 62}C${EX + 10} ${EY - 88} ${EX - 90} ${EY - 80} ${EX - 160} ${EY - 52}C${EX - 192} ${EY - 90} ${EX - 200} ${EY - 130} ${EX - 190} ${EY - 176}Z`} /></clipPath>
          <radialGradient id="vg" cx="0.58" cy="0.5" r="0.75"><stop offset="0.45" stopColor="#1a0a05" stopOpacity="0" /><stop offset="1" stopColor="#1a0a05" stopOpacity="0.62" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* bola mata */}
        <g clipPath="url(#op)"><rect x={EX - 500} y={EY - 320} width={1000} height={640} fill="url(#ba)" />
          <circle cx={px} cy={py} r={IR + 12} fill="#1c0d07" /><circle cx={px} cy={py} r={IR} fill="url(#ir)" />
          <g transform={`translate(${px} ${py})`}>{FIB.map((f, i) => { const c = Math.cos(f.a), s = Math.sin(f.a), w = 0.03 * wave(t, 2, f.i * 5), a = IR * (f.i + w), b = IR * f.o; return <path key={i} d={`M${c * a * 1.35} ${s * a * 0.8}Q${Math.cos(f.a + 0.05) * (a + b) * 0.55} ${Math.sin(f.a + 0.05) * (a + b) * 0.5} ${c * b} ${s * b}`} stroke={f.c} strokeWidth={f.w} opacity={f.q} fill="none" strokeLinecap="round" />; })}
            <path d={pup} fill="#ffe9a0" opacity={0.4} transform="scale(1.07 1.2)" /><path d={pup} fill="#070304" /><path d={`M${-PW * 0.84} ${PH * 0.56}Q0 ${PH * 1.0} ${PW * 0.84} ${PH * 0.56}`} stroke="#3f6f9a" strokeWidth={6} opacity={0.5} fill="none" /></g>
          {/* pantulan padang + awan */}
          <g clipPath="url(#rf)" opacity={0.74}><rect x={EX - 220} y={EY - 250} width={420} height={220} fill="url(#sk)" />{[0, 1, 2].map((i) => { const x = EX - 330 + ((t + i / 3) % 1) * 660; return <g key={i} fill="#fff"><ellipse cx={x} cy={EY - 178 + i * 14} rx={52} ry={15} /><ellipse cx={x + 16} cy={EY - 190 + i * 14} rx={30} ry={15} /></g>; })}<path d={`M${EX - 220} ${EY - 104}Q${EX - 80} ${EY - 146} ${EX + 40} ${EY - 116}T${EX + 220} ${EY - 124}V${EY}H${EX - 220}Z`} fill="#5f9a48" />{[-120, -60, 30, 90].map((x, i) => <g key={x}><rect x={EX + x - 2} y={EY - 128} width={4} height={18} fill="#4a2f1a" /><circle cx={EX + x + wave(t, 2, i * 0.2) * 1.6} cy={EY - 134} r={13} fill="#3a7434" /></g>)}</g>
          <ellipse cx={EX + 150} cy={EY + 96} rx={46} ry={17} fill="#fff" opacity={0.28} transform={`rotate(-30 ${EX + 150} ${EY + 96})`} />
          <path d={'M' + upE.join('L') + `L${EX + 470} ${EY + 60}L${EX - 470} ${EY + 60}Z`} fill="url(#sh)" opacity={0.7} transform="translate(0 6)" />
        </g>
        {/* kelopak atas menutup */}
        <path d={'M' + edge((x) => UP(x, 1) - 34).join('L') + 'L' + upE.slice().reverse().join('L') + 'Z'} fill="#7d4a29" />
        {k < 0.98 && Array.from({length: 46}, (_, i) => { const x = -430 + i * 19, y0 = UP(x, 1) - 20, y1 = UP(x, k); return <path key={i} d={`M${EX + x} ${EY + y0}Q${EX + x + 7} ${EY + (y0 + y1) / 2} ${EX + x - 5} ${EY + y1 - 8}`} stroke={i % 3 ? '#75401f' : '#a8683a'} strokeWidth={5 + (i * 7) % 6} opacity={0.4} fill="none" strokeLinecap="round" />; })}
        {/* bulu */}
        {FUR.map((f, i) => { const s = wave(t, 2, -f.x / 1500 - f.y / 1900 + f.j * 0.1) * 0.13, a = f.a + s, x2 = f.x + Math.cos(a) * f.l, y2 = f.y + Math.sin(a) * f.l, mx = f.x + Math.cos(a - 0.22) * f.l * 0.55, my = f.y + Math.sin(a - 0.22) * f.l * 0.55, nx = -Math.sin(a) * f.w * 0.5, ny = Math.cos(a) * f.w * 0.5; return <path key={i} d={`M${(f.x + nx).toFixed(1)} ${(f.y + ny).toFixed(1)}Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}Q${(mx - nx).toFixed(1)} ${(my - ny).toFixed(1)} ${(f.x - nx).toFixed(1)} ${(f.y - ny).toFixed(1)}Z`} fill={f.c} />; })}
        {/* garis kelopak + kelenjar air mata */}
        <path d={'M' + loE.join('L')} stroke="#1c0d07" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={'M' + loE.join('L')} stroke="#a8705a" strokeWidth={7} fill="none" strokeLinecap="round" transform="translate(0 -7)" opacity={0.75} /><path d={'M' + upE.join('L')} stroke="#120604" strokeWidth={28} fill="none" strokeLinecap="round" />
        <path d={`M${EX - 484} ${EY + 50}q-22 26 -10 60q18 -20 40 -34`} fill="#2c1810" />
        {/* bulu mata */}
        {Array.from({length: 25}, (_, i) => { const x = -400 + i * 34, u = x / 470, y = UP(x, k), a = -1.57 + u * 0.95 + (1 - k) * (2.3 - Math.abs(u) * 0.4) * (u < 0 ? -1 : 1) * 0.8 + wave(t, 2, i * 0.05) * 0.03, l = 84 + (i % 4) * 15; return <path key={i} d={`M${EX + x - 5} ${EY + y}Q${EX + x + Math.cos(a) * l * 0.5} ${EY + y + Math.sin(a) * l * 0.62} ${EX + x + Math.cos(a) * l + u * 24} ${EY + y + Math.sin(a) * l}Q${EX + x + Math.cos(a) * l * 0.5 + 9} ${EY + y + Math.sin(a) * l * 0.5} ${EX + x + 6} ${EY + y}Z`} fill="#160a06" />; })}
        <rect width={W} height={H} fill="url(#vg)" />
      </svg>
    </AbsoluteFill>
  );
};
