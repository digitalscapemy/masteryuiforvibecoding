import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';
import {clamp, ease, fr, G, lerp, mix, seq, Sv} from './P0601StartCorral';

const r = mulberry32(611), GR = seq(420, () => [r() * W, 640 + r() * 440, 1 + r() * 3, r()]), SP = seq(40, () => [r(), r(), r(), 2 + Math.floor(r() * 3)]);
/** Gangsa lebur dituang ke acuan pingat; tiga acuan bergilir sejuk. */
export const P0704BronzePour: React.FC = () => {
  const t = useT() + 0.13, N = 3, D = 620, k = fr(t * N), mv = ease(clamp((k - 0.72) / 0.28)), pour = ease(clamp(k / 0.1)) * (1 - ease(clamp((k - 0.56) / 0.1))), fill = ease(clamp((k - 0.06) / 0.52)), px = 1180, tilt = lerp(-10, -34, pour);
  const Mould = ({x, h, f}: {x: number; h: number; f: number}) => { const hot = mix(mix('#5a3313', '#c9571b', clamp(h * 1.6)), '#fff0a8', clamp(h * 1.6 - 0.75)); return <g transform={`translate(${x} 800)`}><path d="M-270 -40L-220 -120H220L270 -40V120H-270Z" fill="#2c241f" /><path d="M-270 -40L-220 -120H220L270 -40Z" fill="#6d5644" /><path d="M-270 -40H270V-22H-270Z" fill="#8a6f58" />{seq(5, (i) => <path key={i} d={`M-262 ${8 + i * 24}H262`} stroke="#3f342c" strokeWidth={4} />)}
    <ellipse cy={-80} rx={164} ry={33} fill="#1a110c" />{f > 0.02 && <><ellipse cy={-76 + 6 * (1 - f)} rx={158 * (0.5 + 0.5 * f)} ry={30 * (0.5 + 0.5 * f)} fill={hot} /><ellipse cx={-30} cy={-82} rx={70 * f} ry={10 * f} fill="#fff" opacity={0.25 + 0.4 * h} /><path d="M0 -96L16 -84L52 -81L26 -75L36 -64L0 -70L-36 -64L-26 -75L-52 -81L-16 -84Z" fill={mix(hot, '#2b1408', 0.28)} opacity={clamp(f * 2 - 1)} /><ellipse cy={-76} rx={142 * f} ry={25 * f} fill="none" stroke={mix(hot, '#2b1408', 0.25)} strokeWidth={4} opacity={clamp(f * 2 - 1)} /></>}
    {h > 0.05 && seq(3, (i) => { const u = fr(t * 2 + i / 3 + x * 0.001); return <ellipse key={i} cx={(i - 1) * 60 + 16 * Math.sin(TAU * (u + i * 0.3))} cy={-120 - 190 * u} rx={34 + 40 * u} ry={26 + 30 * u} fill="url(#sm)" opacity={h * Math.sin(Math.PI * u) * 0.8} />; })}</g>; };
  const gx = (i: number) => px + (i - mv) * D * 1;
  return (
    <Sv bg="#120c0b">
      <defs><G id="b" r a={[0.62, 0.45, 0.7]} s={[[0, '#6b2a12'], [0.45, '#2c1512'], [1, '#0a0708']]} /><G id="gl" r s={[[0, '#ffe29a', 0.95], [0.25, '#ff9a3a', 0.5], [1, '#ff6a1a', 0]]} /><G id="cr" a={[0, 0, 1, 0]} s={[[0, '#2a2f36'], [0.35, '#79838f'], [0.7, '#424a54'], [1, '#1b1f25']]} /><G id="ft" a={[0, 0, 1, 0]} s={[[0, '#ff8a1f'], [0.4, '#fff6c9'], [1, '#ff9a2b']]} /><G id="sm" r s={[[0, '#d9c3b0', 0.5], [1, '#d9c3b0', 0]]} /></defs>
      <rect width={W} height={H} fill="url(#b)" />{seq(7, (i) => <g key={i}><rect x={i * 300 - 40} y={60} width={270} height={430} fill="#2a1712" opacity={0.6} />{seq(5, (j) => <path key={j} d={`M${i * 300 - 40} ${146 + j * 86}h270M${i * 300 + 60 + (j % 2) * 90} ${60 + j * 86}v86`} stroke="#150b0a" strokeWidth={5} />)}</g>)}
      <circle cx={px} cy={500} r={620} fill="url(#gl)" opacity={0.28 + 0.34 * pour + 0.03 * wave(t, 12)} />
      <path d="M0 640H1920V1080H0Z" fill="#33251d" />{GR.map(([x, y, s, a], i) => <circle key={i} cx={x} cy={y} r={s} fill={a > 0.5 ? '#6d5240' : '#1a110d'} opacity={0.7} />)}
      <ellipse cx={px} cy={930} rx={700} ry={130} fill="url(#gl)" opacity={0.2 + 0.2 * pour} />
      {[-2, -1, 0, 1, 2].map((i) => { const c = i === 0 ? { h: k < 0.58 ? fill : lerp(1, 0.78, (k - 0.58) / 0.42), f: fill} : i < 0 ? {h: clamp(0.78 - (-i - 1 + k) * 0.44), f: 1} : {h: 0, f: 0}; return <Mould key={i} x={gx(i)} h={c.h} f={c.f} />; })}
      {/* aliran */}
      {pour > 0.02 && <g><path d={`M${px - 17 * pour} 430C${px - 14 * pour} 540 ${px - 11 * pour} 620 ${px - 9 * pour} 722H${px + 9 * pour}C${px + 11 * pour} 620 ${px + 14 * pour} 540 ${px + 20 * pour} 440Z`} fill="url(#ft)" /><path d={`M${px} 440V716`} stroke="#fff" strokeWidth={5 * pour} strokeDasharray="40 24" strokeDashoffset={-64 * 30 * t} opacity={0.8} /><ellipse cx={px} cy={722} rx={110 * pour} ry={52 * pour} fill="url(#gl)" /></g>}
      {/* mangkuk pijar */}
      <g transform={`translate(${px + 16} 424) rotate(${tilt}) translate(174 0)`}><path d="M-10 -150C140 -168 360 -250 620 -330L634 -296C380 -210 180 -130 20 -104Z" fill="#59636f" /><path d="M-190 -120H170C176 20 110 130 -10 132S-196 20 -190 -120Z" fill="url(#cr)" /><path d="M-190 -120L-216 -134L-176 -66Z" fill="#79838f" /><ellipse cx={-10} cy={-120} rx={182} ry={36} fill="#1b1f25" /><ellipse cx={-10} cy={-114} rx={166} ry={28} fill="#ff9a2b" /><ellipse cx={-30} cy={-116} rx={120} ry={17} fill="#ffe89a" opacity={0.8 + 0.2 * wave(t, 6)} />{[-60, 20].map((y) => <path key={y} d={`M${-182 + (y + 60) * 0.24} ${y}C${-120} ${y + 36} ${110} ${y + 36} ${164 - (y + 60) * 0.22} ${y}`} stroke="#20262d" strokeWidth={13} fill="none" />)}</g>
      {SP.map(([a, v, p, q], i) => { const u = fr(p + t * q * 2), an = -Math.PI * (0.1 + a * 0.8), d = (120 + v * 330) * u; return <circle key={i} cx={px + Math.cos(an) * d} cy={716 + Math.sin(an) * d + 330 * u * u} r={(2 + v * 4) * (1 - u)} fill={i % 2 ? '#ffd27a' : '#ff8a2e'} opacity={pour} />; })}
    </Sv>
  );
};
