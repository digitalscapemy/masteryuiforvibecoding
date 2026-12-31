import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Blueprint loji susu: tangki, penukar haba, pemisah dan paip dengan aliran bergerak. Tiada huruf atau nombor. */
const L = '#e8f4ff', M = '#8fc4f2';
const Flow: React.FC<{d: string; t: number; k?: number; w?: number}> = ({d, t, k = 12, w = 14}) => (
  <g fill="none" strokeLinejoin="round"><path d={d} stroke={L} strokeWidth={w + 6} /><path d={d} stroke="#0f4487" strokeWidth={w} /><path d={d} stroke="#bfe3ff" strokeWidth={w - 8} strokeDasharray="22 18" strokeDashoffset={-t * 40 * k} strokeLinecap="round" /></g>
);
const Tank: React.FC<{x: number; y: number; w: number; h: number; t: number; ph: number; lv: number; id: string}> = ({x, y, w, h, t, ph, lv, id}) => {
  const top = y + h * (1 - lv - 0.16 * wave(t, 1, ph)), amp = 6;
  const s = `M${x} ${y + 40}Q${x} ${y} ${x + w / 2} ${y}T${x + w} ${y + 40}V${y + h - 50}L${x + w / 2 + 16} ${y + h}H${x + w / 2 - 16}L${x} ${y + h - 50}Z`;
  const srf = Array.from({length: 25}, (_, i) => `${x + (w * i) / 24} ${top + amp * wave(t, 3, i / 12 + ph)}`).join('L');
  return (
    <g>
      <clipPath id={id}><path d={s} /></clipPath>
      <path d={s} fill="#0f4487" />
      <g clipPath={`url(#${id})`}><path d={`M${srf}L${x + w} ${y + h}L${x} ${y + h}Z`} fill="url(#hat)" /><path d={`M${srf}`} stroke="#fff" strokeWidth={4} fill="none" />
        {Array.from({length: 7}, (_, i) => { const p = (i / 7 + t * (1 + (i % 2))) % 1, yy = y + h - 20 - p * (y + h - top - 30); return <circle key={i} cx={x + w * (0.2 + ((i * 37) % 60) / 100)} cy={yy} r={4 + (i % 3) * 2} fill="none" stroke="#d8efff" strokeWidth={2} opacity={Math.sin(Math.PI * p)} />; })}</g>
      <path d={s} fill="none" stroke={L} strokeWidth={5} />
      <path d={`M${x} ${y + 40}H${x + w}M${x} ${y + h - 50}H${x + w}`} stroke={L} strokeWidth={2} />
      <path d={`M${x + 14} ${y + h - 40}V${y + h + 50}M${x + w - 14} ${y + h - 40}V${y + h + 50}M${x + 2} ${y + h + 50}h24M${x + w - 26} ${y + h + 50}h24`} stroke={L} strokeWidth={5} />
      {/* pengacau */}
      <path d={`M${x + w / 2} ${y - 34}V${y + h * 0.66}`} stroke={L} strokeWidth={4} /><rect x={x + w / 2 - 20} y={y - 62} width={40} height={32} fill="#0f4487" stroke={L} strokeWidth={4} />
      {[0.44, 0.66].map((q, i) => { const c = Math.cos(Math.PI * 2 * (t * 4 + i * 0.25 + ph)); return <path key={i} d={`M${x + w / 2 - 46 * c} ${y + h * q - 9}h${46 * c}l${46 * c} -0l0 18h${-92 * c}Z`} fill="#2f74c0" stroke={L} strokeWidth={3} strokeLinejoin="round" />; })}
      {/* garis ukuran */}
      <path d={`M${x - 34} ${y}V${y + h}M${x - 44} ${y}h20M${x - 44} ${y + h}h20`} stroke={M} strokeWidth={1.8} />
      {Array.from({length: 11}, (_, i) => <path key={i} d={`M${x - 34} ${y + (h * i) / 10}h${i % 5 ? -6 : -12}`} stroke={M} strokeWidth={1.8} />)}
    </g>
  );
};
const Gauge: React.FC<{x: number; y: number; r: number; a: number}> = ({x, y, r, a}) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#0f4487" stroke={L} strokeWidth={4} />
    {Array.from({length: 11}, (_, i) => <path key={i} d={`M0 ${-r + 6}V${-r + (i % 5 ? 12 : 17)}`} stroke={L} strokeWidth={2.4} transform={`rotate(${-130 + i * 26})`} />)}
    <path d={`M-4 8L0 ${-r + 16}L4 8Z`} fill="#ffd27a" transform={`rotate(${a})`} /><circle r={5} fill={L} /></g>
);
const Valve: React.FC<{x: number; y: number; a: number; v?: boolean}> = ({x, y, a, v}) => (
  <g transform={`translate(${x} ${y}) rotate(${v ? 90 : 0})`}><path d="M-26 -18L26 18V-18L-26 18Z" fill="#0f4487" stroke={L} strokeWidth={4} strokeLinejoin="round" /><path d="M0 0V-34" stroke={L} strokeWidth={4} /><g transform="translate(0 -40)"><ellipse rx={24} ry={7} fill="#0f4487" stroke={L} strokeWidth={4} /><path d={`M${-24 * Math.cos(a)} 0H${24 * Math.cos(a)}`} stroke={L} strokeWidth={3} /></g></g>
);

export const F453ProcessBlueprint: React.FC = () => {
  const t = useT(), rot = t * 360;
  return (
    <AbsoluteFill style={{background: '#0e4286'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.4" cy="0.35" r="0.9"><stop offset="0" stopColor="#1a5cab" /><stop offset="1" stopColor="#082d63" /></radialGradient>
          <pattern id="g1" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" stroke="#9fd0ff" strokeWidth="1" fill="none" opacity="0.16" /></pattern>
          <pattern id="g2" width="120" height="120" patternUnits="userSpaceOnUse"><path d="M120 0H0V120" stroke="#9fd0ff" strokeWidth="2" fill="none" opacity="0.26" /></pattern>
          <pattern id="hat" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="#2a6fbd" /><path d="M0 0V12" stroke="#8cc6fa" strokeWidth="4" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g1)" /><rect width={W} height={H} fill="url(#g2)" />
        <rect x={36} y={36} width={W - 72} height={H - 72} fill="none" stroke={L} strokeWidth={3} opacity={0.7} /><rect x={48} y={48} width={W - 96} height={H - 96} fill="none" stroke={L} strokeWidth={1.4} opacity={0.6} />
        {/* paip */}
        <Flow d="M0 150H240V232" t={t} /><Flow d="M240 664V790H420V170H610V262" t={t} /><Flow d="M610 684V800H820V600" t={t} />
        <Flow d="M820 330V150H1090V230" t={t} /><Flow d="M1090 540V640H1340V430" t={t} /><Flow d="M1490 270H1660V340" t={t} /><Flow d="M1660 574V680H1920" t={t} />
        <Tank x={140} y={230} w={200} h={440} t={t} ph={0} lv={0.55} id="a" /><Tank x={510} y={260} w={200} h={430} t={t} ph={0.33} lv={0.5} id="b" />
        {/* penukar haba plat */}
        <g><rect x={750} y={320} width={140} height={290} fill="#0f4487" stroke={L} strokeWidth={5} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${764 + i * 14} 336V594`} stroke={i % 2 ? '#ffb27a' : '#9fd8ff'} strokeWidth={5} strokeDasharray="26 14" strokeDashoffset={(i % 2 ? 1 : -1) * t * 40 * 8} />)}
          <path d="M734 350h172M734 580h172" stroke={L} strokeWidth={6} /><path d="M740 610v110M900 610v110M726 720h28M886 720h28" stroke={L} strokeWidth={5} /></g>
        {/* pemisah krim empar */}
        <g transform="translate(1090 390)"><circle r={160} fill="#0f4487" stroke={L} strokeWidth={5} /><circle r={146} fill="none" stroke={M} strokeWidth={2} />
          <g transform={`rotate(${rot})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M22 -6C60 -34 96 -30 134 -4C98 -12 62 -8 24 10Z" transform={`rotate(${i * 30})`} fill={i % 2 ? '#2f74c0' : '#77b4ee'} stroke={L} strokeWidth={2.4} />)}</g>
          <circle r={26} fill="#0f4487" stroke={L} strokeWidth={5} /><circle r={8} fill={L} /><path d="M-190 0H-120M120 0H190M0 -190V-120" stroke={M} strokeWidth={1.8} strokeDasharray="18 6 4 6" /></g>
        {/* homogenizer: tiga omboh */}
        <g><rect x={1250} y={240} width={240} height={190} rx={8} fill="#0f4487" stroke={L} strokeWidth={5} />{[0, 1, 2].map((i) => { const q = 22 * wave(t, 5, i / 3); return <g key={i}><rect x={1274 + i * 72} y={262} width={48} height={140} fill="none" stroke={L} strokeWidth={3} /><rect x={1278 + i * 72} y={318 + q} width={40} height={30} fill="#77b4ee" stroke={L} strokeWidth={3} /><path d={`M${1298 + i * 72} ${318 + q}V244`} stroke={L} strokeWidth={5} /></g>; })}
          <path d="M1264 236h212" stroke={L} strokeWidth={9} /></g>
        {/* tangki siap */}
        <Tank x={1580} y={340} w={160} h={240} t={t} ph={0.66} lv={0.5} id="c" />
        <Valve x={330} y={790} a={t * Math.PI * 4} /><Valve x={715} y={800} a={-t * Math.PI * 4} /><Valve x={1215} y={640} a={t * Math.PI * 4} /><Valve x={960} y={150} a={-t * Math.PI * 4} />
        <Gauge x={420} y={470} r={46} a={70 * wave(t, 1, 0.1)} /><Gauge x={1820} y={300} r={52} a={80 * wave(t, 1, 0.6)} /><Gauge x={1340} y={560} r={42} a={60 * wave(t, 2, 0.3)} />
        <path d="M1716 410h52V300" stroke={L} strokeWidth={4} fill="none" />
        {/* ruang kosong bawah dengan garis dasar */}
        <path d="M80 880H1840" stroke={M} strokeWidth={2} strokeDasharray="40 10 6 10" opacity={0.6} />
      </svg>
    </AbsoluteFill>
  );
};
