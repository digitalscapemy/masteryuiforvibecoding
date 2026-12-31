import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Buku timbul: lapisan kertas masjid Istanbul berdiri dari halaman satu demi satu, kemudian rebah semula. */
const INK = '#23424a', CR = '#fdf6e6', TE = '#2f8f8c', TD = '#1f6368', BR = '#c9563c', YL = '#f1b645', SK = '#a9d8d4';
const r = mulberry32(12);
const FIB = Array.from({length: 150}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}q${(r() * 20 - 10).toFixed(0)} ${(r() * 12 - 6).toFixed(0)} ${(r() * 40 - 20).toFixed(0)} ${(r() * 16 - 8).toFixed(0)}`).join('');
const e = (x: number) => { const k = Math.min(1, Math.max(0, x)); return k; };
const spring = (x: number) => { const k = e(x); return k >= 1 ? 1 : 1 - Math.exp(-5.2 * k) * Math.cos(k * 9.2) * (1 - k); };
const ease = (x: number) => { const k = e(x); return k * k * (3 - 2 * k); };
const dome = (x: number, y: number, a: number, h: number) => `M${x - a} ${y}C${x - a} ${y - h * 0.62} ${x - a * 0.55} ${y - h} ${x} ${y - h}S${x + a} ${y - h * 0.62} ${x + a} ${y}Z`;
const fin = (x: number, y: number, s: number) => `M${x - 2 * s} ${y}V${y - 22 * s}H${x + 2 * s}V${y}ZM${x + 12 * s} ${y - 52 * s}A${15 * s} ${15 * s} 0 1 1 ${x - 12 * s} ${y - 52 * s}A${13 * s} ${12 * s} 0 0 0 ${x + 12 * s} ${y - 52 * s}Z`;
const win = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}V${y - h * 0.6}Q${x} ${y - h * 1.25} ${x + w} ${y - h * 0.6}V${y}Z`;
const Min: React.FC<{x: number; h: number; c: string; s?: number}> = ({x, h, c, s = 1}) => <g><path d={`M${x - 13 * s} 0V${-h}H${x + 13 * s}V0Z`} fill={c} /><path d={`M${x + 3 * s} 0V${-h}H${x + 13 * s}V0Z`} fill={INK} opacity={0.12} />{[0.45, 0.68, 0.9].map((q) => <path key={q} d={`M${x - 21 * s} ${-h * q}H${x + 21 * s}L${x + 15 * s} ${-h * q + 13 * s}H${x - 15 * s}Z`} fill={CR} stroke={INK} strokeWidth={1.6} />)}<path d={`M${x - 15 * s} ${-h}L${x} ${-h - 92 * s}L${x + 15 * s} ${-h}Z`} fill={TD} /><path d={`M${x} ${-h - 92 * s}v${-14 * s}`} stroke={YL} strokeWidth={4} /></g>;

export const M128PopUpIstanbul: React.FC = () => {
  const t = (useT() + 0.42) % 1;
  // lapisan i: tegak = 1; rebah ke depan = 0
  const L = (i: number, base: number, node: React.ReactNode, shw: number, shc = 960) => {
    const up = spring((t - 0.06 - i * 0.04) / 0.26), dn = ease((t - 0.74 - (5 - i) * 0.022) / 0.13), q = Math.max(0, up * (1 - dn)), a = q * Math.PI / 2, k = Math.sin(a) * 0.97 - Math.cos(a) * 0.4;
    const show = Math.min(1, Math.max(0, (t - 0.03 - i * 0.01) / 0.04)) * (1 - Math.min(1, Math.max(0, (t - 0.94) / 0.04)));
    return (
      <g key={i}>
        <path d={`M${shc - shw} ${base}L${shc - shw + 70} ${base + 66 * Math.abs(Math.sin(a))}H${shc + shw + 90}L${shc + shw} ${base}Z`} fill="#6b4a34" opacity={0.2 * q} />
        <g transform={`translate(0 ${base}) scale(1 ${Math.abs(k) < 0.02 ? 0.02 : k})`} opacity={k < 0 ? show * 0.001 + (show > 0.5 ? 1 : show * 2) : 1}>{node}</g>
        <path d={`M${shc - shw} ${base}H${shc + shw}`} stroke="#fff" strokeWidth={4} opacity={0.8} />
      </g>
    );
  };
  const wv = wave(t, 2) * 10;
  return (
    <AbsoluteFill style={{background: '#d9b58a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="tb" cx="0.4" cy="0.3" r="0.95"><stop offset="0" stopColor="#f0d3a6" /><stop offset="0.6" stopColor="#dcb07a" /><stop offset="1" stopColor="#a5733f" /></radialGradient>
          <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe9e2" /><stop offset="0.5" stopColor="#e6f1e2" /><stop offset="1" stopColor="#fdf6e6" /></linearGradient>
          <linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3a24" stopOpacity="0" /><stop offset="1" stopColor="#5a3a24" stopOpacity="0.22" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#23424a" stopOpacity="0.16" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#tb)" />
        {Array.from({length: 13}, (_, i) => <path key={i} d={`M0 ${i * 90 + 20}Q600 ${i * 90 - 6 + (i % 3) * 16} 1920 ${i * 90 + 14}`} stroke="#8a5a2c" strokeWidth={3 + (i % 3)} fill="none" opacity={0.16} />)}
        {/* buku */}
        <path d="M290 548H1630L1890 1010H40Z" fill="#4a2c18" opacity={0.4} transform="translate(16 26)" /><path d="M290 540H1630L1880 1000L1868 1024H52L40 1000Z" fill={BR} /><path d="M306 546H1614L1850 990H70Z" fill="#e9dfc8" /><path d="M306 540H1614L1846 974H74Z" fill="url(#pg)" /><path d="M306 540H1614L1626 562H294Z" fill="#fff" opacity={0.5} />
        <path d="M212 716H1708" stroke="#8a6a4a" strokeWidth={4} opacity={0.35} /><path d="M222 698H1698L1708 716H212Z" fill="url(#fd)" />
        {[[250, 840, 0.7], [1500, 880, 0.9], [420, 930, 0.6], [1660, 800, 0.6]].map(([x, y, s], i) => <path key={i} d="M-60 0q15 -10 30 0t30 0t30 0t30 0" transform={`translate(${x} ${y}) scale(${s})`} stroke={TE} strokeWidth={5} fill="none" opacity={0.4} />)}
        {/* lapisan 0: langit + awan */}
        {L(0, 584, <g><path d="M330 0V-190Q360 -250 430 -236Q470 -330 590 -300Q660 -390 780 -340Q860 -430 980 -380Q1090 -440 1180 -356Q1290 -400 1350 -306Q1470 -330 1500 -236Q1570 -240 1590 -180V0Z" fill={SK} /><path d="M330 0V-90Q420 -150 520 -100Q640 -170 760 -110Q900 -170 1010 -110Q1150 -170 1250 -110Q1400 -160 1590 -90V0Z" fill="#c9e8e0" /></g>, 630)}
        {/* 1: kota + menara Galata jauh */}
        {L(1, 636, <g><path d="M300 0V-70H360V-96H420V-60H470V-110L500 -130L530 -110V-70H590V-90H650V-54H1260V-84H1320V-110H1380V-70H1440V-96H1500V-60H1620V0Z" fill="#e6a577" /><path d="M376 0V-190H440V0ZM366 -190H450V-204H366ZM384 -204V-232H432V-204ZM372 -232L408 -310L444 -232Z" fill={BR} />{[320, 480, 560, 620, 1290, 1350, 1410, 1470, 1560].map((x) => <path key={x} d={win(x, -18, 8, 26)} fill={CR} />)}{[-150, -110, -60].map((y) => <path key={y} d={win(408, y, 7, 24)} fill={CR} />)}</g>, 660)}
        {/* 2: menara belakang + kubah besar */}
        {L(2, 700, <g><Min x={560} h={360} c="#f0e2c6" /><Min x={1360} h={360} c="#f0e2c6" /><path d="M690 0V-190H1230V0Z" fill="#f4e6cb" /><path d={dome(960, -230, 196, 176)} fill={TE} /><path d={dome(960, -230, 196, 176)} fill="url(#lt)" /><path d="M752 -190V-236H1168V-190Z" fill={CR} stroke={INK} strokeWidth={2} />{Array.from({length: 13}, (_, i) => <path key={i} d={win(780 + i * 30, -194, 8, 28)} fill={TD} />)}<path d={fin(960, -404, 1.2)} fill={YL} stroke={YL} strokeWidth={3} /></g>, 440)}
        {/* 3: separuh kubah */}
        {L(3, 768, <g><Min x={650} h={300} c={CR} /><Min x={1270} h={300} c={CR} /><path d="M700 0V-150H1220V0Z" fill={CR} />{[800, 1120].map((x) => <g key={x}><path d={dome(x, -150, 92, 86)} fill="#4aa8a2" /><path d={dome(x, -150, 92, 86)} fill="url(#lt)" /><path d={fin(x, -234, 0.7)} fill={YL} stroke={YL} strokeWidth={2.5} /></g>)}<path d={dome(960, -156, 128, 118)} fill="#3a9c98" /><path d={dome(960, -156, 128, 118)} fill="url(#lt)" /><path d="M690 -150H1230V-138H690Z" fill={BR} />{Array.from({length: 9}, (_, i) => <path key={i} d={win(740 + i * 55, -50, 13, 52)} fill={i % 2 ? TE : YL} />)}</g>, 340)}
        {/* 4: serambi gerbang */}
        {L(4, 836, <g><path d="M560 0V-92H1360V0Z" fill="#f6dfb8" />{Array.from({length: 10}, (_, i) => <g key={i}><path d={dome(600 + i * 80, -92, 34, 32)} fill={i % 2 ? TE : BR} /><path d={win(600 + i * 80, 0, 25, 62)} fill={INK} opacity={0.82} /></g>)}<path d="M910 0V-128L960 -156L1010 -128V0Z" fill={CR} stroke={INK} strokeWidth={2.5} /><path d={win(960, 0, 28, 88)} fill={BR} /><path d="M556 -92H1364V-82H556Z" fill={YL} /></g>, 410)}
        {/* 5: laut, feri layar, tulip */}
        {L(5, 912, <g><path d={`M250 0V-26q25 -26 50 0t50 0${' t50 0'.repeat(26)}V0Z`} fill={TE} /><g transform={`translate(${520 + wv} -30) rotate(${wave(t, 2, 0.2) * 3})`}><path d="M-70 0H70L48 30H-48Z" fill={BR} /><path d="M-4 -6V-120L-62 -14ZM6 -6V-104L58 -14Z" fill={CR} stroke={INK} strokeWidth={2} /></g><path d={`M250 0V-8q25 -24 50 0t50 0${' t50 0'.repeat(26)}V0Z`} fill={TD} />{[1290, 1360, 1430, 1500, 1570].map((x, i) => <g key={x} transform={`translate(${x} 0) rotate(${wave(t, 2, i * 0.13) * 4})`}><path d="M-3 0V-70H3V0Z" fill="#4c8a4e" /><path d="M0 -10Q-26 -30 -20 -66Q-4 -40 0 -10Q8 -44 22 -60Q24 -28 0 -10Z" fill="#5fa65a" /><path d="M-19 -72Q-24 -108 -15 -122L-6 -106L0 -128L6 -106L15 -122Q24 -108 19 -72Q0 -60 -19 -72Z" fill={i % 2 ? YL : BR} /></g>)}</g>, 700)}
        <path d={FIB} stroke="#6b4a34" strokeWidth={1.4} fill="none" opacity={0.14} />
      </svg>
    </AbsoluteFill>
  );
};
