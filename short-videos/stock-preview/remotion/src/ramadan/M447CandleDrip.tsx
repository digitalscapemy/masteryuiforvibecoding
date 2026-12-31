import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Chiaroscuro: lilin besar masjid pada kaki loyang; titik lilin cair meluncur ke bawah dan bercantum. */
const CX = 640, TOP = 420, RW = 128, BOT = 960;
const R = mulberry32(1632);
const BR = Array.from({length: 170}, () => ({x: R() * W, y: R() * H, l: 70 + R() * 240, w: 14 + R() * 40, a: -0.5 + R() * 1, c: ['#3a2212', '#2a170d', '#4a2c16', '#1f120b', '#573519'][Math.floor(R() * 5)], o: 0.1 + R() * 0.22}));
const DR = [{x: -104, l: 250, w: 17, k: 1, p: 0.05}, {x: -66, l: 400, w: 22, k: 1, p: 0.52}, {x: -20, l: 190, w: 15, k: 2, p: 0.3}, {x: 22, l: 330, w: 20, k: 1, p: 0.8}, {x: 62, l: 230, w: 16, k: 2, p: 0.12}, {x: 100, l: 440, w: 19, k: 1, p: 0.33}];
const EM = Array.from({length: 30}, () => ({x: CX - 260 + R() * 760, y: 120 + R() * 760, p: R(), r: 1.4 + R() * 3}));
export const M447CandleDrip: React.FC = () => {
  const t = useT(), fl = 1 + 0.05 * wave(t, 5) + 0.035 * wave(t, 9, 0.2) + 0.02 * wave(t, 14, 0.5), bx = 17 * wave(t, 2) + 8 * wave(t, 5, 0.3), FY = TOP - 34;
  const flame = (w: number, h: number, dy = 0) => `M${CX} ${FY + dy}C${CX - w * 1.15} ${FY - h * 0.1 + dy} ${CX - w} ${FY - h * 0.42 + dy} ${CX - w * 0.34 + bx * 0.5} ${FY - h * 0.7 + dy}C${CX - w * 0.1 + bx * 0.8} ${FY - h * 0.85 + dy} ${CX + bx} ${FY - h * 0.94 + dy} ${CX + bx * 1.1} ${FY - h + dy}C${CX + w * 0.2 + bx} ${FY - h * 0.84 + dy} ${CX + w * 0.94 + bx * 0.4} ${FY - h * 0.5 + dy} ${CX + w} ${FY - h * 0.26 + dy}C${CX + w} ${FY - h * 0.06 + dy} ${CX + w * 0.5} ${FY + dy} ${CX} ${FY + dy}Z`;
  const drip = (x: number, y0: number, l: number, w: number) => `M${CX + x - w * 1.6} ${y0}C${CX + x - w * 0.7} ${y0 + 26} ${CX + x - w * 0.62} ${y0 + 50} ${CX + x - w * 0.6} ${y0 + l - w}C${CX + x - w * 1.05} ${y0 + l + w * 0.2} ${CX + x - w * 0.8} ${y0 + l + w * 1.3} ${CX + x} ${y0 + l + w * 1.3}C${CX + x + w * 0.8} ${y0 + l + w * 1.3} ${CX + x + w * 1.05} ${y0 + l + w * 0.2} ${CX + x + w * 0.6} ${y0 + l - w}C${CX + x + w * 0.62} ${y0 + 50} ${CX + x + w * 0.7} ${y0 + 26} ${CX + x + w * 1.6} ${y0}Z`;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" gradientUnits="userSpaceOnUse" cx={CX} cy={300} r={1250}><stop offset="0" stopColor="#8a5424" /><stop offset="0.28" stopColor="#4a2a13" /><stop offset="0.62" stopColor="#1d100a" /><stop offset="1" stopColor="#0a0605" /></radialGradient>
          <radialGradient id="ha" gradientUnits="userSpaceOnUse" cx={CX} cy={280} r={620}><stop offset="0" stopColor="#ffe3a0" stopOpacity={0.85} /><stop offset="0.22" stopColor="#ffb14d" stopOpacity={0.42} /><stop offset="1" stopColor="#ff8a2a" stopOpacity={0} /></radialGradient>
          <linearGradient id="wx" x1="0" x2="1"><stop offset="0" stopColor="#6e4a26" /><stop offset="0.2" stopColor="#d9b07a" /><stop offset="0.45" stopColor="#fbe9c4" /><stop offset="0.7" stopColor="#cfa069" /><stop offset="1" stopColor="#4a2d16" /></linearGradient>
          <linearGradient id="sss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc766" stopOpacity={0.95} /><stop offset="0.35" stopColor="#ff9d3c" stopOpacity={0.35} /><stop offset="1" stopColor="#1d0c04" stopOpacity={0.5} /></linearGradient>
          <linearGradient id="dp" x1="0" x2="1"><stop offset="0" stopColor="#b98a55" /><stop offset="0.35" stopColor="#fff3d6" /><stop offset="1" stopColor="#a87442" /></linearGradient>
          <linearGradient id="br" x1="0" x2="1"><stop offset="0" stopColor="#2e1a0a" /><stop offset="0.25" stopColor="#c98f3c" /><stop offset="0.42" stopColor="#ffe6a0" /><stop offset="0.62" stopColor="#a86d24" /><stop offset="1" stopColor="#1d0f06" /></linearGradient>
          <linearGradient id="f1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff7a1f" stopOpacity={0.5} /><stop offset="0.3" stopColor="#ffab3c" /><stop offset="0.75" stopColor="#ffd97a" /><stop offset="1" stopColor="#ffb84d" stopOpacity={0.75} /></linearGradient>
          <linearGradient id="f2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#5a7dff" stopOpacity={0.7} /><stop offset="0.2" stopColor="#fff0b8" stopOpacity={0.85} /><stop offset="1" stopColor="#fffdf0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BR.map((b, i) => <path key={i} d={`M${b.x} ${b.y}q${b.l / 2} ${b.a * 40} ${b.l} ${b.a * 70}`} stroke={b.c} strokeWidth={b.w} strokeLinecap="round" fill="none" opacity={b.o} />)}
        {/* lengkung samar di belakang */}
        <path d="M1050 1080V470C1050 280 1230 220 1420 90C1610 220 1790 280 1790 470V1080" fill="#0a0605" opacity={0.42} /><path d="M1050 1080V470C1050 280 1230 220 1420 90" fill="none" stroke="#b9772f" strokeWidth={5} opacity={0.32 * fl} />
        <circle cx={CX} cy={280} r={760} fill="url(#ha)" opacity={0.7 + 1.6 * (fl - 0.9)} />
        {EM.map((e, i) => <circle key={i} cx={e.x + 24 * wave(t, 1, e.p)} cy={e.y + 30 * wave(t, 1, e.p + 0.25)} r={e.r} fill="#ffd58a" opacity={0.25 + 0.25 * wave(t, 2, e.p)} />)}
        {/* meja */}
        <path d={`M0 1036H${W}V${H}H0Z`} fill="#160b06" /><path d={`M150 1038H1150`} stroke="#d9913c" strokeWidth={4} opacity={0.5 * fl} strokeLinecap="round" />
        {/* kaki loyang */}
        <path d={`M${CX - 250} 1062C${CX - 230} 1024 ${CX - 110} 1020 ${CX - 84} 984H${CX + 84}C${CX + 110} 1020 ${CX + 230} 1024 ${CX + 250} 1062C${CX + 120} 1084 ${CX - 120} 1084 ${CX - 250} 1062Z`} fill="url(#br)" /><path d={`M${CX - 206} 944C${CX - 190} 984 ${CX + 190} 984 ${CX + 206} 944L${CX + 180} 976C${CX + 90} 1002 ${CX - 90} 1002 ${CX - 180} 976Z`} fill="url(#br)" /><ellipse cx={CX} cy={944} rx={208} ry={30} fill="#8a5a1f" /><ellipse cx={CX} cy={942} rx={196} ry={25} fill="#3a200c" /><path d={`M${CX - 208} 944A208 30 0 0 0 ${CX + 208} 944`} stroke="#ffe6a0" strokeWidth={6} fill="none" opacity={0.75} />
        {/* lopak lilin */}
        <path d={`M${CX - 172} 944C${CX - 170} 918 ${CX - 130} 920 ${CX - 110} 926H${CX + 112}C${CX + 140} 918 ${CX + 172} 922 ${CX + 176} 946C${CX + 120} 968 ${CX - 110} 968 ${CX - 172} 944Z`} fill="#f0d3a0" /><path d={`M${CX - 160} 946C${CX - 90} 960 ${CX + 80} 962 ${CX + 164} 946`} stroke="#fff6de" strokeWidth={6} fill="none" opacity={0.65} strokeLinecap="round" />
        {/* badan lilin */}
        <path d={`M${CX - RW} ${TOP + 6}C${CX - RW - 7} ${TOP + 200} ${CX - RW + 6} ${TOP + 380} ${CX - RW - 4} ${BOT - 22}C${CX - 60} ${BOT + 6} ${CX + 60} ${BOT + 6} ${CX + RW + 4} ${BOT - 22}C${CX + RW - 6} ${TOP + 380} ${CX + RW + 7} ${TOP + 200} ${CX + RW} ${TOP + 6}Z`} fill="url(#wx)" /><path d={`M${CX - RW} ${TOP + 6}C${CX - RW - 7} ${TOP + 200} ${CX - RW + 6} ${TOP + 380} ${CX - RW - 4} ${BOT - 22}C${CX - 60} ${BOT + 6} ${CX + 60} ${BOT + 6} ${CX + RW + 4} ${BOT - 22}C${CX + RW - 6} ${TOP + 380} ${CX + RW + 7} ${TOP + 200} ${CX + RW} ${TOP + 6}Z`} fill="url(#sss)" opacity={0.75 * fl} />
        {/* jalur emas timbul */}
        {[700, 790].map((y) => <path key={y} d={`M${CX - RW - 1} ${y}Q${CX} ${y + 34} ${CX + RW + 1} ${y}`} stroke="#c98f3c" strokeWidth={8} fill="none" opacity={0.85} />)}{Array.from({length: 7}, (_, i) => { const u = (i - 3) / 3.5, x = CX + Math.sin(u * 1.35) * RW, y = 762 + 15 * Math.cos(u * 1.4), s = Math.cos(u * 1.35); return <path key={i} transform={`translate(${x} ${y}) scale(${s} 1)`} d="M0 -24L8 -8L24 0L8 8L0 24L-8 8L-24 0L-8 -8Z" fill="#c98f3c" opacity={0.9} />; })}
        {/* titisan beku + titik cair yang meluncur di atasnya */}
        {DR.map((d, i) => {
          const p = (t * d.k + d.p) % 1, e = p * p * (3 - 2 * p), y = TOP + 22 + e * (d.l + 2), s = Math.min(1, p / 0.14) * (1 - Math.max(0, (p - 0.9) / 0.1)), bulge = 1 + 0.12 * Math.max(0, 1 - Math.abs(((p + 0.06) % 1) - 0.04) / 0.05), sw = d.w;
          return (
            <g key={i}>
              <path d={drip(d.x, TOP + 4, d.l, sw * bulge)} fill="#3a1d0a" opacity={0.3} transform="translate(6 5)" /><path d={drip(d.x, TOP + 4, d.l, sw * bulge)} fill="url(#dp)" /><path d={`M${CX + d.x - sw * 0.2} ${TOP + 44}V${TOP + d.l}`} stroke="#fffaf0" strokeWidth={sw * 0.26} strokeLinecap="round" opacity={0.65} />
              {s > 0.02 && <g transform={`translate(${CX + d.x} ${y}) scale(${s})`}><path d={`M0 ${-sw * 2.3}C${-sw * 0.6} ${-sw * 1.4} ${-sw} ${-sw * 0.8} ${-sw} 0C${-sw} ${sw * 1.15} ${sw} ${sw * 1.15} ${sw} 0C${sw} ${-sw * 0.8} ${sw * 0.6} ${-sw * 1.4} 0 ${-sw * 2.3}Z`} fill="#fff1d2" /><path d={`M${-sw * 0.5} ${-sw * 0.4}C${-sw * 0.54} ${sw * 0.1} ${-sw * 0.4} ${sw * 0.4} ${-sw * 0.1} ${sw * 0.5}`} stroke="#fff" strokeWidth={sw * 0.3} strokeLinecap="round" fill="none" /><ellipse cx={sw * 0.35} cy={sw * 0.3} rx={sw * 0.3} ry={sw * 0.4} fill="#ffb95e" opacity={0.3} /></g>}
            </g>
          );
        })}
        {/* kawah cair */}
        <path d={`M${CX - RW - 5} ${TOP + 8}C${CX - RW - 9} ${TOP - 26} ${CX - 80} ${TOP - 34} ${CX} ${TOP - 32}C${CX + 84} ${TOP - 34} ${CX + RW + 9} ${TOP - 24} ${CX + RW + 5} ${TOP + 8}C${CX + 90} ${TOP + 42} ${CX - 90} ${TOP + 42} ${CX - RW - 5} ${TOP + 8}Z`} fill="#fff0cc" /><ellipse cx={CX} cy={TOP - 2} rx={102} ry={21} fill="#ffb84d" /><ellipse cx={CX} cy={TOP - 3} rx={92} ry={16} fill="#ffe09a" />{[0, 1].map((i) => { const p = (t * 2 + i / 2) % 1; return <ellipse key={i} cx={CX} cy={TOP - 3} rx={10 + p * 78} ry={2 + p * 13} fill="none" stroke="#fffbe8" strokeWidth={4 * (1 - p)} opacity={1 - p} />; })}
        <path d={`M${CX} ${TOP - 4}C${CX - 3} ${TOP - 26} ${CX + 5} ${TOP - 42} ${CX + 2} ${TOP - 64}`} stroke="#2a140a" strokeWidth={8} strokeLinecap="round" fill="none" />
        <path d={flame(52, 300 * fl)} fill="url(#f1)" opacity={0.92} /><path d={flame(30, 205 * fl, -4)} fill="url(#f2)" /><circle cx={CX + 2} cy={TOP - 66} r={5} fill="#ff6a1f" />
      </svg>
    </AbsoluteFill>
  );
};
