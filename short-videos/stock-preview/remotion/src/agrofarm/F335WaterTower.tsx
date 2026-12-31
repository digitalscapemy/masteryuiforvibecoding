import React from 'react';
import {H, TAU, useT, W, wave} from '../lib';

/** Bauhaus geometri: menara tangki air ladang dengan tangki dibelah; air dipam naik, paras penuh dan turun ke kebun. */
const K = '#1c1c1e', R = '#d8392b', Y = '#f4b61f', B = '#1f58a8', C = '#f3ecdc', LB = '#7fb6e0', G = '#3f8a5a';
const CX = 1280, TY = 170, TH = 330, TW = 430;
export const F335WaterTower: React.FC = () => {
  const t = useT();
  const s = 0.5 - 0.5 * Math.cos(TAU * t), lv = TY + 268 - 196 * s, fillOn = 0.5 + 0.5 * Math.sin(TAU * t), out = 1 - fillOn; // naik separuh pertama, turun separuh kedua
  const id = 'tk';
  const surf = (y: number, a: number, k: number, p: number) => `M${CX - TW / 2 - 20} ${TY + TH + 60}V${y}` + Array.from({length: 25}, (_, i) => `L${CX - TW / 2 - 20 + i * 20} ${(y + a * Math.sin(TAU * (i / 8 - k * t + p))).toFixed(1)}`).join('') + `V${TY + TH + 60}Z`;
  const flow = (d: string, w: number, on: number, dir: number, k: number) => <g fill="none" strokeLinejoin="round"><path d={d} stroke={K} strokeWidth={w + 16} /><path d={d} stroke={C} strokeWidth={w} /><path d={d} stroke={B} strokeWidth={w} opacity={0.25 + 0.75 * on} /><path d={d} stroke="#fff" strokeWidth={w * 0.34} strokeDasharray="26 30" strokeDashoffset={-dir * ((t * k) % 1) * 56} opacity={on} strokeLinecap="round" /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: C}}>
      <defs><clipPath id={id}><path d={`M${CX - TW / 2} ${TY}H${CX + TW / 2}V${TY + TH - 60}A${TW / 2} 118 0 0 1 ${CX - TW / 2} ${TY + TH - 60}Z`} /></clipPath></defs>
      <rect width={W} height={H} fill={C} />
      {/* komposisi latar */}
      <circle cx={CX + 250} cy={330} r={300} fill={Y} /><path d={`M${CX - 470} 900A430 430 0 0 1 ${CX - 40} 470V900Z`} fill="#e4d8bd" /><rect x={1690} y={0} width={230} height={900} fill="#e4d8bd" /><path d="M1690 0H1920V230A230 230 0 0 1 1690 0Z" fill={R} />
      <g transform={`translate(${CX + 250} 330) rotate(${t * 90})`}>{Array.from({length: 4}, (_, i) => <path key={i} transform={`rotate(${i * 90})`} d="M0 -330A330 330 0 0 1 233 -233L219 -219A310 310 0 0 0 0 -310Z" fill={K} />)}</g>
      <path d="M90 900V120" stroke={K} strokeWidth={8} /><path d="M120 900V200" stroke={R} strokeWidth={8} />{[0, 1, 2].map((i) => <circle key={i} cx={105} cy={250 + i * 90 + wave(t, 1, i * 0.12) * 24} r={24} fill={[B, Y, K][i]} />)}
      {/* tanah */}
      <rect y={900} width={W} height={180} fill={K} /><rect y={900} width={W} height={26} fill={G} />
      {/* kaki menara */}
      <path d={`M${CX - 170} 440L${CX - 250} 900M${CX + 170} 440L${CX + 250} 900`} stroke={K} strokeWidth={28} /><path d={`M${CX - 206} 640H${CX + 206}M${CX - 230} 790H${CX + 230}`} stroke={K} strokeWidth={17} /><path d={`M${CX - 206} 640L${CX + 230} 790M${CX + 206} 640L${CX - 230} 790M${CX - 176} 480L${CX + 206} 640M${CX + 176} 480L${CX - 206} 640`} stroke={R} strokeWidth={9} />{[[-206, 640], [206, 640], [-230, 790], [230, 790]].map(([x, y], i) => <circle key={i} cx={CX + x} cy={y} r={17} fill={Y} stroke={K} strokeWidth={8} />)}
      {[-250, 250].map((x) => <rect key={x} x={CX + x - 44} y={872} width={88} height={34} fill={R} />)}
      {/* paip */}
      {flow(`M${CX - 420} 850H${CX - 330}V120H${CX - 120}V${TY + 40}`, 26, fillOn, 1, 12)}{flow(`M${CX} 440V850H${CX + 360}V790H${CX + 440}`, 26, out, 1, 12)}
      {/* tangki dibelah */}
      <g clipPath={`url(#${id})`}><rect x={CX - 240} y={TY} width={480} height={TH + 80} fill="#fffaf0" /><path d={surf(lv, 7, 3, 0)} fill={LB} /><path d={surf(lv + 26, 8, 2, 0.4)} fill={B} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={CX - 120} cy={TY + 330} r={((t * 2 + i / 4) % 1) * 330} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35 * Math.sin(Math.PI * ((t * 2 + i / 4) % 1)) * (0.4 + fillOn * 0.6)} />)}
        <path d={`M${CX - 133} ${TY + 40}H${CX - 107}V${lv + 14}H${CX - 133}Z`} fill={B} opacity={fillOn} />{Array.from({length: 7}, (_, i) => { const u = (t * 8 + i / 7) % 1; return <circle key={i} cx={CX - 120 + (i - 3) * 15} cy={lv - 110 * u * (1 - u)} r={10 * Math.sin(Math.PI * u) * fillOn} fill={LB} />; })}
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M${CX + TW / 2} ${TY + 60 + i * 34}h${i % 2 ? -26 : -46}`} stroke={K} strokeWidth={8} />)}</g>
      {/* pelampung bertuil */}
      {(() => { const px = CX + 150, py = TY + 60, fx = CX + 40, fy = lv - 6 + 4 * wave(t, 3); return <g><path d={`M${px} ${py}L${fx} ${fy}`} stroke={K} strokeWidth={9} /><circle cx={px} cy={py} r={14} fill={Y} stroke={K} strokeWidth={7} /><circle cx={fx} cy={fy} r={31} fill={R} stroke={K} strokeWidth={8} /><path d={`M${fx - 31} ${fy}A31 31 0 0 0 ${fx + 31} ${fy}Z`} fill="#fff" stroke={K} strokeWidth={6} /></g>; })()}
      <path d={`M${CX - TW / 2} ${TY}H${CX + TW / 2}V${TY + TH - 60}A${TW / 2} 118 0 0 1 ${CX - TW / 2} ${TY + TH - 60}Z`} fill="none" stroke={K} strokeWidth={17} strokeLinejoin="round" />
      <path d={`M${CX - 60} ${TY - 8}L${CX + TW / 2 + 34} ${TY - 8}L${CX + 86} ${TY - 118}Z`} fill={R} stroke={K} strokeWidth={10} strokeLinejoin="round" /><path d={`M${CX + 86} ${TY - 118}L${CX + TW / 2 + 34} ${TY - 8}H${CX + 86}Z`} fill={K} />
      {/* pam */}
      <g transform={`translate(${CX - 470} 850)`}><path d="M-150 0H-60" stroke={K} strokeWidth={42} /><path d="M-150 0H-60" stroke={B} strokeWidth={26} opacity={0.25 + 0.75 * fillOn} /><path d="M-60 50V-50H60V50Z" fill={Y} stroke={K} strokeWidth={9} /><circle r={40} fill={C} stroke={K} strokeWidth={9} /><g transform={`rotate(${(t - Math.cos(TAU * t) / TAU) * 720})`}>{[0, 120, 240].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 0A17 17 0 0 1 0 -34Z" fill={R} stroke={K} strokeWidth={4} />)}</g></g>
      {/* kebun: tumbuhan geometri, titisan bila air dilepaskan */}
      <path d={`M${CX + 420} 790H1900`} stroke={K} strokeWidth={30} strokeLinecap="round" /><path d={`M${CX + 420} 790H1900`} stroke={LB} strokeWidth={14} strokeLinecap="round" opacity={0.3 + 0.7 * out} />
      {[1740, 1810, 1880].map((x, i) => <g key={x}>{[0, 1].map((k) => { const u = (t * 6 + k / 2 + i * 0.23) % 1; return <circle key={k} cx={x} cy={808 + u * 60} r={8 * out * Math.sin(Math.PI * Math.min(1, u * 1.2))} fill={B} />; })}<g transform={`translate(${x} 900) scale(${0.85 + 0.15 * wave(t, 1, -0.4)})`}><path d="M0 0V-44" stroke={G} strokeWidth={8} /><path d="M0 -14A30 30 0 0 1 -30 -44A30 30 0 0 1 0 -14ZM0 -14A30 30 0 0 0 30 -44A30 30 0 0 0 0 -14Z" fill={G} /></g></g>)}
      {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 170 - 20} 1010L${i * 170 + 60} 960L${i * 170 + 140} 1010Z`} fill={[R, B, Y, C][i % 4]} />)}
    </svg>
  );
};
void H;
