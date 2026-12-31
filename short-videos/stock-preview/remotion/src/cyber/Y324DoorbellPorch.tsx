import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gouache: loceng pintu berkamera di beranda malam hujan; cincin LED, kipas imbasan merah, lampu dinding amber. */
const RAIN = (() => { const r = mulberry32(13); return Array.from({length: 190}, () => ({x: r() * 1150 + 860, p: r(), k: 2 + Math.floor(r() * 3), l: 40 + r() * 70, o: 0.15 + r() * 0.4})); })();
const DAB = (() => { const r = mulberry32(29); return Array.from({length: 150}, () => ({x: r() * W, y: r() * H, w: 60 + r() * 170, h: 7 + r() * 16, a: (r() - 0.5) * 8, k: r()})); })();
const SPL = (() => { const r = mulberry32(37); return Array.from({length: 22}, () => ({x: 900 + r() * 1000, y: 930 + r() * 130, p: r()})); })();

export const Y324DoorbellPorch: React.FC = () => {
  const t = useT(), lamp = 0.9 + 0.1 * wave(t, 7) * wave(t, 3), sc = 0.5 + 0.5 * wave(t, 1);
  return (
    <AbsoluteFill style={{background: '#142340'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14223f" /><stop offset="0.7" stopColor="#27446a" /><stop offset="1" stopColor="#3b5f7e" /></linearGradient>
          <radialGradient id="am"><stop offset="0" stopColor="#ffd27a" stopOpacity="0.95" /><stop offset="0.3" stopColor="#ffac4a" stopOpacity="0.42" /><stop offset="1" stopColor="#ff9330" stopOpacity="0" /></radialGradient>
          <linearGradient id="rd" gradientUnits="userSpaceOnUse" x1="640" y1="0" x2="1700" y2="0"><stop offset="0" stopColor="#ff3b4b" stopOpacity="0.62" /><stop offset="1" stopColor="#ff3b4b" stopOpacity="0" /></linearGradient>
          <radialGradient id="bl"><stop offset="0" stopColor="#6fe3ff" stopOpacity="0.8" /><stop offset="1" stopColor="#6fe3ff" stopOpacity="0" /></radialGradient>
          <linearGradient id="bd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#d9dfe6" /><stop offset="0.25" stopColor="#f7f9fb" /><stop offset="1" stopColor="#8b97a6" /></linearGradient>
          <clipPath id="wl"><rect x={0} y={0} width={860} height={H} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#n)" />
        {/* jalan: rumah jiran, pokok, lampu */}
        {[[1000, 560, 230, 210], [1290, 600, 200, 170], [1560, 540, 260, 230]].map(([x, y, w, h], i) => <g key={i}><path d={`M${x} ${y + h}V${y}L${x + w / 2} ${y - 100}L${x + w} ${y}V${y + h}Z`} fill={['#1c3354', '#213b5e', '#1a2f4e'][i]} /><path d={`M${x - 22} ${y + 8}L${x + w / 2} ${y - 118}L${x + w + 22} ${y + 8}`} stroke="#0f1d36" strokeWidth={20} fill="none" strokeLinejoin="round" />{[0, 1].map((k) => <rect key={k} x={x + 34 + k * (w / 2 - 6)} y={y + 40} width={52} height={62} rx={4} fill="#ffc46b" opacity={(k + i) % 2 ? 0.92 : 0.35} />)}</g>)}
        {[[950, 640, 1], [1500, 660, 0.8], [1880, 600, 1.2]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y + 140}) scale(${s}) rotate(${1.6 * wave(t, 2, i * 0.3)})`}><path d="M-9 0L-6 -140H6L9 0Z" fill="#0f1d36" /><path d="M0 -300C70 -290 96 -220 74 -170C60 -120 -60 -120 -76 -170C-98 -220 -64 -292 0 -300Z" fill="#1d4650" /><path d="M-10 -284C34 -280 50 -240 40 -210C10 -230 -40 -230 -60 -200C-66 -250 -40 -280 -10 -284Z" fill="#2d6466" /></g>)}
        <path d="M840 780H1920V1080H840Z" fill="#1b2f4a" />{[[1130, 60, '#ffc46b'], [1400, 44, '#ffc46b'], [1700, 70, '#ffc46b']].map(([x, w, c], i) => <g key={i} opacity={0.5}>{Array.from({length: 9}, (_, j) => <path key={j} d={`M${+x - +w / 2 + 10 * wave(t, 3, j * 0.17 + i * 0.2)} ${800 + j * 29}h${+w * (0.5 + 0.5 * Math.sin(j * 2 + i))}`} stroke={c as string} strokeWidth={10} strokeLinecap="round" opacity={1 - j * 0.09} />)}</g>)}
        {SPL.map((s, i) => { const k = (t * 5 + s.p) % 1; return <ellipse key={i} cx={s.x} cy={s.y} rx={6 + k * 34} ry={2 + k * 9} fill="none" stroke="#a9d2ea" strokeWidth={3.5} opacity={(1 - k) * 0.7 * Math.min(1, k * 8)} />; })}
        {RAIN.map((q, i) => { const k = (t * q.k + q.p) % 1, y = -120 + k * 1260; return <path key={i} d={`M${q.x - k * 130} ${y}l-${q.l * 0.1} ${q.l}`} stroke="#c3e2f5" strokeWidth={3} strokeLinecap="round" opacity={q.o} />; })}
        {/* dinding papan */}
        <g clipPath="url(#wl)">
          <rect width={860} height={H} fill="#8a4a35" />{Array.from({length: 11}, (_, i) => <g key={i}><rect y={i * 100} width={860} height={94} fill={['#a35a3e', '#97513a', '#ab6245'][i % 3]} /><rect y={i * 100 + 88} width={860} height={12} fill="#4e2520" /><path d={`M0 ${i * 100 + 5}H860`} stroke="#d78a5d" strokeWidth={5} opacity={0.6} /></g>)}
          {DAB.map((d, i) => <rect key={i} x={d.x * 0.5 - 40} y={d.y} width={d.w} height={d.h} rx={d.h / 2} fill={d.k > 0.5 ? '#c97a50' : '#6f3629'} opacity={0.26} transform={`rotate(${d.a} ${d.x * 0.5} ${d.y})`} />)}
          <circle cx={250} cy={300} r={620} fill="url(#am)" opacity={lamp * 0.8} />
        </g>
        <rect x={832} y={0} width={56} height={H} fill="#e6d2b4" /><rect x={868} y={0} width={20} height={H} fill="#9b8a7c" /><path d="M836 0V1080" stroke="#fff3da" strokeWidth={6} />
        {/* lampu dinding */}
        <g><path d="M150 190H186V360H150Z" fill="#221a22" /><path d="M176 236Q250 200 262 262" stroke="#221a22" strokeWidth={13} fill="none" /><path d="M206 270H318L300 430H224Z" fill="#ffe5a0" opacity={0.95} /><path d="M196 272L262 218L328 272Z" fill="#221a22" /><path d="M224 430H300L290 452H234Z" fill="#221a22" /><path d="M206 270L224 430M318 270L300 430M262 270V430" stroke="#221a22" strokeWidth={8} /><ellipse cx={262} cy={368} rx={15} ry={32 + 3 * wave(t, 6)} fill="#fff" /><circle cx={262} cy={350} r={240} fill="url(#am)" opacity={lamp} /></g>
        {/* imbasan */}
        <g transform={`rotate(${-9 + 18 * sc} 640 520)`}><path d="M650 500L1720 260V800L650 540Z" fill="url(#rd)" /><path d="M650 520H1660" stroke="#ff6a76" strokeWidth={5} strokeDasharray="24 18" strokeDashoffset={-t * 42 * 16} opacity={0.7} /></g>
        {/* loceng */}
        <g><rect x={536} y={338} width={210} height={492} rx={62} fill="#2b1512" opacity={0.5} transform="translate(20 26)" /><rect x={536} y={338} width={210} height={492} rx={62} fill="url(#bd)" /><rect x={556} y={358} width={170} height={452} rx={48} fill="#1b222d" /><path d="M572 400C574 376 592 370 616 370H660C620 390 596 430 590 520L572 560Z" fill="#fff" opacity={0.13} />
          <circle cx={641} cy={466} r={62} fill="#0a0d13" /><circle cx={641} cy={466} r={62} fill="none" stroke="#56637a" strokeWidth={7} /><circle cx={641} cy={466} r={38} fill="#1c2f52" /><circle cx={641 + 10 * (sc - 0.5)} cy={466} r={21} fill="#05070b" /><circle cx={641 + 10 * (sc - 0.5)} cy={466} r={9} fill="#ff3b4b" /><circle cx={624} cy={449} r={10} fill="#cfe6ff" opacity={0.85} />
          {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={601 + i * 16} cy={566} r={4.5} fill="#56637a" />)}
          <circle cx={641} cy={694} r={140} fill="url(#bl)" opacity={0.55 + 0.25 * wave(t, 2)} /><circle cx={641} cy={694} r={66} fill="#2a3444" /><circle cx={641} cy={694} r={58} fill="none" stroke="#31566e" strokeWidth={11} />{Array.from({length: 30}, (_, i) => { const a = (i / 30) * TAU, l = Math.max(0, Math.cos(a - TAU * 3 * t)) ** 2; return <circle key={i} cx={641 + Math.cos(a) * 58} cy={694 + Math.sin(a) * 58} r={5.5} fill="#9ff0ff" opacity={0.25 + 0.75 * l} />; })}<path d="M641 664C626 664 618 676 618 692C618 706 612 710 608 716H674C670 710 664 706 664 692C664 676 656 664 641 664ZM633 722a9 9 0 0 0 16 0Z" fill="#dff8ff" transform={`rotate(${7 * wave(t, 6)} 641 660)`} /></g>
        {/* titisan air di tepi bumbung */}
        <path d="M0 0H1920V46Q960 74 0 46Z" fill="#101b30" />{Array.from({length: 13}, (_, i) => { const k = (t * 3 + i * 0.29) % 1, x = 900 + i * 82; return <g key={i}><circle cx={x} cy={54} r={6 * Math.min(1, k * 3)} fill="#c3e2f5" /><ellipse cx={x} cy={58 + k * k * 980} rx={4.5} ry={11} fill="#c3e2f5" opacity={k > 0.05 && k < 0.95 ? 0.8 : 0} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
