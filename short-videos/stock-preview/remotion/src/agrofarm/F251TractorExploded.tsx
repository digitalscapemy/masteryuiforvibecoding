import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Traktor terurai: setiap bahagian terpisah pada paksi, berhenti seketika, kemudian bercantum semula. */
const ss = (x: number) => { const v = Math.min(1, Math.max(0, x)); return v * v * v * (v * (v * 6 - 15) + 10); };

const Tyre: React.FC<{r: number; rot: number; n: number; hub: string}> = ({r, rot, n, hub}) => (
  <g>
    <g transform={`rotate(${rot})`}>
      {Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d={`M${-r * 0.075} ${-r * 0.9}L${-r * 0.05} ${-r * 1.03}H${r * 0.08}L${r * 0.11} ${-r * 0.9}Z`} fill="#171c26" />)}
      <circle r={r * 0.95} fill="url(#a251)" />
      {Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d={`M0 ${-r * 0.93}L${r * 0.09} ${-r * 0.76}`} stroke="#0d1118" strokeWidth={r * 0.05} />)}
      <circle r={r * 0.68} fill="#10151e" /><circle r={r * 0.62} fill="url(#h251)" stroke="#fff2cf" strokeWidth={r * 0.015} />
      <circle r={r * 0.5} fill="none" stroke="#a86d14" strokeWidth={r * 0.03} />
      {Array.from({length: 6}, (_, i) => <g key={i} transform={`rotate(${i * 60})`}><ellipse cy={-r * 0.36} rx={r * 0.085} ry={r * 0.075} fill="#5e3b0c" /><circle cx={0} cy={-r * 0.2} r={r * 0.028} fill="#6d4a1a" /></g>)}
      <circle r={r * 0.13} fill={hub} /><circle r={r * 0.07} fill="#ffe2a0" />
    </g>
    <path d={`M${-r * 0.8} ${-r * 0.42}A${r * 0.9} ${r * 0.9} 0 0 1 ${r * 0.2} ${-r * 0.88}`} stroke="#8fa6c8" strokeWidth={r * 0.025} fill="none" opacity={0.6} strokeLinecap="round" />
  </g>
);

export const F251TractorExploded: React.FC = () => {
  const t = useT();
  const e = ss((0.5 - 0.5 * Math.cos(TAU * t)) * 1.5 - 0.2);
  const P: React.FC<{x: number; y: number; r?: number; children: React.ReactNode}> = ({x, y, r = 0, children}) => <g transform={`translate(${x * e} ${y * e + wave(t, 2, x / 900) * 4 * e}) rotate(${r * e})`}>{children}</g>;
  const line = (d: string) => <path d={d} stroke="#7fb2ff" strokeWidth={2.4} strokeDasharray="4 12" strokeLinecap="round" opacity={0.75 * e} fill="none" />;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 58%, #2f5d9e 0%, #173a70 42%, #0a1c3d 100%)'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="a251"><stop offset=".7" stopColor="#1a202b" /><stop offset=".86" stopColor="#3a4456" /><stop offset="1" stopColor="#1c222d" /></radialGradient>
          <linearGradient id="h251" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd467" /><stop offset="1" stopColor="#d98a1c" /></linearGradient>
          <linearGradient id="r251" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a5c" /><stop offset=".25" stopColor="#e63b2e" /><stop offset="1" stopColor="#a81d22" /></linearGradient>
          <linearGradient id="m251" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9d4e4" /><stop offset=".5" stopColor="#7e8ca4" /><stop offset="1" stopColor="#4a566c" /></linearGradient>
          <linearGradient id="g251" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8f2ff" stopOpacity=".75" /><stop offset=".5" stopColor="#7fc4ee" stopOpacity=".35" /><stop offset="1" stopColor="#d8f2ff" stopOpacity=".5" /></linearGradient>
          <radialGradient id="s251"><stop offset="0" stopColor="#020916" stopOpacity=".7" /><stop offset="1" stopColor="#020916" stopOpacity="0" /></radialGradient>
        </defs>
        <g stroke="#8fc0ff" opacity=".1" strokeWidth="1.5">{Array.from({length: 25}, (_, i) => <path key={i} d={`M${i * 80} 0V${H}`} />)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M0 ${i * 80}H${W}`} />)}</g>
        <ellipse cx={960} cy={998} rx={760} ry={54} fill="url(#s251)" />
        <g transform="translate(930 700) scale(1.06)">
          {line(`M-250 60L${-250 - 400 * e} 60`)}{line(`M330 130L${330 + 430 * e} 130`)}{line(`M-60 -230V${-230 - 190 * e}`)}{line(`M250 -90V${-90 - 240 * e}`)}{line(`M200 40V${40 + 150 * e}`)}
          {/* casis */}
          <P x={0} y={0}><path d="M-330 40H420V84H-330Z" fill="url(#m251)" /><path d="M-300 -20H-60L-20 40H-300Z" fill="#5a677f" /><path d="M-330 62H420" stroke="#38445a" strokeWidth={5} />{[-260, -120, 20, 150, 300, 390].map((x) => <circle key={x} cx={x} cy={62} r={8} fill="#e4ecf7" stroke="#46536b" strokeWidth={3} />)}</P>
          {/* enjin */}
          <P x={0} y={150}><g transform="translate(90 -84)"><rect width={230} height={128} rx={10} fill="url(#m251)" />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={14 + i * 53} y={-26} width={42} height={34} rx={5} fill="#96a5bd" /><rect x={14 + i * 53} y={20} width={42} height={62} rx={6} fill="#5c6a82" /><path d={`M${18 + i * 53} 34h34M${18 + i * 53} 48h34M${18 + i * 53} 62h34`} stroke="#b9c7dc" strokeWidth={4} /></g>)}<g transform={`translate(236 70) rotate(${t * 720})`}><circle r={34} fill="#ffb93a" /><circle r={12} fill="#5e3b0c" />{[0, 90, 180, 270].map((a) => <circle key={a} r={6} cy={-22} fill="#8a5b14" transform={`rotate(${a})`} />)}</g></g></P>
          {/* bonet */}
          <P x={60} y={-190} r={-5}><path d="M22 -118C190 -134 330 -128 392 -104C416 -92 424 -40 420 42H22Z" fill="url(#r251)" /><path d="M64 -104C190 -118 320 -112 384 -92" stroke="#ffc3ae" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.7} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${110 + i * 24} -62v52`} stroke="#6e1016" strokeWidth={9} strokeLinecap="round" />)}<circle cx={398} cy={-50} r={17} fill="#fff4cb" stroke="#7a1519" strokeWidth={5} /></P>
          {/* ekzos */}
          <P x={150} y={-330}><path d="M236 -118V-250" stroke="#2a3242" strokeWidth={22} /><path d="M232 -118V-250" stroke="#8c9ab2" strokeWidth={6} /><path d="M225 -246L236 -276H262" stroke="#2a3242" strokeWidth={16} fill="none" /></P>
          {/* kabin */}
          <P x={-40} y={-185}><path d="M-250 40L-236 -262H-20L34 40Z" fill="url(#g251)" /><path d="M-250 40L-236 -262H-20L34 40ZM-120 -262V40" stroke="#b3262a" strokeWidth={15} fill="none" strokeLinejoin="round" /><path d="M-210 -60L-150 -236M-190 -60L-138 -200" stroke="#fff" strokeWidth={6} opacity={0.5} /><path d="M-266 -262C-262 -300 0 -304 14 -262Z" fill="url(#r251)" /><path d="M-240 -270C-230 -290 -40 -292 -10 -272" stroke="#ffc3ae" strokeWidth={5} fill="none" /></P>
          {/* tempat duduk + stereng */}
          <P x={-330} y={-250} r={-9}><path d="M-196 -18V-104C-196 -120 -170 -120 -168 -104L-160 -46H-96C-84 -46 -84 -18 -96 -18Z" fill="#263047" stroke="#58698c" strokeWidth={5} /></P>
          <P x={86} y={-300} r={14}><path d="M-6 -10L-40 -112" stroke="#aebbd0" strokeWidth={9} /><ellipse cx={-42} cy={-114} rx={44} ry={13} transform="rotate(-24 -42 -114)" fill="none" stroke="#10151e" strokeWidth={11} /></P>
          {/* mudguard */}
          <P x={-240} y={-60} r={-8}><path d="M-430 10C-420 -150 -140 -170 -72 20L-104 24C-160 -110 -370 -100 -396 16Z" fill="url(#r251)" /></P>
          <P x={-430} y={0}><g transform="translate(-240 86)"><Tyre r={190} rot={t * 360} n={22} hub="#b32025" /></g></P>
          <P x={420} y={0}><g transform="translate(330 158)"><Tyre r={118} rot={t * 360} n={18} hub="#b32025" /></g></P>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
