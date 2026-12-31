import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster rata: payung kuning berputar perlahan (8 panel), hujan virus melantun, lopak memantul. */
const r = mulberry32(333), CX = 1230, CY = 520, R = 390;
const V = Array.from({length: 34}, (_, i) => ({x: 60 + (i / 34) * 1900 + r() * 40, p: r(), s: 15 + r() * 15, k: 2 + Math.floor(r() * 2), c: i % 3}));
const RN = Array.from({length: 60}, () => ({x: r() * 2100, p: r(), k: 3 + Math.floor(r() * 3), l: 40 + r() * 60}));
const VC = ['#e4572e', '#c93a5b', '#7a4fb0'];
const top = (x: number) => { const u = (x - CX) / R; return Math.abs(u) < 1 ? CY - R * 0.86 * Math.sqrt(1 - u * u) : 1e4; };
const Germ: React.FC<{s: number; c: string}> = ({s, c}) => <g>{Array.from({length: 7}, (_, i) => <path key={i} d={`M0 0V${-s * 1.45}M${-s * 0.24} ${-s * 1.45}h${s * 0.48}`} transform={`rotate(${i * 51.43})`} stroke={c} strokeWidth={s * 0.24} strokeLinecap="round" />)}<circle r={s} fill={c} /><circle cx={-s * 0.3} cy={-s * 0.2} r={s * 0.22} fill="#fff" opacity={0.6} /><circle cx={s * 0.3} cy={s * 0.3} r={s * 0.16} fill="#fff" opacity={0.4} /></g>;

export const D333UmbrellaRain: React.FC = () => {
  const t = useT(), GY = 940;
  // panel payung: garis longitud pada kubah berputar 1/8 pusingan × 2
  const lon = Array.from({length: 17}, (_, i) => (i - 8 + ((t * 2) % 1) * 2) * (TAU / 16)), edge = (a: number) => [Math.sin(a) * R, 26 * Math.cos(a)];
  const pan: {a: number; b: number; c: number}[] = []; for (let i = 0; i < 16; i++) { const a = lon[i], b = lon[i + 1]; if (Math.min(a, b) < TAU / 4 && Math.max(a, b) > -TAU / 4) pan.push({a: Math.max(-TAU / 4, a), b: Math.min(TAU / 4, b), c: i % 2}); }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f7f9e" /><stop offset="1" stopColor="#a9c3d1" /></linearGradient><clipPath id="g"><rect y={GY} width={W} height={H - GY} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#a)" />
      {[[0, 640, 220], [190, 560, 170], [350, 690, 200], [560, 610, 150], [1560, 580, 180], [1740, 660, 220]].map(([x, y, w], i) => <g key={i}><rect x={x} y={y} width={w} height={GY - y} fill={i % 2 ? '#4f6f8f' : '#587a9a'} />{Array.from({length: 12}, (_, k) => { const X = x + 24 + (k % 3) * ((w - 40) / 3), Y = y + 30 + Math.floor(k / 3) * 58; return Y < GY - 40 ? <rect key={k} x={X} y={Y} width={26} height={32} fill={wave(t, 1, k * 0.37 + i * 0.2) > 0.25 ? '#ffd872' : '#3d5b7a'} /> : null; })}</g>)}
      {[[300, 130, 1], [900, 80, 0.8], [1640, 140, 1.15]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`} fill="#3f5a78"><ellipse rx={190} ry={54} /><circle cx={-70} cy={-34} r={62} /><circle cx={40} cy={-52} r={82} /></g>)}
      <rect y={GY} width={W} height={H - GY} fill="#35506c" />
      {RN.map((d, i) => { const q = (t * d.k + d.p) % 1, x = d.x - q * 90, y = -100 + q * (GY + 80), y2 = Math.min(y + d.l, GY); return x > CX - R + 10 && x < CX + R - 10 && y2 > top(x) ? null : <path key={i} d={`M${x} ${y}L${x - 8} ${y2}`} stroke="#dbeaf2" strokeWidth={5} strokeLinecap="round" opacity={0.6} />; })}
      {/* objek dilindungi: bunga dalam pasu berbentuk hati hijau */}
      <g transform={`translate(${CX - 130} ${GY})`}><ellipse cy={6} rx={104} ry={14} fill="#1f364e" opacity={0.6} /><path d="M-58 -112H58L42 0H-42Z" fill="#fff" /><path d="M10 -112H58L42 0H4Z" fill="#d7e4ea" /><path d="M-66 -126H66V-98H-66Z" fill="#fff" /><path d={`M0 -126C-6 -190 8 -210 ${6 * wave(t, 1)} -270`} stroke="#2f8f63" strokeWidth={11} fill="none" /><path d="M0 -170C-60 -180 -70 -220 -72 -232C-30 -236 0 -210 0 -170ZM2 -190C50 -200 62 -236 64 -248C24 -248 2 -224 2 -190Z" fill="#46b57e" /><g transform={`translate(${6 * wave(t, 1)} -290) scale(${1 + 0.05 * wave(t, 4)})`}><path d="M0 48C-84 -10 -54 -76 0 -36C54 -76 84 -10 0 48Z" fill="#ff7a6b" /><path d="M-34 -28Q-30 -46 -14 -44" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g></g>
      {/* payung */}
      <path d={`M${CX} ${CY - R * 0.86 - 46}V${GY - 60}q0 52 46 52t46 -46`} stroke="#23384e" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M${CX - R} ${CY}A${R} ${R * 0.86} 0 0 1 ${CX + R} ${CY}Q${CX} ${CY + 70} ${CX - R} ${CY}Z`} fill="#b5791a" />
      {pan.map((p, i) => { const [x1, y1] = edge(p.a), [x2, y2] = edge(p.b), k = R * 0.86; const m = (p.a + p.b) / 2; return <path key={i} d={`M0 ${-k}C${x1 * 0.6} ${-k} ${x1} ${-k * 0.5} ${x1} ${y1}Q${Math.sin(m) * R} ${y1 / 2 + y2 / 2 - 34} ${x2} ${y2}C${x2} ${-k * 0.5} ${x2 * 0.6} ${-k} 0 ${-k}Z`} transform={`translate(${CX} ${CY})`} fill={p.c ? '#ffc93c' : '#fff3cf'} stroke="#d99a1e" strokeWidth={4} strokeLinejoin="round" />; })}
      <path d={`M${CX - R} ${CY}A${R} ${R * 0.86} 0 0 1 ${CX} ${CY - R * 0.86}`} stroke="#fff" strokeWidth={12} fill="none" opacity={0.45} strokeDasharray="190 900" strokeDashoffset={-120} strokeLinecap="round" />
      {/* virus */}
      {V.map((v, i) => {
        const q = (t * v.k + v.p) % 1, hy = Math.min(top(v.x) - v.s, GY - v.s), h = 0.55, side = v.x < CX ? -1 : 1, on = hy < GY - v.s - 1; let x = v.x, y;
        if (q < h) y = -60 + (hy + 60) * (q / h) ** 1.4; else { const u = (q - h) / (1 - h); x = v.x + side * u * (on ? 330 : 90); y = hy - Math.sin(u * Math.PI) * (on ? 120 : 70) + (on ? u * u * 330 : 0); if (y > GY - v.s) y = GY - v.s; }
        const im = (q - h) / 0.18; return <g key={i}>{im > 0 && im < 1 && <g transform={`translate(${v.x} ${hy + v.s})`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={1 - im}>{[-50, 0, 50].map((a) => <path key={a} d={`M0 ${-14 - 30 * im}v-14`} transform={`rotate(${a})`} />)}</g>}<g transform={`translate(${x} ${y}) rotate(${q * 260 * side})`} opacity={Math.min(1, (1 - q) * 7)}><Germ s={v.s} c={VC[v.c]} /></g></g>;
      })}
      <g clipPath="url(#g)"><ellipse cx={CX} cy={1030} rx={430} ry={34} fill="#6f93b0" /><path d={`M${CX - 290} 1030a290 22 0 0 1 580 0Z`} transform={`scale(1 -1) translate(0 -2056)`} fill="#ffc93c" opacity={0.5} />{[0, 1, 2, 3, 4].map((k) => { const q = (t * 3 + k / 5) % 1, x = [380, 780, 1100, 1420, 1720][k]; return <ellipse key={k} cx={x} cy={1010 + (k % 2) * 26} rx={90 * q} ry={13 * q} fill="none" stroke="#dbeaf2" strokeWidth={5 * (1 - q)} />; })}</g>
    </svg>
  );
};
