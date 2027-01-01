import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, lerp, LG, RG, Svg} from './N0401Kit';

/** Lilin lama pendek condong menyalakan lilin baru tinggi; yang lama padam jadi asap, kemudian bertukar pusingan (crossfade kedudukan). */
const MO = (() => { const r = mulberry32(7); return Array.from({length: 34}, () => [r(), r(), 1 + r() * 3, r()]); })();
export const N0429CandlePassing: React.FC = () => {
  const t = fr(useT() + 0.52), tilt = ez(t, 0.05, 0.2) * (1 - ez(t, 0.32, 0.44)), newOn = ez(t, 0.24, 0.32) * (1 - ez(t, 0.9, 0.985)), oldOn = (1 - ez(t, 0.48, 0.54)) * 1, re = ez(t, 0.84, 0.94), old = t > 0.84 ? re : oldOn;
  const fl = (x: number, y: number, s: number, k: number, lean = 0) => { const a = 7 * wave(t, 7, k) + 4 * wave(t, 13, k * 2) + lean, h = 1 + 0.06 * wave(t, 9, k) + 0.04 * wave(t, 17, k); return s > 0.01 && <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-60} r={430} fill="url(#gl)" opacity={0.75 + 0.06 * wave(t, 11, k)} /><path d={`M0 6C-44 4 -44 -50 ${-14 + a * 0.3} ${-94 * h}Q${a * 0.8} ${-130 * h} ${a} ${-166 * h}Q${a * 0.9 + 8} ${-120 * h} ${20 + a * 0.3} ${-88 * h}C44 -46 42 4 0 6Z`} fill="url(#fo)" /><path d={`M0 0C-24 -4 -24 -40 ${-6 + a * 0.2} ${-66 * h}Q${a * 0.5} ${-96 * h} ${a * 0.6} ${-112 * h}Q${12 + a * 0.3} ${-70 * h} 14 -46C26 -26 20 0 0 0Z`} fill="#fffbe6" /><ellipse cy={-10} rx={13} ry={18} fill="#4a7be0" opacity={0.55} /></g>; };
  const nX = 1230, oX = 1560, ang = -tilt * 62, rad = (ang * Math.PI) / 180, ox = lerp(oX, 1440, tilt), oy = 900 - 300 * tilt, L = 190, tipX = ox + L * Math.sin(rad) * 1.0, tipY = oy - L * Math.cos(rad);
  const br = 0.25 + 0.5 * newOn + 0.35 * old;
  return (
    <Svg bg="#0c0705">
      <defs><RG i="bg" s={['#5a3212', '#2a1508@0.45', '#0a0503']} c={[0.68, 0.45, 0.7]} /><RG i="gl" s={['#ffd58a/0.85', '#ff9a30/0.35@0.25', '#ff7a10/0.1@0.6', '#ff7a10/0']} /><RG i="fo" s={['#fff3c0', '#ffc24a@0.45', '#f2740c@0.85', '#d9480a']} c={[0.5, 0.72, 0.62]} /><LG i="wx" s={['#7a5228', '#e9c78c@0.35', '#fff3d2@0.55', '#8a5f30']} v={[0, 0, 1, 0]} /><LG i="wo" s={['#6b2a18', '#c8643c@0.4', '#e9926a@0.55', '#6b2a18']} v={[0, 0, 1, 0]} /><LG i="tb" s={['#6b3c18', '#2a1508']} /><LG i="br" s={['#5b3a10', '#d9a84c@0.35', '#fff0b8@0.5', '#6b4512']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" opacity={0.45 + 0.6 * br} />
      <rect y={930} width={1920} height={150} fill="url(#tb)" opacity={0.5 + 0.5 * br} /><path d="M0 932H1920" stroke="#e0a860" strokeWidth={3} opacity={0.5 * br} />{[970, 1010, 1050].map((y) => <path key={y} d={`M0 ${y}Q900 ${y - 10} 1920 ${y + 6}`} stroke="#1a0c04" strokeWidth={3} fill="none" opacity={0.6} />)}
      <ellipse cx={nX} cy={960} rx={220} ry={22} fill="#050201" opacity={0.7} />
      {fl(nX, 356, newOn, 0.1)}
      {/* lilin baru */}
      <path d={`M${nX - 60} 400Q${nX - 60} 380 ${nX - 40} 384Q${nX} 398 ${nX + 40} 384Q${nX + 60} 380 ${nX + 60} 400V880H${nX - 60}Z`} fill="url(#wx)" /><ellipse cx={nX} cy={390} rx={56} ry={11} fill="#ffe9b8" opacity={0.5 + 0.5 * newOn} /><path d={`M${nX} 392Q${nX - 4} 372 ${nX + 2} 354`} stroke="#1f120a" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M${nX - 52} 396Q${nX - 56} ${470 + 60 * newOn} ${nX - 44} ${480 + 70 * newOn}Q${nX - 34} ${470 + 60 * newOn} ${nX - 36} 400Z`} fill="#fff3d2" />
      <path d={`M${nX - 170} 900Q${nX - 150} 868 ${nX - 70} 870H${nX + 70}Q${nX + 150} 868 ${nX + 170} 900Q${nX + 120} 940 ${nX} 942T${nX - 170} 900Z`} fill="url(#br)" /><ellipse cx={nX} cy={884} rx={110} ry={13} fill="#3a230a" /><path d={`M${nX + 158} 890q70 -20 66 24q-8 34 -70 12`} stroke="url(#br)" strokeWidth={14} fill="none" />
      {/* lilin lama dipegang apit loyang */}
      {fl(tipX, tipY - 12, old * 0.86, 0.6, tilt * 30)}
      <g transform={`translate(${ox} ${oy}) rotate(${ang})`}><path d={`M-50 ${-L + 20}Q0 ${-L + 44} 50 ${-L + 14}V30H-50Z`} fill="url(#wo)" /><ellipse cy={-L + 22} rx={48} ry={11} fill="#f0a880" opacity={0.4 + 0.6 * old} /><path d={`M0 ${-L + 22}Q5 ${-L} -1 ${-L - 12}`} stroke="#1f120a" strokeWidth={8} fill="none" strokeLinecap="round" /><path d={`M30 ${-L + 18}Q46 ${-L + 80} 38 ${-L + 96}Q24 ${-L + 90} 22 ${-L + 24}Z`} fill="#e9926a" /><path d="M-92 24H92L70 62H-70Z" fill="url(#br)" /><rect x={-62} y={6} width={124} height={26} rx={6} fill="url(#br)" /></g>
      {t > 0.5 && t < 0.86 && [0, 1, 2].map((i) => { const u = (t - 0.5) / 0.36; return <path key={i} d={`M${oX} ${690}C${oX + 40 * Math.sin(u * 9 + i)} ${640 - 90 * u} ${oX - 60 * Math.sin(u * 7 + i * 2)} ${560 - 240 * u} ${oX + (i - 1) * 40 + 40 * Math.sin(u * 8)} ${640 - 420 * u - i * 30}`} stroke="#d9c9b8" strokeWidth={9 + 14 * u} fill="none" opacity={0.26 * Math.sin(Math.PI * u)} strokeLinecap="round" />; })}
      {MO.map(([a, b, s, p], i) => { const u = fr(b + t); return <circle key={i} cx={900 + 900 * a + 40 * Math.sin(TAU * (t + p))} cy={1000 - 900 * u} r={s} fill="#ffc87a" opacity={0.5 * Math.sin(Math.PI * u) * br} />; })}
    </Svg>
  );
};
