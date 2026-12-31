import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anak lembu Jersey menyusu dari botol di pemegang pagar: tekak berdenyut, buih naik, paras susu surut dan penuh semula. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const r = mulberry32(77);
const STR = Array.from({length: 260}, () => ({x: r() * W, y: 890 + r() * 190, l: 30 + r() * 80, a: r() * 50 - 25, c: ['#f3d38a', '#d9ab55', '#fbe7b2', '#c08d3e'][Math.floor(r() * 4)]})).sort((a, b) => a.y - b.y);
const BTL = 'M-62 -250C-62 -276 62 -276 62 -250V60C62 104 40 120 34 150H-34C-40 120 -62 104 -62 60Z';
const BODY = [[1210, 500], [1300, 440], [1440, 424], [1580, 430], [1710, 446], [1790, 510], [1800, 610], [1760, 690], [1640, 716], [1480, 726], [1340, 716], [1240, 660]];

export const F077CalfBottle: React.FC = () => {
  const t = useT(), S = 12, su = Math.sin(TAU * t * S), suck = su * 7, lv = 0.5 + 0.5 * Math.cos(TAU * t), br = 1 + wave(t, 3) * 0.008, tail = wave(t, 3, 0.1) * 26, ear = wave(t, 2) * 7 + Math.max(0, wave(t, 6)) * Math.max(0, wave(t, 1, 0.2)) * 16;
  const lid = 1 - Math.pow(Math.max(0, wave(t, 2, 0.35)), 24) * 0.9;
  return (
    <AbsoluteFill style={{background: '#cfe6ef'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9dcea" /><stop offset="1" stopColor="#e9f4f3" /></linearGradient>
          <linearGradient id="co" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dba066" /><stop offset="0.6" stopColor="#c07c43" /><stop offset="1" stopColor="#8f5429" /></linearGradient>
          <linearGradient id="hd" x1="0.2" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor="#e3ac74" /><stop offset="0.6" stopColor="#c7854c" /><stop offset="1" stopColor="#965a2e" /></linearGradient>
          <linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdfdfb" /><stop offset="1" stopColor="#c3cfd4" /></linearGradient>
          <linearGradient id="gs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="0.3" stopColor="#dff0f5" stopOpacity="0.35" /><stop offset="1" stopColor="#8fb7c6" stopOpacity="0.6" /></linearGradient>
          <linearGradient id="mk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#fbf5e8" /><stop offset="1" stopColor="#dcd2c0" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fffbe8" stopOpacity="0.8" /><stop offset="1" stopColor="#fffbe8" stopOpacity="0" /></linearGradient>
          <clipPath id="bt"><path d={BTL} /></clipPath><clipPath id="bd"><path d={sp(BODY)} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {Array.from({length: 13}, (_, i) => <g key={i}><rect x={i * 160 - 10} width={150} height={820} fill={i % 2 ? '#c3e0eb' : '#d3e9f0'} opacity={0.7} /><path d={`M${i * 160 + 30} 60q8 200 -4 380M${i * 160 + 90} 300q-10 180 4 420`} stroke="#a3c8d6" strokeWidth={3} fill="none" opacity={0.5} /></g>)}
        <path d="M-40 -40H520L1240 900H420Z" fill="url(#lt)" opacity={0.5 + 0.08 * wave(t, 1)} /><path d="M620 -40H820L1560 900H1300Z" fill="url(#lt)" opacity={0.35 + 0.08 * wave(t, 1, 0.3)} />
        <rect y={800} width={W} height={280} fill="#e2b767" /><rect y={796} width={W} height={12} fill="#8fb4c2" />
        {STR.slice(0, 150).map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y - 70}) rotate(${s.a})`} d={`M${-s.l} 0Q0 -8 ${s.l} 0`} stroke={s.c} strokeWidth={7} fill="none" strokeLinecap="round" />)}
        <ellipse cx={1500} cy={948} rx={380} ry={34} fill="#6b3f1a" opacity={0.35} />
        {/* ekor + kaki jauh */}
        <g transform={`rotate(${tail * 0.5} 1786 500)`}><path d={`M1776 490C1830 520 ${1846 + tail * 0.6} 620 ${1826 + tail} 720`} stroke="#b06f3a" strokeWidth={18} fill="none" strokeLinecap="round" /><path d={`M${1826 + tail} 700C${1800 + tail * 1.2} 760 ${1812 + tail * 1.4} 800 ${1830 + tail * 1.5} 824C${1856 + tail * 1.3} 790 ${1856 + tail} 740 ${1840 + tail} 700Z`} fill="#4a2a1a" /></g>
        {[[1370, 0], [1650, 1]].map(([x, b], i) => <g key={i}><path d={b ? `M${x} 640C${x + 60} 720 ${x + 10} 780 ${x + 36} 920H${x + 76}C${x + 70} 800 ${x + 120} 740 ${x + 110} 640Z` : `M${x - 40} 680C${x - 30} 780 ${x - 26} 840 ${x - 22} 920H${x + 20}C${x + 20} 840 ${x + 30} 780 ${x + 40} 680Z`} fill="#8f5429" /><path d={`M${b ? x + 32 : x - 26} 914h48v26h-54Z`} fill="#3a2520" /></g>)}
        {/* badan */}
        <g transform={`translate(0 720) scale(1 ${br}) translate(0 -720)`}><path d={sp(BODY)} fill="url(#co)" /><g clipPath="url(#bd)"><path d={sp([[1180, 650], [1340, 670], [1560, 680], [1760, 640], [1800, 760], [1180, 780]])} fill="#f6dfc0" opacity={0.75} /><path d={sp([[1480, 400], [1600, 410], [1650, 480], [1600, 560], [1500, 560], [1450, 490]])} fill="#fff4e2" /><path d="M1240 470C1360 410 1600 410 1760 470" stroke="#f6cf9c" strokeWidth={18} opacity={0.6} fill="none" /></g></g>
        {[[1300, 0], [1720, 1]].map(([x, b], i) => <g key={i}><path d={b ? `M${x - 70} 600C${x - 20} 720 ${x - 60} 780 ${x - 30} 930H${x + 16}C${x + 14} 800 ${x + 74} 730 ${x + 74} 580Z` : `M${x - 52} 660C${x - 36} 780 ${x - 32} 860 ${x - 28} 930H${x + 20}C${x + 22} 850 ${x + 36} 780 ${x + 50} 660Z`} fill="url(#co)" /><path d={b ? `M${x - 36} 840C${x - 32} 880 ${x - 30} 900 ${x - 30} 930H${x + 16}C${x + 14} 900 ${x + 20} 870 ${x + 24} 840Z` : `M${x - 32} 850L${x - 28} 930H${x + 20}L${x + 24} 850Z`} fill="#fff4e2" /><path d={`M${x - 34} 926h54l4 30h-62Z`} fill="#3a2520" /></g>)}
        {/* leher + kepala */}
        <g transform={`translate(${suck * 0.8} ${suck * 0.35})`}>
          <path d={sp([[1130, 380], [1230, 400], [1330, 450], [1370, 560], [1310, 690], [1220, 680], [1130, 590], [1080, 500]])} fill="url(#co)" />
          {[0, 1].map((k) => { const p = (t * S + k * 0.5) % 1; return <path key={k} d={`M${1080 + p * 150} ${548 + p * 110}q26 -6 34 -34`} stroke="#f3c794" strokeWidth={13} opacity={Math.sin(p * Math.PI) * 0.6} fill="none" strokeLinecap="round" />; })}
          <g transform={`rotate(${-ear * 0.7} 1130 350)`}><path d="M1120 356C1150 296 1220 270 1290 290C1280 350 1210 396 1140 392Z" fill="#a9683a" /></g>
          <path d={sp([[1150, 330], [1090, 300], [1010, 316], [940, 370], [880, 430], [838, 478], [836, 530], [872, 556], [940, 556], [1010, 556], [1090, 552], [1160, 500], [1184, 410]])} fill="url(#hd)" />
          <path d={sp([[1040, 314], [1000, 330], [940, 384], [884, 442], [900, 462], [960, 420], [1020, 370], [1066, 334]])} fill="#fff4e2" opacity={0.95} />
          <path d={sp([[884, 432], [838, 478], [834, 530], [870, 556], [914, 552], [930, 500], [918, 452]])} fill="#5f4038" /><path d={`M850 494q10 -14 24 -4q-4 14 -16 14Z`} fill="#241412" /><path d={`M838 ${530 + suck * 0.3}Q880 ${546 + suck * 0.4} 930 536`} stroke="#241412" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d={sp([[1080, 296], [1110, 274], [1160, 290], [1176, 330], [1140, 336], [1100, 322]])} fill="#8f5429" />
          <g transform={`rotate(${ear} 1150 370)`}><path d="M1140 344C1200 300 1290 300 1340 344C1310 404 1220 426 1150 400Z" fill="url(#hd)" /><path d="M1170 358C1220 328 1280 330 1312 350C1286 386 1226 400 1176 388Z" fill="#f0bfa6" /></g>
          <g transform={`translate(1022 404)`}><g transform={`scale(1 ${lid})`}><ellipse rx={24} ry={25} fill="#1c100c" /><circle cx={-8} cy={-9} r={8} fill="#fff" /><circle cx={8} cy={8} r={4} fill="#8d6a5a" /></g><path d="M-32 -6C-24 -34 20 -40 32 -8M30 -14l16 -10M34 -4l18 -4" stroke="#6b3c20" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
          <circle cx={1066} cy={476} r={26} fill="#f2a58a" opacity={0.35} />
        </g>
        {/* pagar + pemegang botol */}
        <rect x={596} y={180} width={46} height={800} rx={10} fill="url(#rl)" /><rect x={-20} y={330} width={640} height={34} rx={14} fill="url(#rl)" /><rect x={-20} y={620} width={640} height={34} rx={14} fill="url(#rl)" />{[60, 330].map((x) => <rect key={x} x={x} y={260} width={38} height={720} rx={9} fill="url(#rl)" />)}
        <g transform={`translate(736 330) rotate(${-38 + suck * 0.25})`}>
          <path d="M-90 -120H-140M-90 40H-150" stroke="#7d93a0" strokeWidth={14} strokeLinecap="round" />
          <path d={BTL} fill="#eaf5f8" opacity={0.85} />
          <g clipPath="url(#bt)"><g transform="rotate(38)"><rect x={-300} y={-210 + (1 - lv) * 250 + suck * 0.4} width={600} height={600} fill="url(#mk)" /><ellipse cx={0} cy={-210 + (1 - lv) * 250 + suck * 0.4} rx={300} ry={9} fill="#fff" />
            {Array.from({length: 9}, (_, i) => { const p = (t * 6 + i / 9) % 1, y0 = 130, y1 = -210 + (1 - lv) * 250; return <circle key={i} cx={-40 + ((i * 37) % 90) + wave(t, 6, i * 0.3) * 5} cy={y0 + (y1 - y0) * p} r={(4 + (i % 3) * 3) * Math.sin(p * Math.PI)} fill="#fff" stroke="#d8cfc0" strokeWidth={2.4} />; })}</g></g>
          <path d={BTL} fill="url(#gs)" stroke="#8fb7c6" strokeWidth={5} /><path d="M-44 -236V46" stroke="#fff" strokeWidth={11} opacity={0.85} strokeLinecap="round" />{[-180, -120, -60, 0].map((y) => <path key={y} d={`M34 ${y}H60`} stroke="#6fa0b2" strokeWidth={5} />)}
          <rect x={-46} y={144} width={92} height={36} rx={9} fill="#e25f4d" /><rect x={-46} y={144} width={92} height={12} rx={6} fill="#f58d78" />
          <path d={`M-32 178C-30 206 -18 214 ${-15} ${236}V${262 + suck * 0.5}H15V236C18 214 30 206 32 178Z`} fill="#c98a5a" /><path d="M-22 184C-20 206 -10 216 -8 236V256" stroke="#edb98c" strokeWidth={6} fill="none" />
          <path d="M-70 -120H70M-70 40H70" stroke="#7d93a0" strokeWidth={14} strokeLinecap="round" /><path d="M-70 -124H70M-70 36H70" stroke="#dbe6ea" strokeWidth={4} strokeLinecap="round" />
        </g>
        {/* bibir atas menutup puting */}
        <g transform={`translate(${suck * 0.8} ${suck * 0.35})`}><path d={sp([[884, 446], [840, 480], [834, 528], [862, 550], [900, 540], [922, 500]])} fill="#5f4038" /><path d="M850 494q10 -14 24 -4q-4 14 -16 14Z" fill="#241412" /></g>
        {STR.slice(150).map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y + 30}) rotate(${s.a + wave(t, 2, i * 0.13)})`} d={`M${-s.l} 0Q0 -9 ${s.l} 0`} stroke={s.c} strokeWidth={9} fill="none" strokeLinecap="round" />)}
      </svg>
    </AbsoluteFill>
  );
};
