import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Lakaran arang: kuda di kandang hospital veterinar dengan balutan kaki, kepala mengangguk, ekor berayun, debu dalam jalur cahaya. Ruang teks kiri. */
const K = '#2b2320', P = '#e9ddc8';
const TEX = (() => { const r = mulberry32(5); return Array.from({length: 360}, () => ({x: r() * W, y: r() * H, l: 60 + r() * 240, a: -58 + r() * 22, o: 0.03 + r() * 0.07, w: 2 + r() * 9})); })();
const BODY = 'M-330 -40C-350 -130 -280 -190 -180 -180C-90 -172 0 -160 90 -186C160 -206 230 -190 262 -120C284 -60 270 10 230 56C170 96 90 92 10 84C-80 80 -150 104 -230 90C-290 76 -322 20 -330 -40Z';
const HAT = (() => { const r = mulberry32(12); let a = '', b = ''; for (let i = 0; i < 210; i++) { const x = -330 + r() * 600, y = -180 + r() * 270, l = 26 + r() * 50, s = `M${x.toFixed(0)} ${y.toFixed(0)}q${(l * 0.3).toFixed(0)} ${(l * 0.35).toFixed(0)} ${(l * 0.2).toFixed(0)} ${l.toFixed(0)}`; if (y > -20 + r() * 80 || x < -260) a += s; else b += s; } return {a, b}; })();
const HAY = (() => { const r = mulberry32(31); return Array.from({length: 230}, () => ({x: 640 + r() * 1280, y: 930 + r() * 130, a: -30 + r() * 60, l: 30 + r() * 70, c: r()})); })();
/** garis arang: dua lapis beralih sedikit */
const Ch: React.FC<{d: string; w: number; o?: number; f?: string}> = ({d, w, o = 0.85, f = 'none'}) => <g strokeLinecap="round" strokeLinejoin="round"><path d={d} fill={f} stroke={K} strokeWidth={w} opacity={o} /><path d={d} fill="none" stroke={K} strokeWidth={w * 0.5} opacity={o * 0.55} transform="translate(4 -3)" strokeDasharray="60 7 24 11" /><path d={d} fill="none" stroke={P} strokeWidth={w * 0.25} opacity={0.5} strokeDasharray="8 13 3 17" /></g>;
export const D436HorseBandage: React.FC = () => {
  const t = useT(), nod = wave(t, 1) * 7 + wave(t, 2, 0.15) * 3, tail = wave(t, 2) * 12, ear = pulse(t, 0.3, 0.02) * 20 + pulse(t, 0.7, 0.02) * 16, bl = 1 - Math.min(1, pulse(t, 0.45, 0.012) + pulse(t, 0.95, 0.012)), br = 1 + 0.012 * wave(t, 3);
  const Leg = (x: number, y: number, k: number, band: boolean, dk: boolean) => <g transform={`translate(${x} ${y})`}><path d={`M-46 -30C-40 60 ${-26 + k} 110 ${-22 + k} 160C${-26 + k} 220 ${-22 + k} 280 ${-26 + k} 330L${-40 + k} 366H${34 + k}L${22 + k} 330C${22 + k} 280 ${26 + k} 220 ${22 + k} 160C${28 + k} 110 46 50 48 -30Z`} fill={dk ? '#8d7a68' : '#b7a48e'} /><Ch d={`M-46 -30C-40 60 ${-26 + k} 110 ${-22 + k} 160C${-26 + k} 220 ${-22 + k} 280 ${-26 + k} 330M48 -30C46 50 ${28 + k} 110 ${22 + k} 160C${26 + k} 220 ${22 + k} 280 ${22 + k} 330`} w={6} /><path d={`M${-26 + k} 330H${22 + k}L${34 + k} 366H${-40 + k}Z`} fill={K} />{band && <g><path d={`M${-34 + k} 166H${34 + k}L${32 + k} 306H${-34 + k}Z`} fill="#fbf5e8" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${-34 + k} ${188 + i * 22}L${34 + k} ${170 + i * 22}`} stroke={K} strokeWidth={3.4} opacity={0.55} />)}<path d={`M${-34 + k} 166H${34 + k}L${32 + k} 306H${-34 + k}Z`} fill="none" stroke={K} strokeWidth={6} opacity={0.85} strokeLinejoin="round" /><path transform={`translate(${k} 238)`} d="M0 20C-26 -4 -14 -26 0 -10C14 -26 26 -4 0 20Z" fill="#2f8f7a" /></g>}</g>;
  return (
    <AbsoluteFill style={{background: P}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><radialGradient id="lt" cx="0.3" cy="0.2" r="0.9"><stop offset="0" stopColor="#fff8e8" /><stop offset="0.6" stopColor="#ddcbb0" /><stop offset="1" stopColor="#a48c72" /></radialGradient><linearGradient id="ry" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbe9" stopOpacity="0.8" /><stop offset="1" stopColor="#fffbe9" stopOpacity="0" /></linearGradient><clipPath id="bd"><path d={BODY} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#lt)" />
      {Array.from({length: 9}, (_, i) => <g key={i}><path d={`M${880 + i * 124} 0V900`} stroke="#6f5a48" strokeWidth={112} opacity={0.1 + (i % 3) * 0.05} /><path d={`M${820 + i * 124} 0V900`} stroke={K} strokeWidth={5} opacity={0.4} /></g>)}
      <g><rect x={1520} y={90} width={250} height={250} fill="#fffaf0" /><Ch d="M1520 90H1770V340H1520ZM1645 90V340M1520 215H1770" w={13} /></g>
      <path d={`M1520 90L${520 + wave(t, 1) * 40} 1080H${1130 + wave(t, 1) * 40}L1770 340V90Z`} fill="url(#ry)" opacity={0.7} transform="translate(0 0)" />
      <path d="M0 900C500 880 1300 890 1920 900V1080H0Z" fill="#8c7560" opacity={0.55} />
      {TEX.map((q, i) => <path key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} d={`M0 0H${q.l}`} stroke={K} strokeWidth={q.w} opacity={q.o} strokeLinecap="round" />)}
      {/* baldi */}
      <g transform="translate(870 950)"><ellipse cx={10} cy={8} rx={96} ry={14} fill={K} opacity={0.35} /><path d="M-70 -110H70L54 4H-54Z" fill="#c9b79e" /><Ch d="M-70 -110H70L54 4H-54ZM-64 -76H64" w={7} /><ellipse cy={-110} rx={70} ry={16} fill="#e8dcc6" stroke={K} strokeWidth={6} /><path d="M-66 -112C-50 -190 50 -190 66 -112" stroke={K} strokeWidth={6} fill="none" /></g>
      <ellipse cx={1360} cy={962} rx={400} ry={26} fill={K} opacity={0.42} />
      <g transform="translate(1390 566)">
        {Leg(-216, 40, 26, false, true)}{Leg(150, 40, -14, false, true)}
        {/* ekor */}
        <g transform={`rotate(${tail * 0.4} 250 -130)`}>{Array.from({length: 16}, (_, i) => <path key={i} d={`M${246 + i * 1.6} ${-140 + i * 3}C${300 + i * 4} ${-110} ${316 + tail * 1.6 + i * 3} 60 ${280 + tail * 3 + i * 6 + wave(t, 2, i * 0.03) * 8} ${200 + (i % 5) * 22}`} stroke={i % 3 ? K : '#6b5646'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />)}</g>
        <g transform={`scale(1 ${br})`}><path d={BODY} fill="#c4b19a" /><g clipPath="url(#bd)"><path d={HAT.b} stroke="#8a7460" strokeWidth={5} fill="none" opacity={0.6} /><path d={HAT.a} stroke={K} strokeWidth={6} fill="none" opacity={0.42} /><path d="M-300 70C-100 40 100 60 250 20V120H-300Z" fill={K} opacity={0.22} /><path d="M-200 -160C-80 -140 60 -140 160 -176" stroke="#fff6e4" strokeWidth={20} fill="none" opacity={0.5} strokeLinecap="round" /></g><Ch d={BODY} w={8} /></g>
        {Leg(-262, 40, -8, true, false)}{Leg(206, 36, 14, false, false)}
        {/* leher & kepala */}
        <g transform={`rotate(${nod} -250 -90)`}>
          <path d="M-170 -176C-220 -250 -290 -330 -350 -380C-420 -390 -470 -350 -480 -300C-440 -230 -400 -120 -330 0C-280 10 -190 -80 -170 -176Z" fill="#c4b19a" /><path d="M-330 -20C-390 -130 -430 -230 -462 -296C-420 -240 -350 -160 -250 -60Z" fill={K} opacity={0.22} /><Ch d="M-180 -180C-230 -254 -290 -330 -350 -380M-470 -292C-440 -230 -400 -120 -330 0" w={8} />
          {Array.from({length: 24}, (_, i) => { const u = i / 23, x = -346 + u * 176, y = -384 + u * 210; return <path key={i} d={`M${x} ${y}C${x - 34} ${y + 24} ${x - 40 + wave(t, 2, u * 0.4) * 10} ${y + 70} ${x - 16 + wave(t, 2, u * 0.4) * 14} ${y + 108}`} stroke={i % 3 ? K : '#6b5646'} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />; })}
          <g transform={`rotate(${ear * 0.6} -372 -392)`}><path d="M-392 -384C-396 -430 -380 -462 -360 -474C-346 -444 -344 -410 -352 -384Z" fill="#b7a48e" stroke={K} strokeWidth={7} strokeLinejoin="round" /></g><g transform={`rotate(${-ear} -404 -384)`}><path d="M-428 -376C-438 -420 -426 -454 -408 -468C-390 -440 -384 -404 -390 -378Z" fill="#c4b19a" stroke={K} strokeWidth={7} strokeLinejoin="round" /></g>
          <path d="M-352 -388C-420 -400 -470 -370 -496 -310C-530 -240 -580 -170 -610 -130C-630 -96 -610 -64 -576 -62C-540 -56 -520 -80 -500 -104C-460 -130 -410 -170 -380 -220C-340 -270 -330 -340 -352 -388Z" fill="#cdbba4" /><path d="M-500 -104C-460 -130 -410 -170 -380 -220C-350 -260 -336 -310 -342 -350C-380 -280 -440 -200 -520 -130Z" fill={K} opacity={0.22} /><Ch d="M-352 -388C-420 -400 -470 -370 -496 -310C-530 -240 -580 -170 -610 -130C-630 -96 -610 -64 -576 -62C-540 -56 -520 -80 -500 -104C-460 -130 -410 -170 -380 -220" w={8} />
          <path d="M-452 -350C-480 -290 -540 -210 -574 -160C-560 -150 -540 -160 -530 -176C-490 -230 -450 -290 -436 -340Z" fill="#fff8ea" /><g transform={`translate(-436 -292) rotate(-50) scale(1 ${Math.max(0.12, bl)})`}><ellipse rx={18} ry={13} fill={K} /><circle cx={6} cy={-4} r={4.4} fill="#fff" /></g><path d="M-458 -312Q-440 -322 -418 -306" stroke={K} strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={-596} cy={-112} rx={7} ry={12} fill={K} transform="rotate(30 -596 -112)" /><path d="M-600 -80C-580 -84 -560 -92 -548 -104" stroke={K} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M-470 -354L-400 -196M-560 -190L-498 -112" stroke="#2f8f7a" strokeWidth={14} strokeLinecap="round" /><path d="M-540 -166L-426 -260" stroke="#2f8f7a" strokeWidth={14} strokeLinecap="round" /><circle cx={-432} cy={-262} r={12} fill="#e9ddc8" stroke={K} strokeWidth={5} />
        </g>
      </g>
      {HAY.map((h, i) => <path key={i} transform={`translate(${h.x} ${h.y}) rotate(${h.a})`} d={`M0 0Q${h.l / 2} -7 ${h.l} 0`} stroke={h.c > 0.6 ? K : h.c > 0.3 ? '#8a7048' : '#f3e3b8'} strokeWidth={4} opacity={0.7} fill="none" strokeLinecap="round" />)}
      {Array.from({length: 46}, (_, i) => { const r = mulberry32(i + 50), u = (r() + t) % 1, f = r(); return <circle key={i} cx={760 + r() * 860 + wave(t, 1, r()) * 40 + (1 - f) * 100} cy={900 - u * 760} r={1.6 + r() * 3} fill="#fffbe9" opacity={0.9 * Math.sin(Math.PI * u)} />; })}
    </svg></AbsoluteFill>
  );
};
