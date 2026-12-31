import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Titisan dari paip tembaga ke kolam wuduk putih: riak elips merebak, minimal, cahaya pagi. */
const DX = 1290, DY = 800, SPOUT = 392, DROPS = 4; // titisan setiap loop
const FALL = 0.16; // bahagian fasa titisan jatuh
const CAU = (() => { const r = mulberry32(14); return Array.from({length: 60}, () => ({x: r() * W, y: 600 + r() ** 0.8 * 500, s: 0.5 + r(), p: r(), a: r() * 40 - 20})); })();

export const M008WuduRipples: React.FC = () => {
  const t = useT();
  const td = (t * DROPS + 0.1) % 1; // 0: titis mula jatuh, FALL: cecah
  const fall = td < FALL ? (td / FALL) ** 2 : -1, grow = td > 0.45 ? (td - 0.45) / 0.55 : 0;
  const rings: {r: number; o: number; w: number}[] = [];
  for (let k = 0; k < 14; k++) { const a = td - FALL + k; if (a < 0) continue; for (let j = 0; j < 3; j++) { const r = a * 300 - j * 44; if (r <= 2) continue; const o = Math.exp(-r / 560) * Math.min(1, r / 40) * (1 - j * 0.24) * Math.max(0, 1 - r / 1700); if (o > 0.015) rings.push({r, o, w: 15 + r * 0.012 - j * 3}); } }
  const spl = td >= FALL && td < FALL + 0.24 ? (td - FALL) / 0.24 : -1;
  return (
    <AbsoluteFill style={{background: '#e9f3f1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbfaf5" /><stop offset="1" stopColor="#d5dedb" /></linearGradient>
          <linearGradient id="wat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc9c8" /><stop offset="0.35" stopColor="#b5dedb" /><stop offset="1" stopColor="#e4f4f0" /></linearGradient>
          <linearGradient id="cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd9bb" /><stop offset="0.25" stopColor="#e29a6a" /><stop offset="0.6" stopColor="#a85a30" /><stop offset="1" stopColor="#5e2a14" /></linearGradient>
          <linearGradient id="cv" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd9bb" /><stop offset="0.35" stopColor="#dc9260" /><stop offset="1" stopColor="#5e2a14" /></linearGradient>
          <radialGradient id="drop" cx="0.35" cy="0.65" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#a9dcdc" /><stop offset="1" stopColor="#3f8f97" /></radialGradient>
          <radialGradient id="sun" cx="0.18" cy="0.1" r="0.8"><stop offset="0" stopColor="#fff3d6" stopOpacity="0.9" /><stop offset="1" stopColor="#fff3d6" stopOpacity="0" /></radialGradient>
          <clipPath id="pool"><path d="M0 600H1920V1080H0Z" /></clipPath>
        </defs>
        <rect width={W} height={620} fill="url(#wall)" />
        {/* jubin dinding timbul */}
        {Array.from({length: 26}, (_, i) => { const x = (i % 13) * 160 - 40 + (i > 12 ? 80 : 0), y = i > 12 ? 460 : 326; return <g key={i}><path d={`M${x} ${y}l80 -66l80 66l-80 66Z`} fill="#fff" opacity={0.65} /><path d={`M${x} ${y}l80 66l80 -66l-80 58Z`} fill="#a9bcb8" opacity={0.55} /></g>; })}
        <path d="M0 240H1920V256H0ZM0 536H1920V552H0Z" fill="#fff" /><path d="M0 256H1920V262H0ZM0 552H1920V560H0Z" fill="#a9bcb8" opacity={0.55} />
        <rect width={W} height={620} fill="url(#sun)" />
        <path d={`M${1180 + wave(t, 1) * 8} 0L${1480 + wave(t, 1) * 8} 0L${1920} 420V160Z`} fill="#fff" opacity={0.5} />
        <path d="M0 560H1920V606H0Z" fill="#f7f6f0" /><path d="M0 594H1920V606H0Z" fill="#9fb8b5" />
        <g clipPath="url(#pool)">
          <rect y={600} width={W} height={480} fill="url(#wat)" /><path d="M0 604H1920V650C1300 668 600 640 0 660Z" fill="#4f9ba0" opacity={0.35} />
          {CAU.map((c, i) => <path key={i} transform={`translate(${c.x + wave(t, 1, c.p) * 18} ${c.y}) scale(${c.s * (0.5 + (c.y - 560) / 420)}) rotate(${c.a * 0.3})`} d="M-90 0C-50 -14 -20 12 20 -2C46 -12 70 4 96 -4" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.18 + 0.16 * wave(t, 1 + (i % 2), c.p * 2)} />)}
          {/* pantulan paip */}
          <g opacity={0.33}>{Array.from({length: 15}, (_, i) => { const y = 612 + i * 13, w = 62 + (i > 9 ? 150 : 0); return <rect key={i} x={DX - w / 2 + (i > 9 ? 80 : 0) + wave(t, DROPS, i * 0.14) * (3 + i * 0.7)} y={y} width={w} height={12} rx={6} fill="#a85a30" />; })}</g>
          {rings.map((g, i) => <g key={i} fill="none">
            <ellipse cx={DX} cy={DY + g.w * 0.42} rx={g.r} ry={g.r * 0.34} stroke="#3d8d94" strokeWidth={g.w * 0.8} opacity={g.o * 0.42} />
            <ellipse cx={DX} cy={DY} rx={g.r} ry={g.r * 0.34} stroke="#ffffff" strokeWidth={g.w * 0.62} opacity={g.o * 0.95} />
          </g>)}
        </g>
        {/* mahkota percikan */}
        {spl >= 0 && <g><ellipse cx={DX} cy={DY} rx={30 + spl * 40} ry={(30 + spl * 40) * 0.34} fill="#3d8d94" opacity={0.4 * (1 - spl)} />
          <path d={`M${DX - 11 * (1 - spl)} ${DY + 2}C${DX - 5} ${DY - 60 * Math.sin(Math.PI * spl)} ${DX - 9} ${DY - 104 * Math.sin(Math.PI * spl)} ${DX} ${DY - 124 * Math.sin(Math.PI * spl)}C${DX + 9} ${DY - 104 * Math.sin(Math.PI * spl)} ${DX + 5} ${DY - 60 * Math.sin(Math.PI * spl)} ${DX + 11 * (1 - spl)} ${DY + 2}Z`} fill="url(#drop)" />
          {[-1, -0.55, 0.5, 1].map((k, i) => <circle key={i} cx={DX + k * 96 * spl} cy={DY - (96 - i * 12) * 4 * spl * (1 - spl) * 1.1} r={8 * (1 - spl)} fill="url(#drop)" />)}</g>}
        {/* paip */}
        <g>
          <path d="M1920 214H1560V286H1920Z" fill="url(#cu)" /><path d="M1548 200H1584V300H1548ZM1700 200H1722V300H1700Z" fill="url(#cv)" />
          <path d={`M1560 214H1420C1310 214 ${DX - 36} 246 ${DX - 36} ${SPOUT - 20}H${DX + 36}C${DX + 36} 300 1370 286 1430 286H1560Z`} fill="url(#cu)" /><path d={`M1550 230H1424C1340 232 ${DX - 14} 262 ${DX - 18} 356`} stroke="#fff0e0" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
          <path d={`M${DX - 48} ${SPOUT - 30}H${DX + 48}V${SPOUT - 4}H${DX - 48}Z`} fill="url(#cv)" /><ellipse cx={DX} cy={SPOUT - 4} rx={34} ry={6} fill="#3a1508" />
          {/* pemutar silang */}
          <path d="M1470 214V150H1500V214Z" fill="url(#cv)" /><g transform="translate(1485 142)"><rect x={-74} y={-13} width={148} height={26} rx={13} fill="url(#cu)" /><circle cx={-74} r={18} fill="url(#cv)" /><circle cx={74} r={18} fill="url(#cv)" /><circle r={22} fill="url(#cv)" /></g>
        </g>
        {/* titis tumbuh + jatuh */}
        {grow > 0 && <path d={`M${DX - 10 * grow} ${SPOUT - 4}C${DX - 26 * grow} ${SPOUT + 34 * grow} ${DX - 18 * grow} ${SPOUT + 60 * grow} ${DX} ${SPOUT + 60 * grow}C${DX + 18 * grow} ${SPOUT + 60 * grow} ${DX + 26 * grow} ${SPOUT + 34 * grow} ${DX + 10 * grow} ${SPOUT - 4}Z`} fill="url(#drop)" />}
        {fall >= 0 && <path transform={`translate(${DX} ${SPOUT + 36 + fall * (DY - SPOUT - 50)})`} d="M0 -34C8 -14 20 -2 20 10C20 24 10 30 0 30C-10 30 -20 24 -20 10C-20 -2 -8 -14 0 -34Z" fill="url(#drop)" />}
      </svg>
    </AbsoluteFill>
  );
};
