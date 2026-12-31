import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Dua orb terjerat: berputar songsang, reben berbilang helai mengalir antara keduanya, denyut serentak. */
const A = [560, 610], B = [1360, 610], R = 190, NR = 22;
export const Y466EntangledOrbs: React.FC = () => {
  const t = useT(), pu = 1 + 0.025 * wave(t, 4);
  const str = (k: number) => { const n = 60, u = k / (NR - 1), o: string[] = []; for (let i = 0; i <= n; i++) { const q = i / n, x = A[0] + (B[0] - A[0]) * q, env = Math.sin(Math.PI * q) ** 0.8, tw = (u - 0.5) * Math.cos(TAU * (q * 1.5 - t * 2)) * 210, y = A[1] + env * (tw + 62 * wave(t, 1, q * 0.8) * 1) + (1 - env) * (u - 0.5) * 60; o.push(`${x.toFixed(1)} ${y.toFixed(1)}`); } return 'M' + o.join('L'); };
  const orb = (p: number[], dir: number, id: string) => (
    <g transform={`translate(${p[0]} ${p[1]}) scale(${pu})`}>
      <ellipse cy={286} rx={190} ry={26} fill="url(#sh)" /><circle r={330} fill={`url(#h${id})`} opacity={0.7 + 0.2 * wave(t, 4)} /><circle r={R} fill={`url(#o${id})`} />
      <g clipPath="url(#oc)">{Array.from({length: 7}, (_, i) => { const a = Math.PI * ((i / 7 + dir * t) % 1 + 1) % Math.PI, x = R * Math.cos(a); return <path key={i} d={`M0 ${-R}C${x * 1.34} ${-R * 0.6} ${x * 1.34} ${R * 0.6} 0 ${R}`} stroke="#fff" strokeWidth={3 + 5 * Math.abs(Math.sin(a))} fill="none" opacity={0.22 + 0.3 * Math.sin(a)} />; })}{[-0.55, -0.2, 0.2, 0.55].map((q) => <ellipse key={q} cy={R * q} rx={R * Math.sqrt(1 - q * q)} ry={R * 0.17 * Math.sqrt(1 - q * q)} stroke="#fff" strokeOpacity={0.22} strokeWidth={3} fill="none" />)}
        {[0, 1, 2, 3, 4].map((i) => { const a = TAU * (i / 5 + dir * t), z = Math.sin(a); return z > 0 && <circle key={i} cx={R * 0.9 * Math.cos(a)} cy={-60 + i * 30} r={9 + 8 * z} fill="#fff" opacity={0.85 * z} />; })}</g>
      <ellipse cx={-62} cy={-88} rx={62} ry={36} fill="#fff" opacity={0.55} transform="rotate(-32 -62 -88)" /><circle cx={-112} cy={-24} r={11} fill="#fff" opacity={0.7} /><path d={`M${-R * 0.7} ${R * 0.62}A${R * 0.94} ${R * 0.94} 0 0 0 ${R * 0.8} ${R * 0.48}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.4} />
      <g transform={`rotate(${-18 * dir})`}><path d={`M${-R - 74} 0A${R + 74} 62 0 0 0 ${R + 74} 0`} stroke="url(#si)" strokeWidth={13} fill="none" /><g transform={`translate(${(R + 74) * Math.cos(TAU * dir * 2 * t)} ${62 * Math.sin(TAU * dir * 2 * t)})`} opacity={Math.sin(TAU * dir * 2 * t) > -0.1 ? 1 : 0.0}><circle r={19} fill="url(#si)" /><circle cx={-6} cy={-6} r={6} fill="#fff" /></g></g>
    </g>);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f4e6ea'}}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9dc" /><stop offset="0.5" stopColor="#f3e1ee" /><stop offset="1" stopColor="#cfc4ee" /></linearGradient>
        <radialGradient id="oa" cx="0.36" cy="0.28" r="0.9"><stop offset="0" stopColor="#ffe6d2" /><stop offset="0.35" stopColor="#ffa98a" /><stop offset="0.75" stopColor="#e8647a" /><stop offset="1" stopColor="#8f3468" /></radialGradient><radialGradient id="ob" cx="0.36" cy="0.28" r="0.9"><stop offset="0" stopColor="#ece2ff" /><stop offset="0.35" stopColor="#a98cf4" /><stop offset="0.75" stopColor="#6a4fd0" /><stop offset="1" stopColor="#352a86" /></radialGradient>
        <radialGradient id="ha"><stop offset="0.4" stopColor="#ff9a8a" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a8a" stopOpacity="0" /></radialGradient><radialGradient id="hb"><stop offset="0.4" stopColor="#8f74ec" stopOpacity="0.5" /><stop offset="1" stopColor="#8f74ec" stopOpacity="0" /></radialGradient>
        <linearGradient id="rb" gradientUnits="userSpaceOnUse" x1={A[0]} y1="0" x2={B[0]} y2="0"><stop offset="0" stopColor="#f07a7e" /><stop offset="0.5" stopColor="#ffffff" /><stop offset="1" stopColor="#7a5fdc" /></linearGradient><linearGradient id="rc" gradientUnits="userSpaceOnUse" x1={A[0]} y1="0" x2={B[0]} y2="0"><stop offset="0" stopColor="#ffb59a" /><stop offset="0.5" stopColor="#c58fd0" /><stop offset="1" stopColor="#5a45c0" /></linearGradient>
        <linearGradient id="si" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8f8aa8" /><stop offset="0.4" stopColor="#ffffff" /><stop offset="1" stopColor="#a8a2c4" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a3a78" stopOpacity="0.5" /><stop offset="1" stopColor="#5a3a78" stopOpacity="0" /></radialGradient><clipPath id="oc"><circle r={R} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><ellipse cx={960} cy={1010} rx={1200} ry={150} fill="#fff" opacity={0.4} />
      {[[300, 180, 120], [1640, 220, 160], [980, 130, 80]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y + 16 * wave(t, 1, i * 0.3)} r={r} fill="#fff" opacity={0.28} />)}
      <ellipse cx={960} cy={900} rx={420} ry={26} fill="url(#sh)" opacity={0.6} />
      {Array.from({length: NR}, (_, k) => <path key={k} d={str(k)} stroke={k % 2 ? 'url(#rb)' : 'url(#rc)'} strokeWidth={11} fill="none" opacity={0.75} strokeLinejoin="round" />)}
      {[0, 1, 2, 3, 4, 5].map((i) => { const s = i % 2, e = (t * 2 + Math.floor(i / 2) / 3) % 1, q = s ? 1 - e : e, x = A[0] + (B[0] - A[0]) * q, y = A[1] + Math.sin(Math.PI * q) ** 0.8 * 62 * wave(t, 1, q * 0.8); return <g key={i} opacity={Math.min(1, e * 6, (1 - e) * 6)}><circle cx={x} cy={y} r={34} fill="#fff" opacity={0.5} /><circle cx={x} cy={y} r={17} fill="#fff" /></g>; })}
      {orb(A, 1, "a")}{orb(B, -1, "b")}
    </svg>
  );
};
