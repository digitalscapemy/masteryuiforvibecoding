import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {mod, mix, arr, Svg, LG, RG} from './bm';

export const P0429CommentaryHeadset: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><Svg bg="#14234a">
      <defs><LG id="bg" s={[[0, '#1b3068'], [1, '#101a3a']]} /><RG id="g" s={[[0, '#ff5a4a', 0.55], [1, '#ff5a4a', 0]]} /></defs><rect width={W} height={H} fill="url(#bg)" />
      <g opacity={0.5}><path d="M700 690L1260 560L1920 690V820L1180 980Z" fill="#1f7a68" /><path d="M770 696L1262 580L1900 706M860 730L1290 620M1010 790L1700 662" stroke="#dff5ee" strokeWidth={5} fill="none" /><path d="M1000 560L1640 690V780L1000 640Z" fill="#dff5ee" opacity={0.25} /><path d="M1000 556L1640 686" stroke="#fff" strokeWidth={10} /></g>
      {arr(7, (i) => { const u = mod(t * 2 + i / 7), r = 150 + u * 720; return <path key={i} d={`M${1210 - Math.cos(0.62) * r} ${770 - Math.sin(0.62) * r}A${r} ${r} 0 0 0 ${1210 - Math.cos(0.3) * r} ${770 + Math.sin(0.3) * r}`} fill="none" stroke={i % 2 ? '#ffd257' : '#ff6a55'} strokeWidth={13} strokeLinecap="round" opacity={Math.sin(Math.PI * u) * 0.85} />; })}
      <path d="M0 880H1920V1080H0Z" fill="#e9eef8" /><path d="M0 880H1920V906H0Z" fill="#fff" /><path d="M0 1020H1920V1080H0Z" fill="#c4cfe6" />
      <ellipse cx={1440} cy={938} rx={380} ry={26} fill="#1a2750" opacity={0.25} />
      <g transform={`rotate(${1.2 * wave(t, 1)} 1440 920)`}>
        <path d="M1190 720C1170 380 1290 270 1440 270C1590 270 1710 380 1690 720" fill="none" stroke="#0c1530" strokeWidth={62} /><path d="M1190 720C1170 380 1290 270 1440 270C1590 270 1710 380 1690 720" fill="none" stroke="#e6493b" strokeWidth={44} /><path d="M1290 340C1330 306 1380 292 1440 292C1500 292 1550 306 1590 340" fill="none" stroke="#ff8a78" strokeWidth={13} strokeLinecap="round" />
        {[1190, 1690].map((x, i) => <g key={i}><rect x={x - 64} y={640} width={128} height={250} rx={60} fill="#0c1530" /><rect x={x + (i ? -92 : 26)} y={650} width={66} height={230} rx={33} fill="#33477f" /><rect x={x - 34} y={680} width={68} height={170} rx={34} fill="#e6493b" /><circle cx={x} cy={765} r={20} fill="#fff" opacity={0.9} /></g>)}
        <path d="M1180 850C1160 930 1080 900 1010 800" fill="none" stroke="#0c1530" strokeWidth={20} strokeLinecap="round" /><ellipse cx={1000} cy={786} rx={46} ry={38} fill="#0c1530" transform="rotate(50 1000 786)" /><ellipse cx={992} cy={778} rx={28} ry={22} fill="#33477f" transform="rotate(50 992 778)" />
      </g>
      <g transform="translate(360 880)"><circle cy={-150} r={190} fill="url(#g)" opacity={0.6 + 0.4 * wave(t, 2)} /><rect x={-130} y={-70} width={260} height={70} rx={14} fill="#33477f" /><rect x={-110} y={-190} width={220} height={124} rx={20} fill={mix('#a52c22', '#ff6a55', 0.5 + 0.5 * wave(t, 2))} /><circle cy={-128} r={30} fill="#fff" /><path d="M-60 -36h120" stroke="#8fa3d6" strokeWidth={10} strokeLinecap="round" /></g>
      <g transform="translate(640 960)"><path d="M-90 0L-60 -50H110L80 0Z" fill="#fff" stroke="#9fb0d2" strokeWidth={4} /><path d="M-40 -38h110M-48 -24h90M-56 -12h110" stroke="#9fb0d2" strokeWidth={5} /></g>
    </Svg></AbsoluteFill>
  );
};
