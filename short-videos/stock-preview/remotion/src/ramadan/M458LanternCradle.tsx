import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Buaian Newton: lima bebola tembaga tebuk bercahaya, momentum berpindah kiri ke kanan. */
const R = 78, TOP = 236, L = 440, CX = 960, FL = 850, F = 6;
const BK = (() => { const r = mulberry32(17); return Array.from({length: 34}, () => ({x: r() * W, y: r() * 640, s: 18 + r() * 62, o: 0.04 + r() * 0.12, p: r(), c: ['#ffb45a', '#ff8a3c', '#ffd58a'][Math.floor(r() * 3)]})); })();
/** Tebukan bintang diunjur atas sfera, supaya nampak bulat. */
const HOLES = (() => {
  const o: {x: number; y: number; r: number; s: number; a: number}[] = [];
  [[0, 1], [38, 6], [72, 11]].forEach(([d, n]) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + d, q = Math.sin((d * Math.PI) / 180); o.push({x: Math.cos(a) * q * R, y: Math.sin(a) * q * R, r: d === 0 ? 20 : d === 38 ? 15 : 12, s: Math.max(0.3, Math.cos((d * Math.PI) / 180)), a: (a * 180) / Math.PI}); } });
  return o;
})();
const st = (n: number, r: number, q: number) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = (i / (n * 2)) * TAU, k = i % 2 ? r * q : r; return `${(Math.cos(a) * k).toFixed(1)} ${(Math.sin(a) * k).toFixed(1)}`; }).join('L') + 'Z';
const S8 = st(8, 1, 0.68);
const Ball: React.FC<{g: number}> = ({g}) => (
  <g>
    <circle r={R * 2.3} fill="url(#gl)" opacity={0.32 + 0.4 * g} />
    <circle r={R} fill="url(#cu)" />
    {HOLES.map((h, i) => <g key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a}) scale(${h.s * h.r} ${h.r})`}><path d={S8} fill="#5a1e06" transform="translate(-.1 -.12)" /><path d={S8} fill="#ffe7a0" opacity={0.75 + 0.25 * g} /><path d={S8} transform="scale(.6)" fill="#fffbe6" /></g>)}
    <circle r={R - 1.5} fill="none" stroke="#ffcf9a" strokeWidth={2} opacity={0.4} />
    <ellipse cx={-26} cy={-36} rx={24} ry={13} transform="rotate(-38 -26 -36)" fill="#fff" opacity={0.55} /><path d={`M${-R * 0.7} ${R * 0.55}A${R * 0.9} ${R * 0.9} 0 0 0 ${R * 0.7} ${R * 0.55}`} fill="none" stroke="#ff9d55" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    <path d={`M-13 ${-R + 3}L-8 ${-R - 16}H8L13 ${-R + 3}Z`} fill="#d98a4c" /><circle cy={-R - 20} r={7} fill="none" stroke="#e9a568" strokeWidth={4} />
  </g>
);

export const M458LanternCradle: React.FC = () => {
  const t = useT(), c = Math.cos(TAU * (F * t + 0.06)), A = 0.52;
  const ang = [0, 1, 2, 3, 4].map((i) => (i === 0 ? A * Math.max(0, c) : i === 4 ? -A * Math.max(0, -c) : 0.006 * wave(t, F * 2, i * 0.2)));
  const hit = Math.exp(-(c * c) / 0.02);
  const pos = ang.map((a, i) => { const x0 = CX + (i - 2) * R * 2.01; return {x0, x: x0 - Math.sin(a) * L, y: TOP + Math.cos(a) * L, a}; });
  const frame = (z: number) => (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${CX - 610} ${FL - 6 - z * 24}V400C${CX - 610} 250 ${CX - 560} ${TOP - 30 * z} ${CX - 470} ${TOP - 6 - z * 26}H${CX + 470}C${CX + 560} ${TOP - 30 * z} ${CX + 610} 250 ${CX + 610} 400V${FL - 6 - z * 24}`} stroke={z ? '#6b3417' : '#8f4a1f'} strokeWidth={z ? 12 : 20} />
      {!z && <path d={`M${CX - 614} ${FL - 10}V400C${CX - 614} 246 ${CX - 560} ${TOP - 6} ${CX - 470} ${TOP - 10}H${CX + 470}C${CX + 556} ${TOP - 6} ${CX + 604} 250 ${CX + 604} 400V${FL - 10}`} stroke="#ffc98a" strokeWidth={4} opacity={0.75} />}
    </g>
  );
  const content = (
    <g>
      {frame(1)}
      {pos.map((p, i) => <g key={i} stroke="#ffdcae" strokeWidth={2.2} opacity={0.7}><path d={`M${p.x0 - 4} ${TOP - 28}L${p.x + Math.sin(p.a) * (R + 24)} ${p.y - Math.cos(p.a) * (R + 24)}`} opacity={0.5} /><path d={`M${p.x0} ${TOP - 4}L${p.x + Math.sin(p.a) * (R + 24)} ${p.y - Math.cos(p.a) * (R + 24)}`} /></g>)}
      {pos.map((p, i) => <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${(p.a * 180) / Math.PI})`}><Ball g={0.35 + 0.65 * (i === 0 || i === 4 ? Math.abs(Math.sin(p.a / A)) * 0.6 + hit * 0.4 : hit)} /></g>)}
      {frame(0)}
      {[-1, 1].map((d) => <g key={d} transform={`translate(${CX + d * 470} ${TOP - 8})`}><circle r={17} fill="#d98a4c" stroke="#ffd9a8" strokeWidth={3} /></g>)}
      <g transform={`translate(${CX} ${TOP - 62})`}><path d="M12 -40A42 42 0 1 0 40 22A35 35 0 1 1 12 -40Z" fill="#e9a059" stroke="#ffd9a8" strokeWidth={2.5} /><path d="M-8 40H8V58H-8Z" fill="#c2733a" /></g>
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#140a08'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx=".5" cy=".55" r=".75"><stop offset="0" stopColor="#5a2a14" /><stop offset=".5" stopColor="#2a120b" /><stop offset="1" stopColor="#0c0506" /></radialGradient>
          <radialGradient id="cu" cx=".36" cy=".3" r=".82"><stop offset="0" stopColor="#ffd0a0" /><stop offset=".3" stopColor="#e08a4b" /><stop offset=".7" stopColor="#93451c" /><stop offset="1" stopColor="#3a1408" /></radialGradient>
          <radialGradient id="gl"><stop offset=".2" stopColor="#ffb75a" stopOpacity=".7" /><stop offset="1" stopColor="#ff8a2a" stopOpacity="0" /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3a180c" stopOpacity=".7" /><stop offset="1" stopColor="#0a0405" /></linearGradient>
          <clipPath id="tb"><rect y={FL} width={W} height={H - FL} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {BK.map((b, i) => <circle key={i} cx={b.x + 12 * wave(t, 1, b.p)} cy={b.y} r={b.s} fill={b.c} opacity={b.o * (1 + 0.5 * wave(t, 2, b.p * 5))} />)}
        <rect y={FL} width={W} height={H - FL} fill="#1c0c08" />
        <g clipPath="url(#tb)"><g transform={`translate(0 ${2 * FL}) scale(1 -1)`} opacity={0.42}>{content}</g></g>
        <rect y={FL} width={W} height={H - FL} fill="url(#fl)" /><path d={`M0 ${FL}H${W}`} stroke="#ffb06a" strokeWidth={2} opacity={0.35} />
        <ellipse cx={CX} cy={FL + 14} rx={680} ry={22} fill="#000" opacity={0.5} /><rect x={CX - 660} y={FL - 22} width={1320} height={36} rx={14} fill="#7a3c1a" /><rect x={CX - 660} y={FL - 22} width={1320} height={7} rx={3} fill="#ffc48a" opacity={0.7} />
        <g fill="#ffcf9a" opacity={0.5}>{Array.from({length: 21}, (_, i) => <path key={i} transform={`translate(${CX - 600 + i * 60} ${FL - 2}) scale(9)`} d={S8} />)}</g>
        {content}
      </svg>
    </AbsoluteFill>
  );
};
