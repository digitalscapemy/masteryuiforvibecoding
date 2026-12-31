import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mekanikal rata: sendi lutut sebagai engsel. Femur tetap, tibia melipat, tempurung menggelongsor, bendalir berkilau. */
export const D231KneeHinge: React.FC = () => {
  const t = useT(), f = 0.5 - 0.5 * Math.cos(TAU * (3 * t + 0.4)), a = 6 + f * 74;
  const rad = (a * Math.PI) / 180;
  // titik lekat patela dan tibia
  const pa = -96 + a * 0.62, px = 0 + Math.cos((pa * Math.PI) / 180 + 1.62) * 176, py = Math.sin((pa * Math.PI) / 180 + 1.62) * 176;
  const T = (x: number, y: number): [number, number] => [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)];
  const [tx, ty] = T(118, 210);
  const gx = Math.cos(-0.35 + rad * 0.55) * 214, gy = Math.sin(-0.35 + rad * 0.55) * 214;
  void px; void py; void pa;
  return (
    <AbsoluteFill style={{background: '#dde6ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef4f8" /><stop offset="1" stopColor="#b9cbda" /></linearGradient>
          <pattern id="g" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M26 30H34M30 26V34" stroke="#7f97ab" strokeWidth={1.8} opacity={0.5} /></pattern>
          <linearGradient id="bo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c9b48d" /><stop offset="0.35" stopColor="#fff4d8" /><stop offset="0.7" stopColor="#ecd9b0" /><stop offset="1" stopColor="#b79d70" /></linearGradient>
          <radialGradient id="fl"><stop offset="0" stopColor="#7fe3f5" stopOpacity="0.85" /><stop offset="1" stopColor="#7fe3f5" stopOpacity="0.1" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g)" />
        <g transform="translate(1180 520)">
          {/* arka sudut */}
          <path d={`M0 430A430 430 0 0 1 ${-Math.sin(rad) * 430} ${Math.cos(rad) * 430}`} stroke="#ff8a3d" strokeWidth={15} fill="none" strokeLinecap="round" />
          {Array.from({length: 10}, (_, i) => {const q = (i * 10 * Math.PI) / 180; return <path key={i} d={`M${-Math.sin(q) * 452} ${Math.cos(q) * 452}L${-Math.sin(q) * (i % 3 ? 474 : 490)} ${Math.cos(q) * (i % 3 ? 474 : 490)}`} stroke="#4a6076" strokeWidth={i % 3 ? 4 : 7} strokeLinecap="round" />;})}
          {/* otot kuadriseps (piston) */}
          <path d={`M150 -560C190 -430 ${gx + 40} -300 ${gx} ${gy - 60}`} stroke="#a83a3f" strokeWidth={84} fill="none" strokeLinecap="round" /><path d={`M150 -560C190 -430 ${gx + 40} -300 ${gx} ${gy - 60}`} stroke="#d9605c" strokeWidth={66} fill="none" strokeLinecap="round" />{[-16, 4, 22].map((o) => <path key={o} d={`M${150 + o} -560C${190 + o} -430 ${gx + 40 + o} -300 ${gx + o * 0.4} ${gy - 60}`} stroke="#f2948a" strokeWidth={5} fill="none" />)}
          {/* tibia */}
          <g transform={`rotate(${a})`}>
            <path d="M-128 162C-130 190 -90 230 -76 300C-66 360 -70 480 -72 640H72C72 480 78 350 96 290C110 240 138 200 136 162C60 150 -60 150 -128 162Z" fill="url(#bo)" stroke="#8a744c" strokeWidth={7} strokeLinejoin="round" />
            <path d="M-40 300C-34 380 -36 500 -38 640M20 330V640" stroke="#c2a878" strokeWidth={5} fill="none" opacity={0.7} />
            <path d="M-150 250C-170 262 -166 292 -150 330C-140 400 -140 520 -138 640H-104C-104 520 -108 390 -106 330C-98 280 -120 240 -150 250Z" fill="url(#bo)" stroke="#8a744c" strokeWidth={6} />
            {/* rawan + meniskus */}
            <path d="M-134 168C-140 140 -110 134 -84 146C-40 160 40 160 84 146C110 134 142 140 140 168C80 156 -76 156 -134 168Z" fill="#49b6d6" stroke="#1f7fa3" strokeWidth={5} />
          </g>
          <ellipse rx={190 + f * 8} ry={176} fill="url(#fl)" opacity={0.6} />
          {/* femur */}
          <path d="M-78 -640V-240C-80 -170 -150 -120 -156 -40C-160 60 -100 140 0 142C100 140 160 60 156 -40C150 -120 80 -170 78 -240V-640Z" fill="url(#bo)" stroke="#8a744c" strokeWidth={7} />
          <path d="M-36 -600V-260M30 -600V-220" stroke="#c2a878" strokeWidth={5} opacity={0.7} />
          <path d="M-156 -40C-160 60 -100 142 0 142C100 142 160 60 156 -40C150 -90 126 -120 104 -150" stroke="#49b6d6" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-148 -20C-144 66 -92 128 -10 132" stroke="#c4f0fb" strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* paksi engsel */}
          <g transform={`rotate(${a})`}><circle r={64} fill="#4a6076" /><circle r={50} fill="#7f97ab" />{Array.from({length: 12}, (_, i) => <rect key={i} x={-9} y={-76} width={18} height={20} rx={4} transform={`rotate(${i * 30})`} fill="#4a6076" />)}<circle r={20} fill="#ff8a3d" /><path d="M-30 0H30" stroke="#dde6ee" strokeWidth={8} strokeLinecap="round" /></g>
          {/* tendon + tempurung */}
          <path d={`M${gx} ${gy + 40}Q${(gx + tx) / 2 + 30} ${(gy + ty) / 2} ${tx} ${ty}`} stroke="#d8dfd8" strokeWidth={32} fill="none" strokeLinecap="round" /><path d={`M${gx} ${gy + 40}Q${(gx + tx) / 2 + 30} ${(gy + ty) / 2} ${tx} ${ty}`} stroke="#9fb0ac" strokeWidth={4} fill="none" strokeDasharray="18 9" />
          <g transform={`translate(${gx} ${gy}) rotate(${a * 0.55 - 20})`}><path d="M-26 -62C10 -78 44 -46 42 -4C40 46 8 74 -18 62C-40 48 -44 -44 -26 -62Z" fill="url(#bo)" stroke="#8a744c" strokeWidth={6} /><path d="M-30 -48C-40 -16 -38 30 -24 52" stroke="#49b6d6" strokeWidth={12} fill="none" strokeLinecap="round" /></g>
          {/* titik bendalir */}
          {Array.from({length: 12}, (_, i) => {const u = (t * 2 + i / 12) % 1, q = 0.2 + u * 2.6; return <circle key={i} cx={Math.cos(q) * 164} cy={Math.sin(q) * 158} r={7 * Math.sin(u * Math.PI)} fill="#eafcff" />;})}
        </g>
        {/* carta gelombang kecil di kiri bawah */}
        <g transform="translate(150 900)"><path d="M0 0H420" stroke="#7f97ab" strokeWidth={4} /><path d={'M' + Array.from({length: 61}, (_, i) => `${i * 7} ${(-46 + 38 * Math.cos(TAU * ((i / 60) * 3 + 0.4))).toFixed(1)}`).join('L')} stroke="#4a6076" strokeWidth={6} fill="none" strokeLinejoin="round" /><circle cx={t * 420} opacity={Math.min(1, t * 20, (1 - t) * 20)} cy={-46 + 38 * Math.cos(TAU * (t * 3 + 0.4))} r={13} fill="#ff8a3d" /></g>
      </svg>
    </AbsoluteFill>
  );
};
void wave;
