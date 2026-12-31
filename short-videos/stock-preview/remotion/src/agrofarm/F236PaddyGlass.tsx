import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kaca berwarna: petak sawah berair dari udara, sungai berliku, cahaya bergerak menembusi setiap keping. */
const LEAD = '#17120f';
const yk = (k: number, x: number) => -190 + k * 138 + Math.sin(x / 400 + k * 0.6) * (74 - k * 2) + Math.sin(x / 230 + k * 1.9) * 24 + x * 0.05;
type Pane = {d: string; cx: number; cy: number; kind: number; h: number; r: number};
const GREEN = [[96, 176, 66], [60, 142, 74], [148, 200, 70], [40, 116, 84], [190, 214, 88]], BLUE = [[74, 168, 214], [120, 200, 226], [42, 124, 190], [168, 222, 230]], AMB = [[246, 184, 60], [232, 140, 44], [252, 214, 110]], RIV = [[24, 84, 168], [36, 110, 200], [20, 66, 140]];
const PANES: Pane[] = (() => {
  const r = mulberry32(23), o: Pane[] = [];
  for (let k = 0; k < 11; k++) {
    const riv = k === 6; let x = -160 - r() * 120, sl = 0;
    while (x < W + 160) {
      const w = riv ? 120 + r() * 90 : 170 + r() * 190, x1 = x + w, s0 = (r() - 0.5) * 130, up: string[] = [], dn: string[] = [], n = 10;
      for (let i = 0; i <= n; i++) { const xx = x + w * i / n, xd = x + sl + (w + s0 - sl) * i / n; up.push(`${xx.toFixed(1)} ${yk(k, xx).toFixed(1)}`); dn.unshift(`${xd.toFixed(1)} ${yk(k + 1, xd).toFixed(1)}`); }
      const v = r(), kind = riv ? 3 : v < 0.46 ? 0 : v < 0.82 ? 1 : 2;
      o.push({d: `M${up.join('L')}L${dn.join('L')}Z`, cx: x + w / 2, cy: (yk(k, x + w / 2) + yk(k + 1, x + w / 2)) / 2, kind, h: Math.floor(r() * 5), r: r()}); x = x1; sl = s0;
    }
  }
  return o;
})();
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.max(0, Math.min(255, v + (b[i] - v) * k)) | 0).join(',')})`;

export const F236PaddyGlass: React.FC = () => {
  const t = useT(), SX = 1510, SY = 250;
  const light = (x: number, y: number, p: number) => { const a = 0.5 + 0.5 * Math.sin(TAU * (x / 1500 + y / 2300 - t + p * 0.08)), b = 0.5 + 0.5 * Math.sin(TAU * (x / 620 - y / 800 + t * 2 + p * 0.3)); return a ** 3 * 0.72 + b ** 4 * 0.3; };
  return (
    <AbsoluteFill style={{background: LEAD}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[0, 1, 2, 3].map((k) => <radialGradient key={k} id={`g${k}`} cx={[0.3, 0.6, 0.4, 0.5][k]} cy={[0.3, 0.4, 0.7, 0.3][k]} r="0.85"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="0.45" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#000" stopOpacity="0.36" /></radialGradient>)}
          <pattern id="rip" width="150" height="110" patternUnits="userSpaceOnUse">{Array.from({length: 16}, (_, i) => { const r = mulberry32(i + 5), y = i * 7; return <path key={i} d={`M0 ${y}C40 ${y + r() * 10 - 5} 100 ${y + r() * 10 - 5} 150 ${y}`} stroke={i % 2 ? '#fff' : '#000'} strokeWidth={1.4 + r() * 2} fill="none" opacity={0.1} />; })}{Array.from({length: 9}, (_, i) => { const r = mulberry32(i + 50); return <ellipse key={i} cx={r() * 150} cy={r() * 110} rx={2 + r() * 3} ry={1.6 + r() * 2} fill="#fff" opacity={0.3} />; })}</pattern>
          <clipPath id="big"><ellipse cx={690} cy={470} rx={372} ry={222} /></clipPath>
          <radialGradient id="bg2" cx="0.45" cy="0.35" r="0.8"><stop offset="0" stopColor="#f4fdf6" /><stop offset="0.6" stopColor="#bfe6e4" /><stop offset="1" stopColor="#6fb8cc" /></radialGradient>
          <radialGradient id="sn"><stop offset="0" stopColor="#fff8d6" /><stop offset="0.6" stopColor="#ffd45c" /><stop offset="1" stopColor="#f08f2c" /></radialGradient>
        </defs>
        {PANES.map((p, i) => { const pal = [GREEN, BLUE, AMB, RIV][p.kind], c = pal[p.h % pal.length], l = light(p.cx, p.cy, p.r); return <path key={i} d={p.d} fill={mix(c.map((v) => v * 0.86), [255, 252, 190], l * 0.6)} />; })}
        {/* anak padi sebagai lukisan enamel pada petak hijau, awan pada petak biru */}
        {PANES.map((p, i) => p.kind === 0 ? <g key={i} opacity={0.6}>{[-1, 0, 1].map((a) => [-1, 0, 1].map((b) => { const sw = wave(t, 2, p.r + a * 0.1) * 3; return <path key={a + '-' + b} transform={`translate(${p.cx + a * 46 + (b % 2) * 14} ${p.cy + b * 28 + 8})`} d={`M0 6Q-3 -6 ${-9 + sw} -14M0 6Q0 -8 ${sw} -19M0 6Q4 -5 ${10 + sw} -12`} stroke="#123a22" strokeWidth={3} fill="none" strokeLinecap="round" />; }))}</g> : p.kind === 3 ? <path key={i} d={`M${p.cx - 60} ${p.cy + 6}q30 -${12 + 6 * wave(t, 2, p.r)} 60 0t60 0`} stroke="#bfe6ff" strokeWidth={4} fill="none" opacity={0.6} strokeLinecap="round" /> : null)}
        {PANES.map((p, i) => <path key={i} d={p.d} fill={`url(#g${i % 4})`} />)}
        <rect width={W} height={H} fill="url(#rip)" />
        {/* plumbum */}
        <g fill="none" strokeLinejoin="round">{PANES.map((p, i) => <path key={i} d={p.d} stroke={LEAD} strokeWidth={11} />)}{PANES.map((p, i) => <path key={i} d={p.d} stroke="#6b625a" strokeWidth={2.2} transform="translate(-1.6 -1.8)" opacity={0.8} />)}</g>
        {/* matahari bulat */}
        <circle cx={SX} cy={SY} r={212} fill={LEAD} />{Array.from({length: 16}, (_, i) => { const a = i / 16 * TAU, b = (i + 1) / 16 * TAU, l = 0.5 + 0.5 * Math.sin(TAU * (i / 8 - t * 2)); return <path key={i} d={`M${SX + Math.cos(a + 0.025) * 124} ${SY + Math.sin(a + 0.025) * 124}L${SX + Math.cos(a + 0.02) * 202} ${SY + Math.sin(a + 0.02) * 202}A202 202 0 0 1 ${SX + Math.cos(b - 0.02) * 202} ${SY + Math.sin(b - 0.02) * 202}L${SX + Math.cos(b - 0.025) * 124} ${SY + Math.sin(b - 0.025) * 124}A124 124 0 0 0 ${SX + Math.cos(a + 0.025) * 124} ${SY + Math.sin(a + 0.025) * 124}Z`} fill={mix(i % 2 ? [240, 120, 44] : [250, 190, 64], [255, 250, 214], l * 0.6)} />; })}
        <circle cx={SX} cy={SY} r={114} fill="url(#sn)" /><circle cx={SX} cy={SY} r={114} fill="#fff" opacity={0.16 + 0.14 * wave(t, 1)} /><path d={`M${SX - 60} ${SY - 50}A84 84 0 0 1 ${SX + 20} ${SY - 84}`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* petak besar terang: ruang teks */}
        <ellipse cx={690} cy={470} rx={388} ry={238} fill={LEAD} /><ellipse cx={690} cy={470} rx={372} ry={222} fill="url(#bg2)" />
        <g clipPath="url(#big)">{[0, 1].map((k) => { const x = ((t + k * 0.5) % 1) * 1500 - 60; return <path key={k} transform={`translate(${x} ${390 + k * 150}) scale(1.3)`} d="M-150 26C-160 0 -120 -14 -100 -6C-86 -40 -30 -44 -14 -16C14 -38 60 -26 64 0C100 -8 130 6 120 26Z" fill="#fff" opacity={0.62} />; })}<path d={`M300 ${640 + wave(t, 1) * 5}q50 -16 100 0t100 0t100 0t100 0t100 0t100 0t100 0`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.6} /><ellipse cx={690} cy={470} rx={372} ry={222} fill="url(#rip)" /></g>
        <ellipse cx={688} cy={468} rx={381} ry={231} fill="none" stroke="#6b625a" strokeWidth={2.4} opacity={0.9} />
        {/* pateri pada sambungan */}
        {PANES.filter((_, i) => i % 2).map((p, i) => { const s = p.d.slice(1).split('L')[0].split(' ').map(Number); return ((s[0] - 690) / 385) ** 2 + ((s[1] - 470) / 235) ** 2 < 1.1 || Math.hypot(s[0] - SX, s[1] - SY) < 220 ? null : <g key={i}><circle cx={s[0]} cy={s[1]} r={9.5} fill={LEAD} /><circle cx={s[0] - 2} cy={s[1] - 2.4} r={3} fill="#8d8379" opacity={0.7} /></g>; })}
        <path d={`M0 0H${W}V${H}H0ZM22 22V${H - 22}H${W - 22}V22Z`} fillRule="evenodd" fill={LEAD} />
      </svg>
    </AbsoluteFill>
  );
};
