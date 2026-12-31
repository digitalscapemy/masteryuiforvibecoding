import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Meja pegawai bank kosong gaya mid-century: rantai lampu hijau ditarik, cahaya padam dan menyala, wap kopi. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const ST = many(3, 26, (r, i) => ({x: 90 + i * 74, h: 90 + r() * 260, p: r()}));

export const W214BankersLamp: React.FC = () => {
  const t = useT();
  const on = 1 - (ss(0.36, 0.38, t) - ss(0.8, 0.82, t)) * 1, fl = t > 0.8 && t < 0.86 ? 0.75 + 0.25 * wave(t, 40) : 1, li = on * fl, pull = 44 * (Math.exp(-(((t - 0.35) / 0.028) ** 2)) + Math.exp(-(((t - 0.79) / 0.028) ** 2))), sw = wave(t, 4) * 3 * (Math.exp(-(((t - 0.43) / 0.06) ** 2)) + Math.exp(-(((t - 0.87) / 0.05) ** 2)));
  const bg = mix('#1d3b44', '#e9a93a', li * 0.92), tb = mix('#2a2230', '#8a3f2a', li), tb2 = mix('#1d1824', '#6d2f22', li);
  return (
    <AbsoluteFill style={{background: '#1d3b44'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('gs', 1, '#2fb389', '#0f6b52')}{G('lg', '#fff0b0 0 .85', '#ffe08a .45 .4', '#ffe08a 1 0')}{L('bm', 1, '#fff3c0 0 .65', '#fff3c0 1 .05')}{L('br', 0, '#8a5a1e', '#ffe08a .4', '#a5702a')}
        </defs>
        <rect width={W} height={H} fill={bg} />
        {seq(12).map((i) => <rect key={i} x={i * 160} y={0} width={80} height={800} fill={mix('#23464f', '#f0b84e', li)} opacity={0.55} />)}
        <g transform="translate(1190 96)"><rect x={-14} y={-14} width={588} height={428} rx={10} fill={mix('#142a31', '#7a3a26', li)} /><rect width={560} height={400} fill="#142a40" />
          {ST.slice(0, 8).map((s, i) => <rect key={i} x={6 + i * 70} y={400 - s.h} width={60} height={s.h} fill={i % 2 ? '#25506a' : '#1d3f58'} />)}{ST.slice(0, 8).map((s, i) => [0, 1, 2].map((k) => <rect key={`${i}-${k}`} x={18 + i * 70 + (k % 2) * 22} y={420 - s.h + k * 30} width={12} height={14} fill="#ffd06a" opacity={0.3 + 0.5 * wave(t, 1, s.p + k * 0.3)} />))}
          <circle cx={430} cy={84} r={36} fill="#f3ead0" /><path d="M280 0V400M0 200H560" stroke={mix('#142a31', '#7a3a26', li)} strokeWidth={14} /></g>
        <path d="M0 800H1920V1080H0Z" fill={tb} /><path d="M0 800H1920V822H0Z" fill={mix('#3a3040', '#b05a38', li)} /><path d="M0 1010H1920V1080H0Z" fill={tb2} />{seq(5).map((i) => <path key={i} d={`M${i * 420 - 80} ${850 + (i % 3) * 40}q160 -14 330 0`} stroke={tb2} strokeWidth={5} fill="none" opacity={0.7} />)}
        <ellipse cx={640} cy={870} rx={620} ry={96} fill="url(#lg)" opacity={li} />
        <path d="M366 470L120 868H1160L914 470Z" fill="url(#bm)" opacity={li * 0.6} />
        <g>
          <ellipse cx={640} cy={886} rx={176} ry={22} fill="#1d1018" opacity={0.5} /><path d="M486 880Q490 846 560 840H720Q790 846 794 880Z" fill="url(#br)" /><rect x={624} y={450} width={32} height={396} fill="url(#br)" /><rect x={606} y={792} width={68} height={24} rx={12} fill="#c98a35" /><rect x={606} y={560} width={68} height={16} rx={8} fill="#c98a35" />
          <g transform={`rotate(${sw} 640 450)`}>
            <path d="M356 470Q348 330 470 316H810Q932 330 924 470Z" fill="url(#gs)" /><path d="M390 452Q392 352 480 340H560" stroke="#8ff0cc" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.65} /><rect x={350} y={462} width={580} height={20} rx={10} fill={mix('#0b4a3a', '#fff3c0', li)} /><rect x={600} y={292} width={80} height={28} rx={12} fill="#c98a35" /><circle cx={640} cy={284} r={16} fill="#ffe08a" />
            <path d={`M770 480V${600 + pull}`} stroke="#ffe08a" strokeWidth={6} strokeDasharray="3 9" strokeLinecap="round" /><circle cx={770} cy={612 + pull} r={15} fill="#ffd06a" /><circle cx={766} cy={608 + pull} r={5} fill="#fff" />
          </g>
        </g>
        <g transform="translate(1080 872)"><ellipse cx={0} cy={10} rx={150} ry={16} fill="#1d1018" opacity={0.45} /><path d="M-120 0H120L104 14H-104Z" fill={mix('#6b6a72', '#fff3d8', li)} /><path d="M-70 -110H70V-40Q66 0 20 0H-20Q-66 0 -70 -40Z" fill={mix('#7f9a9a', '#fff3d8', li)} /><path d="M70 -92q52 -4 48 36t-60 32" stroke={mix('#7f9a9a', '#fff3d8', li)} strokeWidth={15} fill="none" /><ellipse cy={-110} rx={70} ry={12} fill="#4a2418" /><path d="M-70 -70H70V-52H-70Z" fill="#d9643a" />
          {[-26, 0, 28].map((x, i) => <path key={x} d={`M${x} -132q${wave(t, 2, i * 0.3) * 18} -34 0 -64t${wave(t, 2, i * 0.3 + 0.3) * 20} -66`} stroke="#fff" strokeWidth={9} fill="none" opacity={0.28} strokeLinecap="round" />)}</g>
        <g transform="translate(1440 872)"><ellipse cx={0} cy={8} rx={220} ry={16} fill="#1d1018" opacity={0.45} />{[['#2f7f86', 0, 380], ['#d9643a', -34, 340], ['#e9d9b0', -66, 360]].map(([c, y, w], i) => <g key={i}><rect x={-(+w) / 2 + i * 8} y={+y - 32} width={+w} height={34} rx={5} fill={mix('#1d2a34', String(c), 0.35 + li * 0.65)} /><rect x={-(+w) / 2 + i * 8 + 18} y={+y - 26} width={+w - 20} height={22} fill={mix('#6b6a72', '#fff6de', li)} /></g>)}<path d="M-90 -112L90 -124" stroke={mix('#4a4a58', '#2a2230', li)} strokeWidth={13} strokeLinecap="round" /><path d="M90 -124l24 -2" stroke="#ffd06a" strokeWidth={8} strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
