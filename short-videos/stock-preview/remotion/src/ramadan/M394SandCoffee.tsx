import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kopi pasir panas: tiga cezve tembaga berpusing dalam dulang pasir, alur mengikut di belakang, buih naik. Pasir dilukis butiran demi butiran. */
const N = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const r = mulberry32(394);
const SAND = N(15000, () => ({x: r() * 1800 + 60, y: 300 + r() * 720, s: 0.8 + r() * 1.9, c: r()}));
const ORB = [{x: 520, y: 640, rx: 190, ry: 92, d: 1, p: 0}, {x: 1010, y: 800, rx: 170, ry: 80, d: -1, p: 0.3}, {x: 1190, y: 480, rx: 116, ry: 44, d: 1, p: 0.62}];
const PQ = [[70, 300], [1850, 300], [1910, 1040], [10, 1040]];
export const M394SandCoffee: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  const pos = ORB.map((o) => { const a = TAU * (o.d * t + o.p); return {x: o.x + Math.cos(a) * o.rx, y: o.y + Math.sin(a) * o.ry, a}; });
  useLayoutEffect(() => {
    const g = ref.current!.getContext('2d')!; g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H);
    g.save(); g.beginPath(); PQ.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.clip();
    const bg = g.createLinearGradient(0, 300, 0, 1040); bg.addColorStop(0, '#c98f4e'); bg.addColorStop(1, '#e0ab64'); g.fillStyle = bg; g.fillRect(0, 280, W, 800);
    // alur licin di belakang setiap cezve, pudar ikut masa
    ORB.forEach((o, i) => { for (let k = 0; k < 90; k++) { const lag = (k + 1) / 92, a0 = pos[i].a - o.d * lag * TAU, a1 = a0 - o.d * (TAU / 88), f = (1 - lag) ** 0.8, z = 0.72 + (o.y - 420) / 900; for (const [q, w, c] of [[0, 62, '120,66,24'], [-0.11, 20, '84,42,14'], [0.13, 16, '255,220,158'], [0.27, 13, '176,112,52'], [-0.27, 13, '255,224,166']] as const) { g.strokeStyle = `rgba(${c},${(q === 0 ? 0.42 : 0.6) * f})`; g.lineWidth = w * z; g.beginPath(); g.moveTo(o.x + Math.cos(a0) * o.rx * (1 + q), o.y + Math.sin(a0) * o.ry * (1 + q * 1.5)); g.lineTo(o.x + Math.cos(a1) * o.rx * (1 + q), o.y + Math.sin(a1) * o.ry * (1 + q * 1.5)); g.stroke(); } } });
    // alur: ketinggian daripada jarak ke orbit + lekuk kapal; cahaya kiri atas
    const hgt = (x: number, y: number) => { let h = Math.sin(x / 58 + Math.sin(y / 70) * 1.5) * 1.6 + Math.sin(y / 30 + x / 200) * 1.1; ORB.forEach((o, i) => { const dx = (x - o.x) / o.rx, dy = (y - o.y) / o.ry, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), lag = (((o.d * (pos[i].a - a)) / TAU) % 1 + 1) % 1, dep = Math.max(0.12, 1 - lag * 1.05) * Math.min(1, lag * 18 + 0.35), q = (d - 1) * (o.ry * 0.5 + o.rx * 0.5); h -= Math.exp(-((q / 34) ** 2)) * 26 * dep; h += Math.exp(-(((q - 54) / 19) ** 2)) * 13 * dep + Math.exp(-(((q + 54) / 19) ** 2)) * 13 * dep; for (const m of [0.52]) { const w = (d - m) * (o.ry + o.rx) * 0.5; h -= Math.exp(-((w / 9) ** 2)) * 5; } }); return h; };
    for (const s of SAND) { const k = 0.7 + (s.y - 300) / 1150, l = hgt(s.x - 7, s.y - 5) - hgt(s.x + 7, s.y + 5), v = Math.max(-1, Math.min(1, -l / 13)); const b = 0.86 + s.c * 0.26 + v * 0.42; g.fillStyle = `rgb(${Math.min(255, 224 * b) | 0},${Math.min(255, 170 * b) | 0},${Math.min(255, 100 * b) | 0})`; const z = s.s * k * 1.7; g.fillRect(s.x, s.y, z * 1.5, z); }
    // haba: garis cahaya
    for (let i = 0; i < 5; i++) { const y = 340 + i * 150 + wave(t, 1, i * 0.2) * 8; g.fillStyle = `rgba(255,226,160,${0.05 + 0.02 * wave(t, 2, i * 0.3)})`; g.fillRect(0, y, W, 46); }
    g.restore();
  }, [t]);
  const Cez: React.FC<{i: number}> = ({i}) => {
    const p = pos[i], s = 0.72 + (p.y - 420) / 900, f = wave(t, 2, ORB[i].p), rise = 0.5 + 0.5 * f, ang = [18, 154, 24][i] + wave(t, 1, ORB[i].p) * 7;
    return (
      <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
        <ellipse cx={30} cy={16} rx={132} ry={50} fill="#5a3010" opacity={0.42} /><ellipse cy={6} rx={106} ry={38} fill="#8a5526" /><path d="M-106 6A106 38 0 0 0 106 6A106 30 0 0 1 -106 6Z" fill="#f0c98a" opacity={0.75} />
        {/* pemegang kayu */}
        <g transform={`translate(0 -132) rotate(${-ang * 0.35 + (i === 1 ? 0 : 0)}) scale(${i === 1 ? -1 : 1} 1)`}><path d="M66 -14L126 -40L132 -22L72 8Z" fill="#9c5526" stroke="#4a230c" strokeWidth={3} /><path d="M122 -46L330 -128C348 -134 356 -112 340 -104L134 -16Z" fill="url(#wd)" stroke="#4a230c" strokeWidth={4} /><path d="M136 -42L326 -116" stroke="#d99a62" strokeWidth={6} strokeLinecap="round" opacity={0.7} /></g>
        <path d="M-62 -128C-66 -96 -98 -62 -100 -14C-98 24 98 24 100 -14C98 -62 66 -96 62 -128Z" fill="url(#cu)" stroke="#5a2a0f" strokeWidth={4} /><path d="M-98 -4A104 34 0 0 0 98 -4C96 24 -96 24 -98 -4Z" fill="#5a2a0f" opacity={0.42} />{N(9, (k) => { const a = (k - 4) * 0.36, x = Math.sin(a) * 86, y = -36 + Math.cos(a) * 18; return <path key={k} transform={`translate(${x} ${y}) scale(${Math.cos(a)} 1)`} d="M0 -16L12 0L0 16L-12 0Z" fill="none" stroke="#ffd9a0" strokeWidth={3.4} opacity={0.7} />; })}<path d="M-46 -112C-54 -84 -76 -56 -78 -20" stroke="#ffe6bc" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.75} />
        <ellipse cy={-128} rx={66} ry={21} fill="#7a3c16" stroke="#ffcf94" strokeWidth={5} /><path d="M-62 -134L-84 -142L-58 -120Z" fill="#c97a3c" />
        {/* buih kopi naik */}
        <g transform={`translate(0 ${-124 - rise * 10})`}><ellipse rx={58} ry={17} fill="#3a1a0a" /><path d={`M-58 0C-56 ${-12 - rise * 24} -26 ${-18 - rise * 30} 0 ${-18 - rise * 30}C26 ${-18 - rise * 30} 56 ${-12 - rise * 24} 58 0C40 18 -40 18 -58 0Z`} fill="#b87a44" /><path d={`M-44 -4C-40 ${-14 - rise * 20} -14 ${-18 - rise * 24} 6 ${-16 - rise * 24}`} stroke="#e8bf8a" strokeWidth={7} strokeLinecap="round" fill="none" />{N(13, (k) => { const u = (t * 3 + k / 13) % 1, a = k * 2.4, d = 14 + (k % 4) * 12; return <circle key={k} cx={Math.cos(a) * d} cy={Math.sin(a) * d * 0.28 - 8 - rise * 17} r={(3 + (k % 3) * 2.4) * Math.sin(u * Math.PI)} fill="#d9a468" stroke="#8a5526" strokeWidth={1.6} />; })}</g>
        {N(4, (k) => { const u = (t * 2 + k / 4 + i * 0.2) % 1; return <path key={k} d={`M${-26 + k * 18 + Math.sin(u * 6 + k) * 14} ${-168 - u * 130}q-20 -20 0 -42t0 -42`} stroke="#fff3dc" strokeWidth={15 + u * 9} strokeLinecap="round" fill="none" opacity={0.3 * Math.sin(u * Math.PI)} />; })}
      </g>
    );
  };
  const order = [0, 1, 2].sort((a, b) => pos[a].y - pos[b].y);
  return (
    <AbsoluteFill style={{background: '#2a1409'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f1710" /><stop offset="1" stopColor="#6d3a1c" /></linearGradient><radialGradient id="lg"><stop offset="0" stopColor="#ffdb94" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb85c" stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={300} fill="url(#bk)" />{N(16, (i) => <g key={i} transform={`translate(${60 + i * 122} 120)`}><path d="M0 -46L46 0L0 46L-46 0Z" fill={i % 2 ? '#1f5f63' : '#8a3a24'} stroke="#c98a4a" strokeWidth={4} /><path d="M0 -22L22 0L0 22L-22 0Z" fill="#e0b46a" opacity={0.8} /></g>)}<rect y={196} width={W} height={12} fill="#c98a4a" />{[420, 960, 1500].map((x, i) => <circle key={x} cx={x} cy={40} r={330} fill="url(#lg)" opacity={0.42 + 0.06 * wave(t, 2, i * 0.3)} />)}
      </svg>
      <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><linearGradient id="cu" x1="0" x2="1"><stop offset="0" stopColor="#a85a26" /><stop offset="0.26" stopColor="#f3b06a" /><stop offset="0.55" stopColor="#c46f30" /><stop offset="1" stopColor="#6d3314" /></linearGradient><linearGradient id="wd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8683a" /><stop offset="1" stopColor="#5a2f14" /></linearGradient><linearGradient id="rm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffce8a" /><stop offset="0.5" stopColor="#b86a30" /><stop offset="1" stopColor="#6d3314" /></linearGradient></defs>
        {/* bibir dulang tembaga */}
        <path fillRule="evenodd" d="M40 262H1880L1960 1120H-40ZM84 306L22 1040H1898L1836 306Z" fill="url(#rm)" /><path d="M84 306H1836L1840 340H81Z" fill="#5a2a0f" opacity={0.5} /><path d="M46 268H1874" stroke="#fff0cf" strokeWidth={6} opacity={0.75} />{N(27, (i) => <circle key={i} cx={74 + i * 68} cy={285} r={8.4} fill="#ffe0a8" stroke="#7a3c16" strokeWidth={3} />)}
        {order.map((i) => <Cez key={i} i={i} />)}
        {/* bulan sabit dilukis dalam pasir kanan, cawan */}
        <g transform="translate(1560 560) scale(1.2 0.62) rotate(-20)"><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#8a5526" opacity={0.55} transform="translate(-5 -7)" /><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#f7d79c" opacity={0.7} transform="translate(5 7)" /><path d="M68.9 -72.5A100 100 0 1 0 68.9 72.5A80 80 0 1 1 68.9 -72.5Z" fill="#c98f4e" /></g>
        {[[1530, 900], [1716, 850]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse cx={12} cy={12} rx={92} ry={28} fill="#5a3010" opacity={0.42} /><ellipse rx={84} ry={25} fill="#fff6e4" /><ellipse cy={-3} rx={62} ry={16} fill="#e0ccaa" /><path d="M-46 -68H46C46 -30 32 -6 0 -6C-32 -6 -46 -30 -46 -68Z" fill="#fff6e4" /><path d="M10 -68H46C46 -30 32 -6 10 -6Z" fill="#d9c29c" /><path d="M44 -56C72 -62 72 -24 34 -22" stroke="#fff6e4" strokeWidth={10} fill="none" /><ellipse cy={-68} rx={46} ry={13} fill="#c9a87c" /><ellipse cy={-67} rx={40} ry={10} fill="#4a210c" /><ellipse cx={-8} cy={-68} rx={20} ry={4} fill="#9c6232" />{N(5, (k) => <path key={k} d={`M${-34 + k * 15} -40l7 -9l7 9l-7 9z`} fill={i ? '#1f7a7e' : '#c4452c'} />)}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
