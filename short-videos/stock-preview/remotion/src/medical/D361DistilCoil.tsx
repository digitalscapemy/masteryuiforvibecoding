import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Flat grafik: kelalang didih merah, wap naik, gegelung pemeluwap, titisan ke kelalang penerima. */
const r = mulberry32(361), K = '#123c47';
const BB = Array.from({length: 26}, () => ({x: (r() - 0.5) * 210, p: r(), s: 6 + r() * 15, k: 2 + Math.floor(r() * 2)}));
const COIL = (() => { let d = 'M0 0'; for (let i = 0; i < 6; i++) d += 'c70 6 70 40 0 44c-70 4 -70 -20 0 -8'.replace('-20', '-14'); return d; })();

export const D361DistilCoil: React.FC = () => {
  const t = useT(), f = (t * 4) % 1, lv = 0;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} strokeLinecap="round" strokeLinejoin="round">
      <rect width={W} height={H} fill="#2fb5ad" /><circle cx={620} cy={520} r={470} fill="#48c7bd" /><circle cx={620} cy={520} r={330} fill="#63d6ca" />
      {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 211) % 860} r={6 + (i % 4) * 3} fill="#fff" opacity={0.12 + 0.12 * wave(t, 2, i * 0.13)} />)}
      <rect y={900} width={W} height={180} fill={K} /><rect y={900} width={W} height={20} fill="#1f5a66" />
      {/* tiang retort */}
      <rect x={130} y={870} width={300} height={34} rx={10} fill="#f3efe2" /><rect x={196} y={140} width={22} height={740} fill="#f3efe2" /><rect x={196} y={140} width={9} height={740} fill="#fff" /><path d="M206 470H330" stroke="#ffc24b" strokeWidth={24} /><circle cx={207} cy={470} r={22} fill="#e0982a" />
      {/* penunu */}
      <g transform="translate(430 0)"><path d="M-60 902H60L40 872H-40Z" fill="#f3efe2" /><rect x={-15} y={790} width={30} height={90} fill="#c9d6d3" />{[0, 1, 2].map((i) => { const h = [104, 74, 40][i] + 8 * wave(t, 8, i * 0.2) + 4 * wave(t, 13, i * 0.3), w = [30, 21, 12][i]; return <path key={i} d={`M0 ${786 - h}C${w * 0.7 + 5 * wave(t, 5)} ${786 - h * 0.55} ${w} ${786 - h * 0.3} ${w} ${786 - 12}Q${w} 790 0 790Q${-w} 790 ${-w} ${786 - 12}C${-w} ${786 - h * 0.3} ${-w * 0.7 + 5 * wave(t, 5)} ${786 - h * 0.55} 0 ${786 - h}Z`} fill={['#ff8f3c', '#ffc24b', '#fff3cf'][i]} />; })}</g>
      {/* kelalang bulat */}
      <g transform="translate(430 520)"><circle r={158} fill="#fff" opacity={0.35} /><path d={`M-138 ${10 + 6 * wave(t, 4)}Q-70 ${-4 - 8 * wave(t, 5)} 0 ${8 + 6 * wave(t, 4, 0.3)}T138 ${10 - 6 * wave(t, 4)}A138 138 0 0 1 -138 10Z`} fill="#ff5f57" /><path d="M-120 60A138 138 0 0 0 120 60A150 150 0 0 1 -120 60Z" fill="#c93a40" />
        {BB.map((b, i) => { const q = (t * b.k + b.p) % 1, y = 120 - q * 108, w = Math.sqrt(Math.max(0, 1 - (y / 140) ** 2)); return <circle key={i} cx={b.x * w + 5 * wave(t, 4, b.p)} cy={y} r={b.s * Math.min(1, q * 5) * Math.min(1, (1 - q) * 9)} fill="#ffb0a3" />; })}
        <path d="M-34 -150V-290H34V-150" fill="#fff" fillOpacity={0.35} /><path d="M-34 -152V-290M34 -152V-290" stroke="#fff" strokeWidth={9} /><circle r={156} fill="none" stroke="#fff" strokeWidth={10} /><path d="M-116 -50A126 126 0 0 1 -50 -116" stroke="#fff" strokeWidth={17} opacity={0.9} /><rect x={-48} y={-312} width={96} height={32} rx={9} fill="#ffc24b" />
        {Array.from({length: 7}, (_, i) => { const q = (t * 3 + i / 7) % 1; return <circle key={i} cx={(i % 2 ? 1 : -1) * 13 + 7 * wave(t, 3, i * 0.2)} cy={-20 - q * 250} r={9 + 11 * q} fill="#ffe1da" opacity={Math.sin(Math.PI * q) * 0.8} />; })}</g>
      {/* paip wap */}
      <path d="M430 210V170Q430 130 470 130H790Q830 130 830 170V250" stroke="#fff" strokeWidth={44} fill="none" opacity={0.45} /><path d="M408 210V166Q408 108 466 108H794Q852 108 852 166V250M452 210V178Q452 152 478 152H782Q808 152 808 178V250" stroke="#fff" strokeWidth={9} fill="none" />
      {Array.from({length: 11}, (_, i) => { const q = (t * 2 + i / 11) % 1, L = q * 520, x = L < 60 ? 430 : L < 460 ? 430 + (L - 60) : 830, y = L < 60 ? 190 - L : L < 460 ? 130 : 130 + (L - 460) * 1.6; return <circle key={i} cx={x} cy={y} r={11 + 3 * wave(t, 3, i * 0.2)} fill="#ffe1da" opacity={Math.min(1, q * 8) * Math.min(1, (1 - q) * 8)} />; })}
      {/* pemeluwap */}
      <g transform="translate(830 250)"><path d="M-84 30Q-84 0 -54 0H54Q84 0 84 30V350Q84 380 54 380H-54Q-84 380 -84 350Z" fill="#a8ecf0" opacity={0.65} />{Array.from({length: 6}, (_, i) => { const q = (t * 2 + i / 6) % 1; return <circle key={i} cx={(i % 2 ? 1 : -1) * (58 + 6 * wave(t, 2, i * 0.2))} cy={360 - q * 340} r={7 * Math.sin(Math.PI * q)} fill="#fff" />; })}
        <path d={COIL} stroke="#fff" strokeWidth={26} fill="none" transform="translate(0 6) scale(.86 1.62)" opacity={0.9} /><path d={COIL} stroke="#ff8a80" strokeWidth={13} fill="none" transform="translate(0 6) scale(.86 1.62)" strokeDasharray="30 26" strokeDashoffset={-t * 56 * 8} />
        <path d="M-84 30Q-84 0 -54 0H54Q84 0 84 30V350Q84 380 54 380H-54Q-84 380 -84 350Z" fill="none" stroke="#fff" strokeWidth={10} /><path d="M84 320H150M-84 50H-150" stroke="#fff" strokeWidth={24} /><path d="M150 320H190V520" stroke="#ffc24b" strokeWidth={15} fill="none" /><rect x={-36} y={-20} width={72} height={26} rx={8} fill="#ffc24b" /><path d="M0 380V436" stroke="#fff" strokeWidth={26} /><path d="M0 380V430" stroke="#ff8a80" strokeWidth={11} /></g>
      {/* titisan + kelalang penerima */}
      <path d="M0 -20C10 -4 14 4 14 11A14 14 0 0 1 -14 11C-14 4 -10 -4 0 -20Z" transform={`translate(830 ${706 + f * f * 92}) scale(${Math.min(1, f * 4)})`} fill="#ff5f57" />
      <g transform="translate(830 896)"><path d="M-30 -176V-130L-118 -22Q-128 0 -100 0H100Q128 0 118 -22L30 -130V-176Z" fill="#fff" opacity={0.35} /><path d={`M-78 ${-72 + lv + 3 * Math.sin(TAU * f)}Q0 ${-72 - 6 * Math.sin(TAU * f)} 78 ${-72 + 3 * Math.sin(TAU * f)}L112 -22Q118 -6 100 -6H-100Q-118 -6 -112 -22Z`} fill="#ff5f57" /><path d="M-30 -176V-130L-118 -22Q-128 0 -100 0H100Q128 0 118 -22L30 -130V-176" fill="none" stroke="#fff" strokeWidth={10} /><path d="M-40 -178H40" stroke="#ffc24b" strokeWidth={18} /><path d="M-70 -50L-88 -26" stroke="#fff" strokeWidth={10} />{f < 0.3 && <ellipse cy={-72} rx={16 + 130 * f} ry={3 + 14 * f} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - f / 0.3} />}</g>
      {/* buku & tabung */}
      <g transform="translate(1100 900)"><rect x={0} y={-36} width={210} height={36} rx={6} fill="#ffc24b" /><rect x={14} y={-70} width={180} height={34} rx={6} fill="#ff5f57" /><rect x={28} y={-62} width={90} height={8} rx={4} fill="#fff" opacity={0.7} /><path d="M104 -70V-170" stroke="none" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${46 + i * 56} -74)`}><path d="M-17 -110V-18A17 17 0 0 0 17 -18V-110Z" fill="#fff" opacity={0.5} /><path d={`M-17 ${-60 - i * 10 + 4 * wave(t, 2, i * 0.3)}V-18A17 17 0 0 0 17 -18V${-60 - i * 10 - 4 * wave(t, 2, i * 0.3)}Z`} fill={['#ffc24b', '#7a5fd0', '#2f8fd0'][i]} /><path d="M-22 -112H22" stroke={K} strokeWidth={9} /></g>)}</g>
    </svg>
  );
};
