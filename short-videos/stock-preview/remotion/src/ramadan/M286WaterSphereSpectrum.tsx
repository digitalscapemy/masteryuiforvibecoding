import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Eksperimen pelangi al-Farisi: sinar putih menembusi sfera kaca berisi air, dibiaskan dan berpecah menjadi spektrum. */
const CX = 760, CY = 500, R = 236;
const rn = mulberry32(29);
const COL = ['#ff3b3b', '#ff7a2e', '#ffc533', '#7be04a', '#2fd6c4', '#3a8cff', '#7a55ff', '#c04bff'];
const MOTE = Array.from({length: 70}, () => ({u: rn(), v: rn() - 0.5, s: 1 + rn() * 2.6, k: 1 + Math.floor(rn() * 2), p: rn()}));
const BUB = Array.from({length: 26}, () => ({x: (rn() - 0.5) * 1.3, p: rn(), s: 2 + rn() * 5, k: 1 + Math.floor(rn() * 2)}));
/** biasan 2D: kembali titik keluar dan arah */
const trace = (y0: number, a: number, n: number) => {
  let px = -900, py = y0 - Math.tan(a) * 900, dx = Math.cos(a), dy = Math.sin(a);
  const hit = (far: boolean) => { const b = px * dx + py * dy, c = px * px + py * py - R * R, q = Math.sqrt(Math.max(0, b * b - c)); const s = -b + (far ? q : -q); px += dx * s; py += dy * s; };
  const bend = (r: number, inn: boolean) => { let nx = px / R, ny = py / R; if (!inn) { nx = -nx; ny = -ny; } const c = -(nx * dx + ny * dy), k = 1 - r * r * (1 - c * c), m = r * c - Math.sqrt(Math.max(0, k)); dx = r * dx + m * nx; dy = r * dy + m * ny; };
  const s0 = [px, py]; hit(false); const p1 = [px, py]; bend(1 / n, true); hit(true); const p2 = [px, py]; bend(n, false); return {s0, p1, p2, d: [dx, dy]};
};

export const M286WaterSphereSpectrum: React.FC = () => {
  const t = useT();
  const y0 = -128 + 26 * wave(t, 1), a = 0.1 + 0.035 * wave(t, 1, 0.25);
  const rs = COL.map((_, i) => trace(y0, a, 1.29 + i * 0.022)), L = 1250;
  const end = (r: (typeof rs)[0]) => [r.p2[0] + r.d[0] * L, r.p2[1] + r.d[1] * L];
  const m = trace(y0, a, 1.35), P = (p: number[]) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  return (
    <AbsoluteFill style={{background: '#050608'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.45" r="0.85"><stop offset="0" stopColor="#1a2630" /><stop offset="0.5" stopColor="#0c1217" /><stop offset="1" stopColor="#040506" /></radialGradient>
          <radialGradient id="gs" cx="0.38" cy="0.32" r="0.72"><stop offset="0" stopColor="#d9f6ff" stopOpacity="0.2" /><stop offset="0.6" stopColor="#6fb4c9" stopOpacity="0.12" /><stop offset="0.92" stopColor="#8fd4e6" stopOpacity="0.3" /><stop offset="1" stopColor="#e6fbff" stopOpacity="0.7" /></radialGradient>
          <linearGradient id="bm" gradientUnits="userSpaceOnUse" x1={-760} y1="0" x2={-R * 0.7} y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.35" /><stop offset="1" stopColor="#fff" stopOpacity="0.95" /></linearGradient>
          <linearGradient id="br" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3a2208" /><stop offset="0.35" stopColor="#f3c878" /><stop offset="0.6" stopColor="#a86f28" /><stop offset="1" stopColor="#241303" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a2719" /><stop offset="1" stopColor="#0b0705" /></linearGradient>
          <radialGradient id="ht"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          {COL.map((c, i) => <linearGradient key={i} id={`s${i}`} gradientUnits="userSpaceOnUse" x1={m.p2[0]} y1={m.p2[1]} x2={end(rs[i])[0]} y2={end(rs[i])[1]}><stop offset="0" stopColor={c} stopOpacity="0.9" /><stop offset="0.6" stopColor={c} stopOpacity="0.5" /><stop offset="1" stopColor={c} stopOpacity="0.2" /></linearGradient>)}
          <clipPath id="sp"><circle r={R} /></clipPath><linearGradient id="wtr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fd4e6" stopOpacity="0.25" /><stop offset="1" stopColor="#1b5a78" stopOpacity="0.5" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <path d="M0 868C600 856 1300 856 1920 868V1080H0Z" fill="url(#tb)" /><path d="M0 868C600 856 1300 856 1920 868" stroke="#c48a52" strokeWidth={3} fill="none" opacity={0.6} />
        <ellipse cx={CX} cy={952} rx={280} ry={30} fill="#000" opacity={0.7} />
        {/* dudukan tiga kaki */}
        <path d={`M${CX - 44} ${CY + R + 18}H${CX + 44}L${CX + 26} 850H${CX - 26}Z`} fill="url(#br)" /><path d={`M${CX - 190} 948C${CX - 170} 880 ${CX - 60} 890 ${CX - 30} 844H${CX + 30}C${CX + 60} 890 ${CX + 170} 880 ${CX + 190} 948H${CX + 150}C${CX + 130} 914 ${CX - 130} 914 ${CX - 150} 948Z`} fill="url(#br)" />
        <g transform={`translate(${CX} ${CY})`}>
          {/* tiub sumber cahaya */}
          <g transform={`translate(-560 ${y0 - Math.tan(a) * 560}) rotate(${(a * 180) / Math.PI})`}><path d="M-420 -46H60L84 -30V30L60 46H-420Z" fill="url(#gs)" /><path d="M-420 -46H60V46H-420Z" fill="#120d08" stroke="#a86f28" strokeWidth={4} /><path d="M40 -56H92V56H40ZM-120 -52H-96V52H-120Z" fill="#c98f3a" /><rect x={90} y={-14} width={7} height={28} fill="#fff" /></g>
          {/* sinar putih masuk */}
          <path d={`M${-464} ${y0 - Math.tan(a) * 464 - 11}L${P([m.p1[0], m.p1[1] - 12])}L${P([m.p1[0], m.p1[1] + 12])}L${-464} ${y0 - Math.tan(a) * 464 + 11}Z`} fill="url(#bm)" />
          <g clipPath="url(#sp)"><path d={`M-260 ${-150 + wave(t, 2) * 3}Q0 ${-140 + wave(t, 2, 0.3) * 8} 260 ${-150 - wave(t, 2) * 3}V260H-260Z`} fill="url(#wtr)" />
            {BUB.map((b, i) => { const u = (b.p + t * b.k) % 1, x = b.x * R * 0.8 + wave(t, 2, b.p) * 6; return <circle key={i} cx={x} cy={210 - u * 350} r={b.s * Math.sin(Math.PI * u)} fill="none" stroke="#dff8ff" strokeWidth={1.6} opacity={0.6} />; })}
            {COL.map((c, i) => <path key={i} d={`M${P(rs[i].p1)}L${P(rs[i].p2)}`} stroke={c} strokeWidth={12} opacity={0.6} style={{mixBlendMode: 'screen'}} />)}<path d={`M${P(m.p1)}L${P(m.p2)}`} stroke="#fff" strokeWidth={9} opacity={0.6} />
            <ellipse cx={30} cy={190} rx={150} ry={26} fill="#bff4ff" opacity={0.16 + 0.06 * wave(t, 2)} /></g>
          <circle r={R} fill="url(#gs)" /><circle r={R - 2} fill="none" stroke="#e6fbff" strokeWidth={3} opacity={0.5} /><path d="M-186 -96A210 210 0 0 1 -60 -200C-104 -166 -146 -130 -186 -96Z" fill="#fff" opacity={0.55} /><path d="M150 150A212 212 0 0 0 206 50" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.35} />
          {/* spektrum keluar */}
          <g style={{mixBlendMode: 'screen'}}>{COL.map((c, i) => { const e = end(rs[i]), n = i < 7 ? end(rs[i + 1]) : e, q = i < 7 ? rs[i + 1].p2 : rs[i].p2, w = 6; return <path key={i} d={`M${P([rs[i].p2[0], rs[i].p2[1] - w])}L${P([e[0], e[1] - 26])}L${P([n[0], n[1] + 26])}L${P([q[0], q[1] + w])}Z`} fill={`url(#s${i})`} />; })}</g>
          <circle cx={m.p1[0]} cy={m.p1[1]} r={46} fill="url(#ht)" opacity={0.8} /><circle cx={m.p2[0]} cy={m.p2[1]} r={54} fill="url(#ht)" opacity={0.85 + 0.1 * wave(t, 3)} />
          {MOTE.map((q, i) => { const u = (q.u + t * q.k) % 1, r = rs[Math.floor((q.v + 0.5) * 7.99)], x = r.p2[0] + r.d[0] * L * u, y = r.p2[1] + r.d[1] * L * u + q.v * 40 * u; return <circle key={i} cx={x} cy={y} r={q.s} fill="#fff" opacity={0.8 * Math.sin(Math.PI * u)} />; })}
        </g>
        {/* gelang pemegang loyang */}
        <path d={`M${CX - 236} ${CY + 10}A236 236 0 0 0 ${CX + 236} ${CY + 10}`} fill="none" stroke="#3a2208" strokeWidth={17} transform={`translate(0 14)`} /><path d={`M${CX - 236} ${CY + 10}A236 236 0 0 0 ${CX + 236} ${CY + 10}`} fill="none" stroke="#e0ab55" strokeWidth={9} transform="translate(0 14)" /><circle cx={CX - 236} cy={CY + 20} r={15} fill="#f3c878" /><circle cx={CX + 236} cy={CY + 20} r={15} fill="#c98f3a" />
      </svg>
    </AbsoluteFill>
  );
};
