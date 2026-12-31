import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Kolam spirulina bujur, pandangan 3/4: roda kayuh memutar kultur hijau mengelilingi dinding tengah. */
const CX = 960, CY = 590, K = 0.52, LX = 420; // separuh panjang lurus; K = pemampatan menegak
const oval = (R: number, dy = 0) => `M${CX - LX} ${CY - R * K + dy}H${CX + LX}A${R} ${R * K} 0 0 1 ${CX + LX} ${CY + R * K + dy}H${CX - LX}A${R} ${R * K} 0 0 1 ${CX - LX} ${CY - R * K + dy}Z`;
/** Titik pada litar jejari R pada pecahan u (ikut jam dari kiri atas). */
const at = (R: number, u: number) => { const s = 2 * LX, c = Math.PI * R, L = 2 * s + 2 * c; let d = (((u % 1) + 1) % 1) * L; if (d < s) return [CX - LX + d, CY - R * K, 0]; d -= s; if (d < c) { const a = -Math.PI / 2 + d / R; return [CX + LX + Math.cos(a) * R, CY + Math.sin(a) * R * K, a + Math.PI / 2]; } d -= c; if (d < s) return [CX + LX - d, CY + R * K, Math.PI]; d -= s; const a = Math.PI / 2 + d / R; return [CX - LX + Math.cos(a) * R, CY + Math.sin(a) * R * K, a + Math.PI / 2]; };
const seg = (R: number, u0: number, l: number) => { const n = 26; return Array.from({length: n + 1}, (_, i) => { const p = at(R, u0 + (l * i) / n); return `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`; }).join(''); };
const STR = Array.from({length: 46}, (_, i) => ({R: 80 + ((i * 47) % 225), u: (i * 0.618) % 1, l: 0.05 + ((i * 29) % 90) / 1000, k: 1 + (i % 3 === 0 ? 1 : 0), w: 5 + (i % 4) * 4, c: i % 5}));
export const F326AlgaeRaceway: React.FC = () => {
  const t = useT();
  const px = CX - 120, R0 = 58, R1 = 318; // roda merentas lorong depan
  const yA = CY + R0 * K, yB = CY + R1 * K, turn = t * 3;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#eef4ee'}}>
      <defs>
        <radialGradient id="bg" cx="0.4" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#e6f0e4" /><stop offset="1" stopColor="#b9d1bb" /></radialGradient>
        <linearGradient id="al" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4fc46a" /><stop offset="0.5" stopColor="#1f9a55" /><stop offset="1" stopColor="#0c6a45" /></linearGradient>
        <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#cfd9d3" /><stop offset="0.3" stopColor="#ffffff" /><stop offset="0.7" stopColor="#dfe8e2" /><stop offset="1" stopColor="#a9bab0" /></linearGradient>
        <linearGradient id="pd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd15c" /><stop offset="1" stopColor="#e08a1e" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#1f4a35" stopOpacity="0.5" /><stop offset="0.7" stopColor="#1f4a35" stopOpacity="0.25" /><stop offset="1" stopColor="#1f4a35" stopOpacity="0" /></radialGradient>
        <clipPath id="w"><path d={oval(322)} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* jubin lantai lembut */}
      {Array.from({length: 13}, (_, i) => <path key={i} d={`M${-600 + i * 260} 1080L${i * 260 - 60} 0M${2520 - i * 260} 1080L${1980 - i * 260} 0`} stroke="#c9dccb" strokeWidth={3} opacity={0.55} />)}
      <ellipse cx={CX - 20} cy={CY + 190} rx={940} ry={190} fill="url(#sh)" />
      {/* dinding luar */}
      <path d={oval(362, 92)} fill="#93a89b" /><path d={`M${CX - LX - 362} ${CY}V${CY + 92}A362 ${362 * K} 0 0 0 ${CX - LX} ${CY + 362 * K + 92}H${CX + LX}A362 ${362 * K} 0 0 0 ${CX + LX + 362} ${CY + 92}V${CY}Z`} fill="url(#wl)" />
      {Array.from({length: 9}, (_, i) => <path key={i} d={`M${CX - LX + i * 105} ${CY + 362 * K + 10}V${CY + 362 * K + 90}`} stroke="#b7c6bc" strokeWidth={5} />)}
      <path d={oval(362)} fill="#ffffff" /><path d={oval(330)} fill="#7f978a" /><path d={oval(322, 14)} fill="#0b5a3c" /><path d={oval(322, 16)} fill="url(#al)" clipPath="url(#w)" />
      <g clipPath="url(#w)" transform="translate(0 14)">
        {STR.map((s, i) => <path key={i} d={seg(s.R, s.u + t * s.k, s.l)} stroke={['#7fe08a', '#0e7a4a', '#a6f0a0', '#35b565', '#d8ffc4'][s.c]} strokeWidth={s.w} strokeLinecap="round" fill="none" opacity={0.5} />)}
        {Array.from({length: 60}, (_, i) => { const R = 78 + ((i * 53) % 235), p = at(R, (i * 0.381) % 1 + t * (1 + (i % 2))); return <g key={i}><circle cx={p[0]} cy={p[1]} r={4 + (i % 4) * 2.4} fill="#e9ffd9" opacity={0.55} /><circle cx={p[0] - 2} cy={p[1] - 2} r={2} fill="#fff" /></g>; })}
        {/* gelora selepas roda (arah kiri, lorong depan) */}
        {Array.from({length: 9}, (_, i) => { const u = (t * 6 + i / 9) % 1, x = px - 50 - u * 360; return <path key={i} d={`M${x} ${yA + 10}Q${x - 34} ${(yA + yB) / 2} ${x} ${yB - 12}`} stroke="#e9ffd9" strokeWidth={13 * (1 - u) + 2} strokeLinecap="round" fill="none" opacity={0.75 * (1 - u) * Math.min(1, u * 8)} />; })}
      </g>
      <path d={`M${CX - LX} ${CY - 322 * K + 6}H${CX + LX}A322 ${322 * K} 0 0 1 ${CX + LX + 322} ${CY}`} stroke="#0b4a33" strokeWidth={12} fill="none" opacity={0.35} />
      {/* dinding tengah */}
      <path d={`M${CX - LX} ${CY - 13}H${CX + LX}A26 13 0 0 1 ${CX + LX} ${CY + 13}V${CY + 44}H${CX - LX}V${CY + 13}A26 13 0 0 1 ${CX - LX} ${CY - 13}Z`} fill="#c5d3ca" /><path d={`M${CX - LX} ${CY - 13}H${CX + LX}A26 13 0 0 1 ${CX + LX} ${CY + 13}H${CX - LX}A26 13 0 0 1 ${CX - LX} ${CY - 13}Z`} fill="#fff" />
      {/* roda kayuh: bilah berputar pada aci merentas lorong */}
      <ellipse cx={px - 30} cy={(yA + yB) / 2 + 22} rx={120} ry={72} fill="#063d28" opacity={0.35} />
      {(() => { const B = 8, bl = Array.from({length: B}, (_, i) => { const a = TAU * (i / B + turn); return {a, x: Math.sin(a) * 78, y: -Math.cos(a) * 78, z: Math.sin(a)}; }).filter((b) => b.y < 60).sort((p, q) => q.y - p.y);
        const a0 = [px, yA - 34], b0 = [px, yB - 34];
        return <g>
          {bl.map((b, i) => <path key={i} d={`M${a0[0] + b.x * 0.35} ${a0[1] + b.y * 0.35}L${a0[0] + b.x} ${a0[1] + b.y}L${b0[0] + b.x} ${b0[1] + b.y}L${b0[0] + b.x * 0.35} ${b0[1] + b.y * 0.35}Z`} fill="url(#pd)" stroke="#a65f10" strokeWidth={4} strokeLinejoin="round" opacity={0.97} />)}
          <path d={`M${a0}L${b0}`} stroke="#8fa39a" strokeWidth={26} strokeLinecap="round" /><path d={`M${a0[0] - 5} ${a0[1]}L${b0[0] - 5} ${b0[1]}`} stroke="#eef5f0" strokeWidth={9} strokeLinecap="round" />
          <path d={`M${b0[0] - 73} ${b0[1] + 26}A78 78 0 1 1 ${b0[0] + 73} ${b0[1] + 26}`} fill="none" stroke="#a65f10" strokeWidth={9} strokeLinecap="round" /><circle cx={b0[0]} cy={b0[1]} r={26} fill="#f4f8f5" stroke="#8fa39a" strokeWidth={6} />{Array.from({length: B}, (_, i) => { const a = TAU * (i / B + turn); return <path key={i} d={`M${b0[0]} ${b0[1]}L${b0[0] + Math.sin(a) * 76} ${b0[1] - Math.cos(a) * 76}`} stroke="#a65f10" strokeWidth={6} opacity={Math.cos(a) > -0.4 ? 1 : 0} />; })}
          {Array.from({length: 12}, (_, i) => { const u = (t * 9 + i / 12) % 1, y = yA + ((i * 37) % 100) / 100 * (yB - yA); return <circle key={i} cx={px - 60 - u * 90} cy={y - 4 * 70 * u * (1 - u)} r={9 * Math.sin(Math.PI * u)} fill={i % 2 ? '#d8ffc4' : '#7fe08a'} />; })}
          <path d={`M${px - 40} ${yB + 34}V${yB - 14}Q${px} ${yB - 50} ${px + 40} ${yB - 14}V${yB + 34}Z`} fill="#fff" stroke="#b7c6bc" strokeWidth={5} /><circle cx={px} cy={yB - 12} r={12} fill="#e08a1e" />
        </g>; })()}
      {/* motor + paip panen */}
      <g transform={`translate(${px + 90} ${yB + 30})`}><rect x={-34} y={-46} width={92} height={60} rx={14} fill="#2f6f8f" /><rect x={-34} y={-46} width={92} height={18} rx={9} fill="#5fa3bf" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-16 + i * 18} -20V6`} stroke="#1f5069" strokeWidth={5} />)}</g>
      <path d={`M${CX + LX + 250} ${CY - 190}V${CY - 40}`} stroke="#b7c6bc" strokeWidth={30} strokeLinecap="round" /><path d={`M${CX + LX + 242} ${CY - 190}V${CY - 40}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" /><path d={`M${CX + LX + 250} ${CY - 190}H1960`} stroke="#b7c6bc" strokeWidth={30} /><path d={`M${CX + LX + 250} ${CY - 197}H1960`} stroke="#fff" strokeWidth={11} />
      <path d={`M${CX - LX - 250} ${CY - 172}Q${CX - LX - 60} ${CY - 352 * K - 6} ${CX} ${CY - 352 * K - 4}H${CX + LX}`} stroke="#fff" strokeWidth={0} fill="none" />
    </svg>
  );
};
void wave;
