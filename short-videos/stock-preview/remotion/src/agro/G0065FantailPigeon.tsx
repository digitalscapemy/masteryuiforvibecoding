import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Papercut: merpati ekor kipas di tingkap rumah merpati berlapis, ekor membuka dan menutup. */
const Sh: React.FC<{d: string; f: string; e?: number; r?: string}> = ({d, f, e = 10, r}) => <g><path d={d} fill="#071a3f" opacity={0.2} transform={`translate(${e} ${e * 1.3})`} fillRule={r as 'evenodd'} /><path d={d} fill="#071a3f" opacity={0.14} transform={`translate(${e * 0.5} ${e * 0.6})`} fillRule={r as 'evenodd'} /><path d={d} fill={f} fillRule={r as 'evenodd'} /></g>;
const arch = (x: number, y: number, a: number, b: number) => `M${x - a} ${y}V${y - b}A${a} ${a} 0 0 1 ${x + a} ${y - b}V${y}Z`;
export const G0065FantailPigeon: React.FC = () => {
  const t = useT(), op = 0.28 + 0.72 * (0.5 - 0.5 * Math.cos(t * TAU * 2)), nd = wave(t, 4) * 4, bl = Math.max(0, 1 - Math.abs(((t * 2) % 1) - 0.15) / 0.02);
  const small = (x: number, y: number, s: number, ph: number) => { const pk = Math.max(0, wave(t, 2, ph)); return <g key={x} transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}><Sh e={4} d={sm([-70, -30, -96, -70, -60, -80, -30, -60, 10, -96, 30, -140, 58, -150, 76, -126, 60, -90, 50, -40, 20, -6, -30, -4])} f="#fff" /><path d="M-50 -40Q0 -50 30 -30" stroke="#b9c9e6" strokeWidth={6} fill="none" /><path d={`M74 -130l${20 + pk * 4} 8l-22 6z`} fill="#f2a33a" /><circle cx={56} cy={-130} r={4} fill="#14244a" /></g>; };
  return (
    <AbsoluteFill style={{background: '#1f4fa8'}}><Svg>
      <rect width={W} height={H} fill="#16408f" /><Sh d={`M0 0H1920V1080H0Z ${arch(960, 900, 560, 250)}`} r="evenodd" f="#2459b8" e={0} /><rect x={380} y={60} width={1160} height={860} fill="#0e2f70" opacity={0} />
      <path d={arch(960, 900, 560, 250)} fill="#8fc0ee" /><circle cx={1240} cy={300} r={84} fill="#fff3c4" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${960 + wave(t, 1, i / 3) * 90 + (i - 1) * 260} ${300 + i * 90})`}><Sh e={6} d="M-130 20A40 40 0 0 1 -90 -34A64 64 0 0 1 30 -50A48 48 0 0 1 110 -10A20 20 0 0 1 130 20Z" f="#fff" /></g>)}
      <Sh d="M400 700C560 600 720 660 900 640S1300 580 1520 680V900H400Z" f="#5f9fd8" e={6} /><Sh d="M400 780C600 720 820 780 1040 750S1400 730 1520 770V900H400Z" f="#3f7fc4" e={6} />
      <path d={`M0 0H1920V1080H0Z ${arch(960, 900, 560, 250)}`} fill="#071a3f" opacity={0.22} fillRule="evenodd" transform="translate(16 22)" /><path d={`M0 0H1920V1080H0Z ${arch(960, 900, 520, 250)}`} fill="#dbe7f7" fillRule="evenodd" /><path d={`M0 0H1920V1080H0Z ${arch(960, 900, 480, 250)}`} fill="none" />
      <Sh d={`M0 0H1920V1080H0Z ${arch(960, 905, 548, 250)}`} r="evenodd" f="#2459b8" e={8} />
      {[[190, 380], [190, 740], [1730, 380], [1730, 740]].map(([x, y], i) => <g key={i}><path d={arch(x, y, 110, 90)} fill="#0c2a63" /><Sh d={`M${x - 150} ${y}H${x + 150}V${y + 30}H${x - 150}Z`} f="#dbe7f7" e={6} />{small(x + (i % 2 ? 10 : -6), y + 2, (i < 2 ? 1 : -1) * 1.05, i * 0.27)}<path d={`M${x - 110} ${y}V${y - 90}A110 110 0 0 1 ${x + 110} ${y - 90}V${y}`} stroke="#dbe7f7" strokeWidth={14} fill="none" /></g>)}
      <Sh d="M330 900H1590V962H330Z" f="#dbe7f7" /><Sh d="M380 962H1540V1000H380Z" f="#9fbde6" e={6} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${420 + i * 108} 1000l44 50l44 -50z`} fill="#3f7fc4" />)}
      <g transform="translate(960 896)">
        {[40, -18].map((x) => <path key={x} d={`M${x} -90V-10m0 0l-26 10m26 -10l6 12m-6 -12l26 8`} stroke="#e2574a" strokeWidth={13} fill="none" strokeLinecap="round" />)}
        {Array.from({length: 23}, (_, i) => { const u = i / 22 - 0.5, a = u * 210 * op + 6; return [Math.abs(u), <g key={i} transform={`translate(10 -230) rotate(${a})`}><path d="M0 0C-44 -140 -50 -330 -28 -400C-14 -436 20 -436 32 -400C54 -330 40 -140 0 0Z" fill="#071a3f" opacity={0.16} transform="translate(7 9)" /><path d="M0 0C-44 -140 -50 -330 -28 -400C-14 -436 20 -436 32 -400C54 -330 40 -140 0 0Z" fill={i % 2 ? '#fff' : '#e9f0fb'} /><path d="M2 -40V-400" stroke="#b9cbe8" strokeWidth={4} /><path d="M-26 -396Q2 -436 30 -396Q2 -370 -26 -396Z" fill={i % 2 ? '#8fb4ea' : '#5f8fd8'} /></g>] as [number, React.ReactNode]; }).sort((a, b) => b[0] - a[0]).map((e) => e[1])}
        <Sh d={sm([-120, -130, -150, -230, -90, -320, 20, -350, 120, -310, 160, -220, 120, -130, 0, -76])} f="#fff" /><Sh e={5} d={sm([-110, -150, -130, -230, -70, -250, -40, -170, -70, -110])} f="#dfe9f8" /><Sh e={5} d={sm([120, -150, 140, -230, 90, -250, 60, -170, 80, -110])} f="#dfe9f8" />
        <g transform={`rotate(${nd} 0 -310)`}><Sh e={6} d={sm([-60, -290, -56, -370, -40, -430, 0, -460, 44, -430, 56, -370, 62, -290, 0, -260])} f="#fff" /><path d="M-40 -330Q0 -300 42 -330M-34 -350Q0 -326 36 -350" stroke="#b9cbe8" strokeWidth={6} fill="none" /><path d="M-10 -400L0 -366L12 -400Z" fill="#f2a33a" /><path d="M-12 -404Q0 -420 14 -404Z" fill="#fbe9df" />{[-1, 1].map((s) => <g key={s}><circle cx={s * 30} cy={-412} r={9} fill="#14244a" /><circle cx={s * 30 - 3} cy={-415} r={3} fill="#fff" />{bl > 0.05 && <circle cx={s * 30} cy={-412} r={10} fill="#e9f0fb" opacity={bl} />}</g>)}</g></g>
    </Svg></AbsoluteFill>
  );
};
