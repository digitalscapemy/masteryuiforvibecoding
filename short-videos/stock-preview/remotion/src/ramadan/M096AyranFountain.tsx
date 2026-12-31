import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster gaya 70an: pancutan ayran berbuih dari kendi tembaga, jalur lengkung bergerak. */
const CX = 640, TY = 330, INK = '#17324d';
const BND = ['#f28c38', '#f7c65a', '#e2543a', '#fbeccb', '#2f8fa3', '#17324d'];
const FOAM = (() => { const r = mulberry32(7); return Array.from({length: 64}, () => { const x = (r() - 0.5) * 2; return {x, y: r(), s: 15 + r() * 27, ph: r(), k: 1 + Math.floor(r() * 3)}; }).sort((a, b) => a.y - b.y); })();
const GR = (() => { const r = mulberry32(17); return Array.from({length: 300}, () => ({x: r() * W, y: r() * H, r: 0.8 + r() * 2, k: r() > 0.5})); })();
const GRS = GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r} fill={g.k ? '#fff' : INK} opacity={0.13} />);

export const M096AyranFountain: React.FC = () => {
  const t = useT(), P = BND.length * 74;
  const arc = (s: number, w: number, h: number) => `M${CX + s * 8} ${TY}C${CX + s * w * 0.25} ${TY - h} ${CX + s * w * 0.8} ${TY - h * 0.7} ${CX + s * w} ${TY + 330}`;
  return (
    <AbsoluteFill style={{background: '#fbeccb'}}>
      <svg viewBox={`0 0 ${W} ${H}`}>
        <defs><clipPath id="tr"><path d={`M${CX - 330} 590H${CX + 330}V760H${CX - 330}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill="#fbeccb" />
        {/* jalur lengkung mengembang: satu tempoh = 6 warna */}
        {Array.from({length: 22}, (_, i) => 21 - i).map((i) => { const r = (i + 1) * 74 + ((P * t) % P) - P; if (r <= 0) return null; const c = BND[((i % 6) + 6) % 6]; return r > 0 && r < 1700 ? <circle key={i} cx={1920} cy={1080} r={Math.min(r, 900)} fill={c} opacity={r > 900 ? 0 : 1} /> : null; })}
        <circle cx={1920} cy={1080} r={900} fill="none" stroke={INK} strokeWidth={14} />
        {/* cakera matahari retro */}
        <circle cx={CX} cy={470} r={400} fill="#f28c38" /><circle cx={CX} cy={470} r={330} fill="#f7a84e" /><circle cx={CX} cy={470} r={258} fill="#f7c65a" />
        {/* meja */}
        <rect y={930} width={W} height={150} fill={INK} /><rect y={930} width={W} height={16} fill="#2f8fa3" />{Array.from({length: 28}, (_, i) => <path key={i} transform={`translate(${i * 72 + 20} 1008)`} d="M0 -30L22 0L0 30L-22 0Z" fill={i % 2 ? '#f7c65a' : '#e2543a'} />)}
        <ellipse cx={CX} cy={934} rx={330} ry={20} fill="#0c1f33" />
        {/* badan kendi */}
        <path d={`M${CX - 150} 932L${CX - 110} 880H${CX + 110}L${CX + 150} 932Z`} fill="#b9562a" /><path d={`M${CX - 350} 640C${CX - 340} 800 ${CX - 200} 890 ${CX} 890C${CX + 200} 890 ${CX + 340} 800 ${CX + 350} 640Z`} fill="#d9743a" /><path d={`M${CX + 350} 640C${CX + 340} 800 ${CX + 200} 890 ${CX} 890C${CX + 120} 860 ${CX + 220} 780 ${CX + 226} 640Z`} fill="#a8481f" /><path d={`M${CX - 306} 680C${CX - 290} 760 ${CX - 230} 820 ${CX - 160} 846`} stroke="#ffc08a" strokeWidth={20} fill="none" strokeLinecap="round" />
        {Array.from({length: 11}, (_, i) => { const f = (i - 5) / 5.4; return <g key={i} transform={`translate(${CX + f * 300} ${752 - f * f * 60 + 20}) scale(${1 - Math.abs(f) * 0.4} 1)`}><circle r={24} fill="#8a3818" /><circle r={13} fill="#f7c65a" /></g>; })}
        {/* rim belakang + ayran */}
        <ellipse cx={CX} cy={640} rx={350} ry={66} fill="#8a3818" /><ellipse cx={CX} cy={648} rx={326} ry={54} fill="#fffaf0" />
        {FOAM.filter((f) => f.y < 0.5).map((f, i) => <circle key={i} cx={CX + f.x * 296 * Math.sqrt(1 - (f.y - 0.5) ** 2 * 2)} cy={612 + f.y * 60} r={f.s * (0.82 + 0.18 * wave(t, f.k, f.ph))} fill="#fff" stroke="#d6e3e6" strokeWidth={4} />)}
        {/* paip tengah */}
        <path d={`M${CX - 24} 650L${CX - 15} ${TY}H${CX + 15}L${CX + 24} 650Z`} fill="#d9743a" /><path d={`M${CX + 4} 650V${TY}H${CX + 15}L${CX + 24} 650Z`} fill="#a8481f" />{[400, 480, 560].map((y, i) => <rect key={y} x={CX - 28 - i * 4} y={y} width={56 + i * 8} height={18} rx={9} fill="#f7c65a" />)}
        {/* pancutan */}
        {[[1, 268, 250], [-1, 268, 250], [1, 160, 330], [-1, 160, 330]].map(([s, w, h], i) => { const d = arc(s, w + wave(t, 2, i * 0.25) * 6, h + wave(t, 3, i * 0.2) * 9); return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke="#b9d3d8" strokeWidth={39} /><path d={d} stroke="#fff" strokeWidth={31} /><path d={d} stroke="#a9ccd4" strokeWidth={8} pathLength={100} strokeDasharray="9 7 4 5" strokeDashoffset={-25 * 8 * t} /></g>; })}
        <path d={`M${CX - 34} ${TY + 4}C${CX - 50} ${TY - 60 - wave(t, 4) * 8} ${CX - 20} ${TY - 128 - wave(t, 3) * 12} ${CX} ${TY - 150 - wave(t, 4, 0.2) * 14}C${CX + 20} ${TY - 128 - wave(t, 3) * 12} ${CX + 50} ${TY - 60 - wave(t, 4) * 8} ${CX + 34} ${TY + 4}Z`} fill="#fff" stroke="#b9d3d8" strokeWidth={5} />
        {Array.from({length: 18}, (_, i) => { const p = (3 * t + i / 18) % 1, a = -Math.PI / 2 + ((i * 7) % 18 - 8.5) * 0.12, v = 330 + (i % 4) * 60; return <circle key={i} cx={CX + Math.cos(a) * v * p * 1.2} cy={TY - 120 + Math.sin(a) * v * p + 560 * p * p} r={(7 + (i % 3) * 4) * Math.min(1, p * 8) * Math.min(1, (1 - p) * 5)} fill="#fff" stroke="#b9d3d8" strokeWidth={3} />; })}
        {/* buih depan */}
        {[[-268, 0], [268, 0], [-160, 14], [160, 14]].map((q, k) => [0, 1, 2].map((i) => { const p = (3 * t + i / 3 + k * 0.2) % 1; return <ellipse key={`${k}${i}`} cx={CX + q[0] * 0.98} cy={664 + q[1]} rx={18 + p * 62} ry={(18 + p * 62) * 0.3} fill="none" stroke="#a9ccd4" strokeWidth={6} opacity={1 - p} />; }))}
        {FOAM.filter((f) => f.y >= 0.5).map((f, i) => <circle key={i} cx={CX + f.x * 300 * Math.sqrt(1 - (f.y - 0.5) ** 2 * 2.6)} cy={640 + f.y * 48 - Math.abs(f.x) * 22} r={f.s * (0.82 + 0.18 * wave(t, f.k, f.ph))} fill="#fff" stroke="#d6e3e6" strokeWidth={4} />)}
        <path d={`M${CX - 350} 640A350 66 0 0 0 ${CX + 350} 640V666A350 66 0 0 1 ${CX - 350} 666Z`} fill="#f2a05a" /><path d={`M${CX - 346} 652A350 66 0 0 0 ${CX - 60} 706`} stroke="#ffe0bc" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* limpahan */}
        {[-190, 70, 214].map((x, i) => { const l = 44 + wave(t, 1, i * 0.33) * 18, y = 700 - (x / 350) ** 2 * 30; return <path key={i} d={`M${CX + x - 36} ${y - 26}C${CX + x - 30} ${y} ${CX + x - 24} ${y + l * 0.5} ${CX + x - 21} ${y + l}A21 21 0 0 0 ${CX + x + 21} ${y + l}C${CX + x + 24} ${y + l * 0.5} ${CX + x + 30} ${y} ${CX + x + 36} ${y - 26}Z`} fill="#fff" stroke="#d6e3e6" strokeWidth={4} />; })}
        {/* cawan tembaga */}
        {[[1080, 1], [1216, 0.86]].map(([x, s], i) => <g key={i} transform={`translate(${x} 934) scale(${s})`}><ellipse cy={2} rx={76} ry={11} fill="#0c1f33" /><path d="M-62 -128C-70 -40 -48 0 0 0C48 0 70 -40 62 -128Z" fill="#d9743a" /><path d="M62 -128C70 -40 48 0 0 0C30 -14 40 -60 36 -128Z" fill="#a8481f" /><path d="M-66 -128C-60 -168 -30 -160 -22 -170C-6 -192 26 -184 30 -166C56 -170 70 -150 66 -128Z" fill="#fff" stroke="#d6e3e6" strokeWidth={4} /><path d="M-54 -96H52" stroke="#f7c65a" strokeWidth={9} /><path d="M-46 -76Q-46 -36 -26 -18" stroke="#ffc08a" strokeWidth={9} fill="none" strokeLinecap="round" /></g>)}
        {GRS}<circle r={TAU * 0} />
      </svg>
    </AbsoluteFill>
  );
};
