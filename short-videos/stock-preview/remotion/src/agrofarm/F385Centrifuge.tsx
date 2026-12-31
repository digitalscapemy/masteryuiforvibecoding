import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Emparan dilihat tepat dari atas: rotor logam memutar dua belas tiub sap hijau, lapisan terpisah ke arah luar. */
const CX = 720, CY = 540, N = 12;
const pt = (r: number, a: number) => { const q = (a * Math.PI) / 180; return `${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; };
const arc = (r0: number, r1: number, a0: number, a1: number) => `M${pt(r1, a0)}A${r1} ${r1} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(r1, a1)}L${pt(r0, a1)}A${r0} ${r0} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${pt(r0, a0)}Z`;
const r0 = mulberry32(385), BR = Array.from({length: 120}, () => ({r: 90 + r0() * 380, a: r0() * 360, l: 20 + r0() * 90, o: 0.05 + r0() * 0.14}));

export const F385Centrifuge: React.FC = () => {
  const t = useT();
  // laju berubah lembut tetapi jumlah pusingan integer
  const rot = 360 * (6 * t) + 40 * Math.sin(TAU * t), sep = 0.5 + 0.5 * wave(t, 1, -0.25);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f5f8f7" /><stop offset="1" stopColor="#c2cfcf" /></linearGradient>
        <radialGradient id="rim"><stop offset="0.9" stopColor="#e9f0f0" /><stop offset="0.945" stopColor="#ffffff" /><stop offset="1" stopColor="#9fb0b2" /></radialGradient>
        <radialGradient id="bowl"><stop offset="0" stopColor="#3a484c" /><stop offset="0.8" stopColor="#1f2a2e" /><stop offset="1" stopColor="#0d1416" /></radialGradient>
        <linearGradient id="me" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#aebcc0" /><stop offset="0.6" stopColor="#e9eff0" /><stop offset="1" stopColor="#77888d" /></linearGradient>
        <radialGradient id="hb" cx="0.36" cy="0.32"><stop offset="0" stopColor="#fff" /><stop offset="0.5" stopColor="#b7c5c8" /><stop offset="1" stopColor="#5b6b70" /></radialGradient>
        <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#0d2a1a" stopOpacity="0.35" /></linearGradient>
        <radialGradient id="sd"><stop offset="0.8" stopColor="#2c3d40" stopOpacity="0.55" /><stop offset="1" stopColor="#2c3d40" stopOpacity="0" /></radialGradient>
        <clipPath id="tb"><rect x={214} y={-29} width={222} height={58} rx={27} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {/* badan mesin */}
      <rect x={CX - 600 + 26} y={-60 + 34} width={1200} height={1200} rx={150} fill="#2c3d40" opacity={0.22} /><rect x={CX - 600} y={-60} width={1200} height={1200} rx={150} fill="#ffffff" /><rect x={CX - 584} y={-44} width={1168} height={1168} rx={138} fill="#e6eeee" />
      <g transform={`translate(${CX} ${CY})`}>
        <circle r={545} fill="url(#sd)" /><circle r={516} fill="url(#rim)" /><circle r={488} fill="url(#bowl)" />
        <circle r={478} fill="none" stroke="#5f7378" strokeWidth={4} opacity={0.6} />
        {/* jejak cahaya kabur pada mangkuk */}
        {[0, 1, 2, 3].map((k) => <path key={k} d={arc(452, 474, rot * 1 + k * 90, rot * 1 + k * 90 + 46)} fill="#9fe8a8" opacity={0.22} />)}
        <g transform={`rotate(${rot})`}>
          <circle r={446} fill="#0a1113" opacity={0.5} cx={0} cy={0} />
          <circle r={438} fill="url(#me)" /><circle r={438} fill="none" stroke="#5b6b70" strokeWidth={4} />
          {BR.map((b, i) => <path key={i} d={arc(b.r, b.r + 1.6, b.a, b.a + b.l)} fill={i % 2 ? '#fff' : '#33454a'} opacity={b.o * 2} />)}
          <circle r={176} fill="none" stroke="#7a8c91" strokeWidth={5} />
          {Array.from({length: N}, (_, i) => (
            <g key={i} transform={`rotate(${(i * 360) / N})`}>
              <rect x={206} y={-37} width={228} height={74} rx={35} fill="#26353a" /><rect x={206} y={-37} width={228} height={74} rx={35} fill="none" stroke="#e9f2f3" strokeWidth={3} opacity={0.6} />
              <g clipPath="url(#tb)"><rect x={210} y={-30} width={230} height={60} fill="#eafbea" /><rect x={250} y={-30} width={200} height={60} fill={i % 3 === 0 ? '#d8ee7a' : '#a6e27a'} /><rect x={322 - sep * 16} y={-30} width={130} height={60} fill="#4fb84e" /><rect x={376 + (1 - sep) * 22 - 8} y={-30} width={80} height={60} fill="#17713a" />
                {[0, 1, 2, 3, 4].map((k) => { const u = (t * 6 + k / 5 + i * 0.13) % 1; return <circle key={k} cx={256 + u * 140} cy={-18 + ((k * 13 + i * 7) % 36)} r={5 * Math.sin(Math.PI * u)} fill="#17713a" opacity={0.75} />; })}</g>
              <rect x={214} y={-29} width={222} height={58} rx={27} fill="url(#gl)" /><rect x={186} y={-32} width={44} height={64} rx={12} fill={i % 3 === 0 ? '#ffb23e' : '#1f9e6d'} /><rect x={186} y={-32} width={44} height={16} rx={8} fill="#fff" opacity={0.4} />
              <circle cx={390} cy={0} r={0} /><g transform="rotate(15)"><circle cx={330} r={13} fill="#4b5c61" /><circle cx={330} r={13} fill="none" stroke="#fff" strokeWidth={2.4} opacity={0.6} /><circle cx={410} r={7} fill="#4b5c61" /></g>
            </g>
          ))}
          <circle r={132} fill="#33454a" opacity={0.5} cx={4} cy={6} /><circle r={126} fill="url(#hb)" /><circle r={92} fill="none" stroke="#6b7c81" strokeWidth={4} />
          {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 92} cy={Math.sin((a * Math.PI) / 180) * 92} r={9} fill="#46575c" />)}
          <path d={Array.from({length: 6}, (_, i) => `${i ? 'L' : 'M'}${pt(50, i * 60)}`).join('') + 'Z'} fill="#1f9e6d" stroke="#0f5c40" strokeWidth={5} strokeLinejoin="round" /><g transform="rotate(30)"><path d="M0 24V-4M0 8C-20 8 -26 -8 -24 -18C-8 -18 0 -8 0 8ZM0 0C1 -16 12 -23 24 -22C25 -9 16 0 0 0Z" fill="#eafbea" stroke="#eafbea" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" /></g>
        </g>
        {/* pantulan statik (cahaya tidak berputar) */}
        <path d={arc(150, 436, -152, -118)} fill="#fff" opacity={0.17} /><path d={arc(150, 436, 34, 56)} fill="#fff" opacity={0.12} /><path d={arc(498, 508, -160, -96)} fill="#fff" />
      </g>
      {/* panel kawalan kanan: tombol dan lampu, tiada huruf */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => <rect key={k} x={1246} y={330 + k * 56} width={26} height={36} rx={10} fill={k >= 7 - Math.round(3 + 3 * (0.5 + 0.5 * wave(t, 1))) ? '#2fc07f' : '#b9c6c7'} />)}
      <g transform="translate(1258 880)"><circle r={42} fill="#2c3d40" opacity={0.25} cx={5} cy={8} /><circle r={40} fill="url(#hb)" /><path d="M0 -10V-32" stroke="#e8613a" strokeWidth={8} strokeLinecap="round" transform={`rotate(${wave(t, 1) * 50})`} /></g>
    </svg>
  );
};
