import React from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';
import {fr, G, lerp, seq, sm, Sv} from './P0601StartCorral';

const r = mulberry32(1249), NOI = seq(40, () => seq(8, () => r() - 0.5));
/** Buku selak: kasut berlari, muka surat menyelak 12 kali sesaat. */
export const P0793FlipbookShoe: React.FC = () => {
  const t = useT(), F = 60, q = t * F, n = Math.floor(q) % F, u = q - Math.floor(q), ST = 20;
  // lakaran bingkai k: dua kasut dalam kitaran larian 12 bingkai
  const draw = (k: number) => { const a = (((k % 12) + 12) % 12) / 12 * TAU, j = NOI[k % 40], jt = (i: number) => j[i % 8] * 5; const shoe = (ph: number, b: boolean) => { const s = Math.sin(a + ph), c = Math.cos(a + ph), x = 480 + 190 * s, y = 430 - Math.max(0, c) * 150, rot = c > 0 ? -44 * Math.max(0, -s + 0.2) + 20 * Math.max(0, s) : 24 * Math.max(0, -s) * 0.8 - 14 * Math.max(0, s); return <g transform={`translate(${x + jt(0)} ${y + jt(1)}) rotate(${rot})`} opacity={b ? 0.5 : 1}>{[0, 1].map((m) => <g key={m} transform={`translate(${m * jt(2)} ${m * jt(3)})`} opacity={m ? 0.45 : 1}><path d={`M-118 34C-126 -6 -122 -44 -110 -70C-94 -88 -66 -78 -52 -52C-30 -40 -10 -50 4 -74C34 -40 76 -6 120 4C142 10 150 22 148 38`} stroke="#3a3f4a" strokeWidth={5.5} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-122 36H152Q158 62 134 64H-104Q-126 62 -122 36Z" stroke="#3a3f4a" strokeWidth={5.5} fill="#fff" fillOpacity={0.6} strokeLinejoin="round" /></g>)}<path d="M-14 -50L14 -26M8 -58L36 -32M32 -38L58 -14" stroke="#2f6fd0" strokeWidth={6} strokeLinecap="round" /><path d="M-96 8L-76 -22L-58 6L-38 -24L-18 6" stroke="#2f6fd0" strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />{seq(7, (i) => <path key={i} d={`M${-92 + i * 34} 42l-10 16`} stroke="#3a3f4a" strokeWidth={3.5} strokeLinecap="round" />)}{seq(6, (i) => <path key={i} d={`M${56 + i * 13} ${-4 + i * 3}l-13 30`} stroke="#3a3f4a" strokeWidth={2.4} opacity={0.5} />)}</g>; };
    return <g><path d={`M110 ${506 + jt(4)}Q480 ${500 + jt(5)} 860 ${508 + jt(6)}`} stroke="#3a3f4a" strokeWidth={4.5} fill="none" strokeLinecap="round" />{seq(7, (i) => { const x = 130 + fr(i / 7 - k / 12 * (1 / 7) * 3 * (12 / 12)) * 700; return <path key={i} d={`M${x} ${532 + (i % 2) * 20}h${44}`} stroke="#3a3f4a" strokeWidth={4} strokeLinecap="round" opacity={0.6} />; })}{shoe(Math.PI, true)}{shoe(0, false)}{seq(4, (i) => <path key={i} d={`M${170 - i * 16 + jt(i)} ${240 + i * 56}h${100 - i * 12}`} stroke="#2f6fd0" strokeWidth={5} strokeLinecap="round" opacity={0.45 + 0.4 * fr((k + i * 3) / 12)} />)}<path d={sm([[650, 130], [690, 96], [730, 112], [770, 84], [812, 112], [846, 134]])} stroke="#3a3f4a" strokeWidth={4} fill="none" opacity={0.5} /><path d="M640 138H856" stroke="#3a3f4a" strokeWidth={4} opacity={0.5} /></g>; };
  const page = (k: number, sh = 0) => <g><rect width={960} height={620} rx={6} fill="#fdf9ee" /><rect width={960} height={620} rx={6} fill="url(#pg)" />{draw(k)}{sh > 0 && <rect width={960} height={620} rx={6} fill="#3a2a1a" opacity={sh} />}</g>;
  const a = u * Math.PI, cs = Math.cos(a), up = Math.sin(a);
  return (
    <Sv bg="#8fa9c0">
      <defs><G id="tb" a={[0, 0, 1, 1]} s={[[0, '#c9dbe8'], [0.5, '#9fbcd0'], [1, '#6f90a9']]} /><G id="pg" a={[0, 0, 0, 1]} s={[[0, '#8a7a5a', 0.22], [0.08, '#fff', 0], [1, '#8a7a5a', 0.06]]} /><G id="sh" r s={[[0, '#1d3040', 0.5], [1, '#1d3040', 0]]} /><G id="lt" r a={[0.3, 0.1, 0.9]} s={[[0, '#fff', 0.35], [0.5, '#fff', 0], [1, '#16283a', 0.3]]} /></defs>
      <rect width={W} height={H} fill="url(#tb)" />{seq(13, (i) => <path key={i} d={`M${-200 + i * 190} 0L${-420 + i * 190} 1080`} stroke="#fff" strokeWidth={2} opacity={0.1} />)}
      {/* pensel & getah pemadam di kiri */}
      <g transform="translate(250 560) rotate(-64)"><rect x={-284} y={-4} width={520} height={44} rx={8} fill="#1d3040" opacity={0.25} transform="translate(9 17)" /><rect x={-240} y={-21} width={420} height={42} fill="#2f6fd0" /><rect x={-240} y={-21} width={420} height={13} fill="#6fa3f0" /><rect x={-240} y={9} width={420} height={12} fill="#1f4fa0" /><path d="M180 -21L268 -4V4L180 21Z" fill="#f0d3a4" /><path d="M240 -9.5L270 -2V2L240 9.5Z" fill="#3a3f4a" /><rect x={-276} y={-21} width={36} height={42} fill="#c9d3dc" /><rect x={-316} y={-21} width={42} height={42} rx={11} fill="#f28a9a" /></g>
      <g transform="translate(330 880) rotate(14)"><rect x={9} y={15} width={170} height={84} rx={14} fill="#1d3040" opacity={0.25} /><rect width={170} height={84} rx={14} fill="#fdfdfb" /><path d="M0 14Q0 0 14 0H92V84H14Q0 84 0 70Z" fill="#2f6fd0" /><path d="M0 60H92V84H14Q0 84 0 70Z" fill="#1f4fa0" opacity={0.6} /></g>
      {/* buku */}
      <g transform="translate(1180 620) rotate(5) skewX(-7)"><ellipse cx={40} cy={370} rx={640} ry={84} fill="url(#sh)" /><g transform="translate(-480 -290)">
        {seq(ST, (i) => <rect key={i} x={(ST - i) * 1.1} y={(ST - i) * 2.4} width={960} height={620} rx={6} fill={i % 2 ? '#e6dcc2' : '#f6efdc'} stroke="#b9ab88" strokeWidth={0.8} />)}
        {page(n + 1, 0.2 * (1 - u) * (u < 0.5 ? 1 : 1))}
        {/* muka menyelak ke atas mengelilingi jilid atas */}
        {cs > 0.02 && <g transform={`scale(1 ${cs}) skewX(${-7 * up})`}>{page(n, 0.2 * up)}</g>}
        {cs < -0.02 && <g transform={`scale(1 ${cs * 0.9}) skewX(${7 * up})`} opacity={Math.min(1, (1 - u) * 5)}><rect width={960} height={620} rx={6} fill="#efe6cf" /><rect width={960} height={620} rx={6} fill="#3a2a1a" opacity={0.16 * up} /></g>}
        {/* jilid & klip */}<rect x={-16} y={-32} width={992} height={60} rx={9} fill="#1d3040" opacity={0.25} transform="translate(5 9)" /><rect x={-16} y={-36} width={992} height={60} rx={9} fill="#3a4250" /><rect x={-16} y={-36} width={992} height={18} rx={9} fill="#6b7688" />{[180, 780].map((x) => <g key={x}><path d={`M${x - 34} -32V-92Q${x} -126 ${x + 34} -92V-32`} stroke="#c9d3dc" strokeWidth={9} fill="none" /><circle cx={x} cy={-6} r={10} fill="#c9d3dc" /></g>)}</g></g>
      <rect width={W} height={H} fill="url(#lt)" />{lerp(0, 0, 0) ? <path d={`M${TAU}`} /> : null}
    </Sv>
  );
};
