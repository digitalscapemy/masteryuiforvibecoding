import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Lukisan minyak berbingkai emas; petak piksel terangkat seperti ubin membuka corak bercahaya di bawah cat. */
const FX = 800, FY = 130, FW = 930, FH = 760, r0 = mulberry32(55), G = 31, NX = FW / G, NY = Math.round(FH / G);
const STK = (() => { const o: {x: number; y: number; l: number; w: number; a: number; c: string}[] = []; const pk = (a: string[]) => a[Math.floor(r0() * a.length)];
  for (let i = 0; i < 560; i++) { const x = r0() * FW, y = r0() * FH, v = y / FH, hill = 0.52 + 0.08 * Math.sin(x / 110), near = 0.74 + 0.05 * Math.sin(x / 90 + 2); let c: string, a = (r0() - 0.5) * 24, l = 40 + r0() * 60, w = 13 + r0() * 14; const sun = Math.hypot(x - 640, y - 230);
    if (sun < 62) c = pk(['#fff3c0', '#ffe28a']); else if (v < hill) { c = sun < 180 ? pk(['#ffd27a', '#f9b85c', '#f7c98a']) : v < 0.24 ? pk(['#5f93bf', '#7fb0cf', '#4a7dac', '#8fb8cc']) : pk(['#e9c493', '#c9c4b0', '#a8c0c4', '#f0d3a0']); a = Math.sin(x / 120 + y / 70) * 18; } else if (v < near) { c = pk(['#5f8f5a', '#4a7a54', '#7fa85e', '#3f6a58']); a = Math.cos(x / 110) * -20; } else { c = Math.abs(x - 300 - (y - 560) * 1.1) < 60 ? pk(['#6fa8c0', '#8fc4d0', '#4f88a8']) : pk(['#8f9a3f', '#b5a848', '#6f7f35', '#c9a53f', '#a8642f']); l = 26 + r0() * 34; a = 70 + (r0() - 0.5) * 40; if (Math.abs(x - 300 - (y - 560) * 1.1) < 60) a = 4; } o.push({x, y, l, w, a, c}); } return o.sort((p, q) => p.y - q.y); })();
const TREE = Array.from({length: 74}, () => { const a = r0() * TAU, q = Math.sqrt(r0()); return {x: 180 + 118 * q * Math.cos(a), y: 380 + 100 * q * Math.sin(a), w: 22 + r0() * 22, a: r0() * 180, c: ['#3f5f34', '#5f7f3a', '#8f9a45', '#2f4a30', '#c08f3a'][Math.floor(r0() * 5)]}; });
const Paint: React.FC = React.memo(() => <g><rect width={FW} height={FH} fill="#a8b8a0" />{STK.map((s, i) => <g key={i} transform={`translate(${s.x} ${s.y}) rotate(${s.a})`}><rect x={-s.l / 2} y={-s.w / 2} width={s.l} height={s.w} rx={s.w / 2} fill={s.c} /><path d={`M${-s.l / 2 + 5} ${-s.w * 0.24}H${s.l / 2 - 5}`} stroke="#fff" strokeWidth={2} opacity={0.2} /></g>)}<path d="M168 640C176 560 160 480 172 420H200C196 500 206 560 214 640Z" fill="#4a3322" />{TREE.map((s, i) => <ellipse key={i} cx={s.x} cy={s.y} rx={s.w} ry={s.w * 0.5} fill={s.c} transform={`rotate(${s.a} ${s.x} ${s.y})`} />)}</g>);
const CELL = Array.from({length: NX * NY}, (_, k) => ({i: k % NX, j: Math.floor(k / NX), e: r0()}));
const code = (i: number, j: number) => { const d = Math.max(Math.abs(i - 14.5), Math.abs(j - 11.5)); return d > 8 ? 0 : Math.floor(d) % 3 === 1 ? (i * 7 + j * 3) % 9 === 0 ? 0 : 1 : (i * 5 + j * 11 + i * j) % 4 === 0 ? 2 : 0; };
export const Y463HiddenPicture: React.FC = () => {
  const t = (useT() + 0.35) % 1, sm = (x: number) => { const c = Math.max(0, Math.min(1, x)); return c * c * (3 - 2 * c); };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#4a5a52'}}>
      <defs>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5f7568" /><stop offset="1" stopColor="#2f3f38" /></linearGradient><radialGradient id="sp" cx="0.65" cy="0.25" r="0.7"><stop offset="0" stopColor="#fff0c4" stopOpacity="0.5" /><stop offset="1" stopColor="#fff0c4" stopOpacity="0" /></radialGradient>
        <linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff0b0" /><stop offset="0.3" stopColor="#c9983a" /><stop offset="0.55" stopColor="#f6dc8a" /><stop offset="1" stopColor="#7a5414" /></linearGradient>
        <radialGradient id="ug"><stop offset="0" stopColor="#1f6f78" /><stop offset="1" stopColor="#072a33" /></radialGradient>
        <clipPath id="fc"><rect width={FW} height={FH} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#wl)" />{Array.from({length: 17}, (_, i) => <path key={i} d={`M${i * 120} 0V880`} stroke="#fff" strokeWidth={i % 2 ? 2 : 34} opacity={0.035} />)}<rect y={890} width={W} height={190} fill="#4a2f1f" /><rect y={876} width={W} height={26} fill="#d9ccb0" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 240 - 60} 902L${i * 270 - 160} 1080`} stroke="#2f1c12" strokeWidth={5} />)}<rect width={W} height={H} fill="url(#sp)" />
      <rect x={FX - 70} y={FY - 70} width={FW + 140} height={FH + 140} fill="#0f1a15" opacity={0.45} transform="translate(26 34)" />
      <path d={`M${FX - 74} ${FY - 74}h${FW + 148}v${FH + 148}h${-FW - 148}Z`} fill="url(#gd)" /><path d={`M${FX - 74} ${FY - 74}l74 74v${FH}l-74 74Z`} fill="#fff" opacity={0.16} /><path d={`M${FX + FW + 74} ${FY - 74}l-74 74v${FH}l74 74Z`} fill="#4a2f06" opacity={0.26} /><path d={`M${FX - 74} ${FY + FH + 74}l74 -74h${FW}l74 74Z`} fill="#4a2f06" opacity={0.36} />{[62, 40, 16].map((q) => <rect key={q} x={FX - q} y={FY - q} width={FW + 2 * q} height={FH + 2 * q} fill="none" stroke={q === 40 ? '#fff3c0' : '#6a4710'} strokeWidth={q === 40 ? 6 : 4} opacity={0.75} />)}
      {[...Array(15)].flatMap((_, i) => [-1, 1].map((s) => <circle key={`${i}${s}`} cx={FX + (i * FW) / 14} cy={s < 0 ? FY - 51 : FY + FH + 51} r={8} fill="#fff0b0" stroke="#7a5414" strokeWidth={3} />))}
      <g transform={`translate(${FX} ${FY})`}><g clipPath="url(#fc)"><Paint />
        {CELL.map((c, k) => { const v = code(c.i, c.j), d = Math.hypot(c.i - 14.5, c.j - 11.5); if (d > 11.4) return null; const p = sm((t - 0.06 - d * 0.017 - c.e * 0.03) / 0.08) * (1 - sm((t - 0.62 - d * 0.017 - c.e * 0.03) / 0.08)); if (p < 0.01) return null; const x = c.i * G, y = c.j * G, pul = 0.65 + 0.35 * wave(t, 3, -d * 0.09), s = (G / 2) * p; return <g key={k}><rect x={x + G / 2 - s} y={y + G / 2 - s} width={2 * s + 0.6} height={2 * s + 0.6} fill="#0a333d" />{v > 0 && <rect x={x + G / 2 - s * 0.76} y={y + G / 2 - s * 0.76} width={s * 1.52} height={s * 1.52} rx={4} fill={v === 1 ? '#7ff5e2' : '#ffd76a'} opacity={pul} />}{p < 0.97 && <rect x={x + 3 + 9 * (1 - p)} y={y - 34 * p} width={(G - 6) * (1 - p * 0.75)} height={(G - 6) * (1 - p * 0.75)} fill={['#c9a53f', '#7fb0cf', '#5f8f5a', '#e9c493'][Math.floor(c.e * 4)]} opacity={1 - p} transform={`rotate(${90 * p} ${x + G / 2} ${y})`} />}</g>; })}
        <path d={`M${-400 + 1900 * ((t * 1) % 1)} -20l-260 820h150l260 -820Z`} fill="#fff" opacity={0.1} /></g></g>
      {/* lampu galeri */}
      <path d={`M${FX + FW / 2} 0V26`} stroke="#2f1c12" strokeWidth={13} /><rect x={FX + FW / 2 - 170} y={22} width={340} height={24} rx={12} fill="url(#gd)" /><rect x={FX + FW / 2 - 156} y={42} width={312} height={7} rx={3} fill="#fff8dc" />
    </svg>
  );
};
