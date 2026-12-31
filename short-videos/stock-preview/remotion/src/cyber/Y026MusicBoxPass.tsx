import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(61), TX = 300, TW = 940, CYL = 540, RAD = 210, N = 22;
const PIN = Array.from({length: 74}, () => ({c: Math.floor(r() * N), a: Math.floor(r() * 30) / 30})).filter((p, i, A) => A.findIndex((q) => q.c === p.c && Math.abs(q.a - p.a) < 0.07) === i);
const NOTE = PIN.slice(0, 34);
/** Kotak muzik sebagai melodi rahsia: silinder berpin berputar, gigi sikat melentur bila dipetik, cahaya nada naik. */
export const Y026MusicBoxPass: React.FC = () => {
  const t = useT(), cw = TW / N, EDGE = 0.25;
  return (
    <AbsoluteFill style={{background: '#0c3b33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.45" cy="0.4" r="0.85"><stop offset="0" stopColor="#1f7563" /><stop offset="0.6" stopColor="#0f4a3f" /><stop offset="1" stopColor="#062620" /></radialGradient>
          <linearGradient id="cy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a3a12" /><stop offset="0.2" stopColor="#c48f3c" /><stop offset="0.34" stopColor="#fff0bf" /><stop offset="0.52" stopColor="#d9a54d" /><stop offset="0.85" stopColor="#7c5219" /><stop offset="1" stopColor="#3b2408" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7e8c90" /><stop offset="0.7" stopColor="#e4ecee" /><stop offset="1" stopColor="#ffffff" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f4c2c" /><stop offset="1" stopColor="#4b2212" /></linearGradient>
          <radialGradient id="nt"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.35" stopColor="#ffdc82" stopOpacity="0.8" /><stop offset="1" stopColor="#ffc24d" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#021410" stopOpacity="0.75" /><stop offset="1" stopColor="#021410" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 60}, (_, i) => <path key={i} d={`M${-60 + i * 36} 0q${10 + (i % 5) * 5} 540 0 1080`} stroke={i % 2 ? '#2e8b76' : '#04201a'} strokeWidth={9} fill="none" opacity={0.12} />)}
        <ellipse cx={790} cy={905} rx={800} ry={90} fill="url(#sh)" />
        {/* dasar kayu */}
        <rect x={130} y={230} width={1290} height={650} rx={36} fill="url(#wd)" /><rect x={130} y={230} width={1290} height={650} rx={36} fill="none" stroke="#e0a46c" strokeWidth={5} opacity={0.6} /><rect x={172} y={272} width={1206} height={566} rx={20} fill="#2a1208" />
        {Array.from({length: 9}, (_, i) => <path key={i} d={`M160 ${250 + i * 78}q600 ${(i % 3) * 8 - 8} 1230 4`} stroke="#3a180a" strokeWidth={3} fill="none" opacity={i === 0 || i === 8 ? 0.7 : 0} />)}
        <rect x={192} y={292} width={1166} height={526} rx={12} fill="#123f36" /><rect x={192} y={292} width={1166} height={526} rx={12} fill="none" stroke="#071f1a" strokeWidth={8} />
        {/* pendakap */}
        {[226, 1262].map((x) => <g key={x}><rect x={x} y={CYL - 120} width={64} height={240} rx={14} fill="#6e4815" /><rect x={x + 5} y={CYL - 116} width={54} height={230} rx={11} fill="#d9a54d" /><circle cx={x + 32} cy={CYL} r={24} fill="#6e4815" /><circle cx={x + 32} cy={CYL} r={15} fill="#fff0bf" /></g>)}
        {/* silinder */}
        <rect x={TX - 12} y={CYL - RAD + 26} width={TW + 24} height={RAD * 2} fill="#031a15" opacity={0.5} />
        <rect x={TX - 12} y={CYL - RAD} width={TW + 24} height={RAD * 2} rx={10} fill="url(#cy)" />
        {Array.from({length: N + 1}, (_, i) => <path key={i} d={`M${TX + i * cw} ${CYL - RAD}V${CYL + RAD}`} stroke="#5a3a12" strokeWidth={1.6} opacity={0.35} />)}
        {Array.from({length: 30}, (_, i) => { const a = TAU * ((i / 30 + t) % 1), c = Math.cos(a); return c > 0 && <path key={i} d={`M${TX} ${CYL + Math.sin(a) * RAD}h${TW}`} stroke="#5a3a12" strokeWidth={1.6} opacity={0.3 * c} />; })}
        {PIN.map((p, i) => { const a = TAU * ((p.a + t) % 1), c = Math.cos(a), y = CYL + Math.sin(a) * RAD, x = TX + (p.c + 0.5) * cw; return c > 0.02 && <g key={i}><ellipse cx={x + 4} cy={y + 9} rx={9} ry={9 * c + 2} fill="#3b2408" opacity={0.6} /><ellipse cx={x} cy={y - 4 + Math.sin(a) * 9} rx={8} ry={8 * (0.35 + 0.65 * c)} fill="#fff7dc" /><ellipse cx={x + 2} cy={y - 2 + Math.sin(a) * 9} rx={5} ry={5 * c} fill="#dba94f" /></g>; })}
        {/* sikat: hujung di bawah silinder (a = 0.25) */}
        <rect x={TX - 26} y={CYL + RAD + 52} width={TW + 52} height={62} rx={8} fill="#59666a" /><rect x={TX - 26} y={CYL + RAD + 52} width={TW + 52} height={14} rx={6} fill="#dfe7e9" />
        {Array.from({length: N}, (_, i) => {
          let b = 0, g = 0; for (const p of PIN) if (p.c === i) { const u = (((p.a + t - EDGE + 0.06) % 1) + 1) % 1; if (u < 0.06) b = Math.max(b, (u / 0.06) ** 2 * 18); else { const v = u - 0.06; if (v < 0.18) { b = b || 14 * Math.exp(-v * 26) * Math.cos(v * 420); g = Math.max(g, Math.exp(-v * 22)); } } }
          const x = TX + i * cw + 4, y0 = CYL + RAD - 46;
          return <g key={i}><path d={`M${x} ${CYL + RAD + 60}L${x + 3} ${y0 + b}h${cw - 14}L${x + cw - 8} ${CYL + RAD + 60}Z`} fill="url(#st)" stroke="#3d484b" strokeWidth={2.5} /><circle cx={x + cw / 2 - 4} cy={y0 + 10} r={64} fill="url(#nt)" opacity={g} /></g>;
        })}
        {Array.from({length: 7}, (_, i) => <g key={i}><circle cx={TX + 60 + i * 136} cy={CYL + RAD + 90} r={13} fill="#2c3638" /><circle cx={TX + 58 + i * 136} cy={CYL + RAD + 88} r={10} fill="#e4ecee" /><path d={`M${TX + 52 + i * 136} ${CYL + RAD + 88}h12`} stroke="#2c3638" strokeWidth={3} /></g>)}
        {/* nada cahaya */}
        {NOTE.map((p, i) => { const v = (((p.a + t - EDGE) % 1) + 1) % 1 / 0.62; if (v >= 1) return null; const x = TX + (p.c + 0.5) * cw + 40 * Math.sin(v * 5 + i), y = CYL + RAD - 60 - v * 680, o = Math.sin(Math.PI * Math.min(1, v * 1.02)) ** 0.7; return <g key={i} opacity={o}><circle cx={x} cy={y} r={34 * (1 - v * 0.4)} fill="url(#nt)" /><circle cx={x} cy={y} r={7 * (1 - v * 0.4)} fill="#fff" /></g>; })}
        {/* engkol */}
        <g transform={`translate(1452 ${CYL})`}><rect x={-150} y={-9} width={150} height={18} fill="#d9a54d" /><rect x={-150} y={-9} width={150} height={6} fill="#fff0bf" /><g transform={`rotate(0)`}><path d={`M0 0L0 ${Math.sin(TAU * t) * 130}`} stroke="#6e4815" strokeWidth={26} strokeLinecap="round" /><path d={`M0 0L0 ${Math.sin(TAU * t) * 130}`} stroke="#d9a54d" strokeWidth={18} strokeLinecap="round" /><rect x={-4} y={Math.sin(TAU * t) * 130 - 19} width={96} height={38} rx={17} fill="#8f2f2a" /><rect x={4} y={Math.sin(TAU * t) * 130 - 13} width={80} height={9} rx={4} fill="#e58a78" /></g></g>
        <rect x={1560} width={360} height={H} fill="#062620" opacity={0.12 + 0.02 * wave(t, 1)} />
      </svg>
    </AbsoluteFill>
  );
};
