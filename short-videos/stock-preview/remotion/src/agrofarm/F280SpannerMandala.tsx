import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mandala daripada sepana, nat, gegancu dan pemutar skru; cincin berputar bertentangan arah satu sektor simetri setiap loop dan bernafas keluar masuk. */
const SP = (L: number, w: number) => { // sepana cincin-terbuka menegak, tengah di 0
  const h = L / 2, j = w * 1.5;
  return `M${-w * 0.5} ${h - j}V${-h + j * 1.2}C${-j * 1.05} ${-h + j * 0.7} ${-j * 1.1} ${-h - j * 0.2} ${-j * 0.6} ${-h - j * 0.75}L${-j * 0.36} ${-h + j * 0.1}L0 ${-h + j * 0.42}L${j * 0.36} ${-h + j * 0.1}L${j * 0.6} ${-h - j * 0.75}C${j * 1.1} ${-h - j * 0.2} ${j * 1.05} ${-h + j * 0.7} ${w * 0.5} ${-h + j * 1.2}V${h - j}A${j} ${j} 0 1 1 ${-w * 0.5} ${h - j}Z`;
};
const hex = (r: number, a0 = 0) => Array.from({length: 6}, (_, i) => `${i ? 'L' : 'M'}${(Math.cos((i * TAU) / 6 + a0) * r).toFixed(1)} ${(Math.sin((i * TAU) / 6 + a0) * r).toFixed(1)}`).join('') + 'Z';

export const F280SpannerMandala: React.FC = () => {
  const t = useT();
  const Ring: React.FC<{n: number; r: number; dir: number; k?: number; off?: number; children: (i: number) => React.ReactNode; amp?: number; ph?: number}> = ({n, r, dir, k = 1, off = 0, children, amp = 0, ph = 0}) => (
    <g transform={`rotate(${off + (dir * t * 360 * k) / n})`}>{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-r - amp * wave(t, 2, ph)})`}>{children(i)}</g>)}</g>
  );
  return (
    <AbsoluteFill style={{background: '#7c1220'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="b280" cx=".5" cy=".5" r=".62"><stop offset="0" stopColor="#d93042" /><stop offset=".5" stopColor="#a81b2e" /><stop offset="1" stopColor="#4d0a18" /></radialGradient>
          <linearGradient id="c280" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7f8b99" /><stop offset=".35" stopColor="#ffffff" /><stop offset=".6" stopColor="#cfd8e0" /><stop offset="1" stopColor="#5c6775" /></linearGradient>
          <linearGradient id="d280" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe8a6" /><stop offset=".5" stopColor="#e2a63a" /><stop offset="1" stopColor="#9c6411" /></linearGradient>
          <radialGradient id="dr280"><stop offset="0" stopColor="#fff0bd" /><stop offset=".7" stopColor="#e2a63a" /><stop offset="1" stopColor="#a86d14" /></radialGradient>
          <radialGradient id="cr280"><stop offset=".84" stopColor="#6d7886" /><stop offset=".9" stopColor="#ffffff" /><stop offset=".95" stopColor="#c3ced8" /><stop offset="1" stopColor="#8894a2" /></radialGradient>
          <linearGradient id="k280" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1a0f1c" /><stop offset=".4" stopColor="#57384f" /><stop offset="1" stopColor="#1a0f1c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#b280)" />
        <g transform="translate(960 540)">
          {/* corak sinar */}
          <g transform={`rotate(${t * 15})`}>{Array.from({length: 24}, (_, i) => <path key={i} transform={`rotate(${i * 15})`} d="M0 -330L60 -1250H-60Z" fill="#fff" opacity={i % 1 ? 0 : 0.035} />)}</g>
          {/* cincin luar: spanner besar */}
          <Ring n={24} r={800} dir={-1} amp={16} ph={0.25}>{() => <g><path d={SP(330, 30)} fill="#2b0710" opacity={0.45} transform="translate(9 9)" /><path d={SP(330, 30)} fill="url(#c280)" stroke="#2b0710" strokeWidth={3} /><circle cy={142} r={21} fill="#7a1220" stroke="#2b0710" strokeWidth={3} /><path d="M0 -84V88" stroke="#8a96a4" strokeWidth={9} strokeLinecap="round" /></g>}</Ring>
          <Ring n={24} r={585} dir={1} off={7.5} amp={8} ph={0.1}>{(i) => <g transform={`rotate(${t * 60 * (i % 1 ? 1 : 1)})`}><path d={hex(29)} fill="url(#dr280)" stroke="#2b0710" strokeWidth={3} /><circle r={14} fill="#7a1220" stroke="#2b0710" strokeWidth={3} /></g>}</Ring>
          {/* pemutar skru */}
          <Ring n={12} r={470} dir={1} amp={12}>{() => <g><g transform="translate(7 8)" opacity={0.4} fill="#2b0710"><rect x={-19} y={-20} width={38} height={104} rx={16} /><rect x={-6} y={-110} width={12} height={94} /></g><path d="M-6 -20V-92L-12 -112H12L6 -92V-20Z" fill="url(#c280)" stroke="#2b0710" strokeWidth={2.5} /><rect x={-19} y={-22} width={38} height={108} rx={16} fill="url(#d280)" stroke="#2b0710" strokeWidth={3} /><path d="M-8 -8V68M8 -8V68" stroke="#8a560d" strokeWidth={5} strokeLinecap="round" /></g>}</Ring>
          <Ring n={12} r={470} dir={1} off={15} amp={-12}>{() => <g><path d={SP(190, 20)} fill="#2b0710" opacity={0.4} transform="translate(7 8)" /><path d={SP(190, 20)} fill="url(#k280)" stroke="#e9b04a" strokeWidth={3} /><circle cy={80} r={13} fill="#7a1220" stroke="#e9b04a" strokeWidth={3} /></g>}</Ring>
          {/* gegancu cincin tengah */}
          <g transform={`rotate(${-t * 30})`}><path d={Array.from({length: 48}, (_, i) => { const p = (q: number, r: number) => `${Math.sin(((i + q) / 48) * TAU) * r} ${-Math.cos(((i + q) / 48) * TAU) * r}`; return `${i ? 'L' : 'M'}${p(-0.3, 330)}L${p(-0.16, 352)}L${p(0.16, 352)}L${p(0.3, 330)}`; }).join('') + 'Z'} fill="url(#cr280)" stroke="#2b0710" strokeWidth={3} /><circle r={306} fill="none" stroke="#5c6775" strokeWidth={4} /></g><circle r={286} fill="#3d0815" />
          <Ring n={12} r={258} dir={-1}>{() => <g><circle r={17} fill="url(#d280)" stroke="#2b0710" strokeWidth={3} /><path d="M-10 0H10" stroke="#5a360a" strokeWidth={5} /></g>}</Ring>
          {/* cincin dalam */}
          <Ring n={12} r={158} dir={1} amp={9} ph={0.3}>{() => <g><path d={SP(140, 17)} fill="#000" opacity={0.35} transform="translate(5 6)" /><path d={SP(140, 17)} fill="url(#c280)" stroke="#2b0710" strokeWidth={2.5} /><circle cy={58} r={11} fill="#3d0815" stroke="#2b0710" strokeWidth={2.5} /></g>}</Ring>
          <circle r={86} fill="#2b0710" opacity={0.9} /><g transform={`rotate(${t * 60})`}><path d={hex(82)} fill="url(#dr280)" stroke="#2b0710" strokeWidth={4} /></g><path d={hex(66, 0)} fill="none" stroke="#ffe8a6" strokeWidth={3} transform={`rotate(${t * 60})`} opacity={0.8} /><circle r={44} fill="#2b0710" /><circle r={38} fill="#7a1220" />{[34, 28, 22].map((r) => <circle key={r} r={r} fill="none" stroke="#c23446" strokeWidth={2.5} />)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
