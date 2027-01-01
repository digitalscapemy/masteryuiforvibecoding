import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {Cv, fr, glow, LG, RG, Svg} from './N0401Kit';

/** Muka jam selam berpendar; jarum sapu satu pusingan, lampu suluh menyapu dan "mengecas" pendar di belakangnya; buih naik. */
const BU = (() => { const r = mulberry32(18); return Array.from({length: 36}, () => [r() * 1920, r(), 3 + r() * 13, 1 + Math.floor(r() * 2), r()]); })();
export const N0457DiverLume: React.FC = () => {
  const t = useT(), CX = 1180, CY = 560, sw = 360 * t, ch = (a: number) => { const d = fr((sw - a) / 360); return 0.38 + 0.62 * Math.max(Math.exp(-d * 3.2), (d - 0.965) / 0.035); };
  const P = (a: number, r: number) => [CX + r * Math.sin((a * Math.PI) / 180), CY - r * Math.cos((a * Math.PI) / 180)];
  return (<>
    <Svg bg="#020a10" abs>
      <defs><RG i="bg" s={['#0d3a4a', '#062030@0.5', '#01060a']} c={[0.6, 0.35, 0.85]} /><LG i="bz" s={['#3a444e', '#0c1116@0.5', '#2b333b']} v={[0, 0, 1, 1]} /><RG i="di" s={['#101a22', '#070d12@0.8', '#020507']} /><LG i="ca" s={['#8a98a4', '#3a444e@0.3', '#aebac4@0.55', '#2b333b']} v={[0, 0, 1, 1]} /><LG i="st" s={['#141a20', '#2b343d@0.5', '#0c1014']} v={[0, 0, 1, 0]} /></defs>
      <rect width={1920} height={1080} fill="url(#bg)" />
      <path d={`M${CX - 250} ${CY - 400}L${CX - 220} -20H${CX + 220}L${CX + 250} ${CY - 400}ZM${CX - 250} ${CY + 400}L${CX - 220} 1100H${CX + 220}L${CX + 250} ${CY + 400}Z`} fill="url(#st)" />{[0, 1, 2].map((i) => <path key={i} d={`M${CX - 220} ${40 + i * 50}H${CX + 220}`} stroke="#05080b" strokeWidth={12} />)}<rect x={CX + 480} y={CY - 46} width={74} height={92} rx={14} fill="url(#ca)" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${CX + 490} ${CY - 36 + i * 12}H${CX + 550}`} stroke="#12171c" strokeWidth={4} />)}
      <circle cx={CX} cy={CY} r={500} fill="url(#ca)" />{Array.from({length: 60}, (_, i) => <rect key={i} x={CX - 15} y={CY - 502} width={30} height={22} rx={5} fill="#12171c" transform={`rotate(${i * 6} ${CX} ${CY})`} />)}<circle cx={CX} cy={CY} r={478} fill="url(#bz)" /><circle cx={CX} cy={CY} r={384} fill="#05080b" /><circle cx={CX} cy={CY} r={370} fill="url(#di)" />
      {Array.from({length: 60}, (_, i) => i % 5 ? <path key={i} d={`M${CX} ${CY - 460}V${CY - (i < 15 ? 420 : 440)}`} stroke="#9fb2bd" strokeWidth={i < 15 ? 7 : 4} opacity={0.7} transform={`rotate(${i * 6} ${CX} ${CY})`} /> : i > 0 && <rect key={i} x={CX - 9} y={CY - 464} width={18} height={62} rx={4} fill="#9fb2bd" opacity={0.8} transform={`rotate(${i * 6} ${CX} ${CY})`} />)}<path d={`M${CX - 30} ${CY - 464}H${CX + 30}L${CX} ${CY - 406}Z`} fill="#4dffc0" />
      {Array.from({length: 60}, (_, i) => <path key={i} d={`M${CX} ${CY - 362}V${CY - (i % 5 ? 348 : 338)}`} stroke="#5d7180" strokeWidth={3.5} transform={`rotate(${i * 6} ${CX} ${CY})`} />)}
      {Array.from({length: 12}, (_, i) => { const a = i * 30, o = ch(a); return <g key={i} transform={`rotate(${a} ${CX} ${CY})`}>{i === 0 ? <path d={`M${CX - 38} ${CY - 322}H${CX + 38}L${CX} ${CY - 234}Z`} fill="#4dffb8" opacity={o} stroke="#c9d6dd" strokeWidth={5} /> : i % 3 === 0 ? <rect x={CX - 15} y={CY - 322} width={30} height={92} rx={5} fill="#4dffb8" opacity={o} stroke="#c9d6dd" strokeWidth={5} /> : <circle cx={CX} cy={CY - 290} r={28} fill="#4dffb8" opacity={o} stroke="#c9d6dd" strokeWidth={5} />}</g>; })}
      {[[-42, 190, 22], [52, 290, 15]].map(([a, l, w], i) => <g key={i} transform={`rotate(${a} ${CX} ${CY})`}><path d={`M${CX - w} ${CY + 30}L${CX - w} ${CY - l + 40}L${CX} ${CY - l}L${CX + w} ${CY - l + 40}L${CX + w} ${CY + 30}Z`} fill="#dfe8ee" /><path d={`M${CX - w * 0.55} ${CY - 50}L${CX - w * 0.55} ${CY - l + 46}L${CX} ${CY - l + 20}L${CX + w * 0.55} ${CY - l + 46}L${CX + w * 0.55} ${CY - 50}Z`} fill={i ? '#4dffb8' : '#6fd0ff'} opacity={0.9} /></g>)}
      <g transform={`rotate(${sw} ${CX} ${CY})`}><path d={`M${CX - 5} ${CY + 80}L${CX - 2} ${CY - 340}H${CX + 2}L${CX + 5} ${CY + 80}Z`} fill="#ff7a2a" /><circle cx={CX} cy={CY - 236} r={18} fill="#4dffb8" stroke="#ff7a2a" strokeWidth={5} /></g><circle cx={CX} cy={CY} r={20} fill="#dfe8ee" /><circle cx={CX} cy={CY} r={9} fill="#3a444e" />
    </Svg>
    <Cv abs draw={(c) => { c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 12; i++) { const o = ch(i * 30), [x, y] = P(i * 30, 282); glow(c, x, y, 130, '#2affa8', 0.55 * o); }
      { const [x, y] = P(-42, 120); glow(c, x, y, 130, '#3ab8ff', 0.4); } { const [x, y] = P(52, 170); glow(c, x, y, 150, '#2affa8', 0.35); } { const [x, y] = P(sw, 236); glow(c, x, y, 110, '#2affa8', 0.7); } glow(c, CX, CY, 900, '#0f9a8a', 0.12);
      const bx = 300 + 180 * Math.sin(TAU * t); c.fillStyle = 'rgba(120,220,255,.05)'; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(bx + k * 60, -40); c.lineTo(bx + 260 + k * 30, 1120); c.lineTo(bx - 240 - k * 30, 1120); c.fill(); }
      c.globalCompositeOperation = 'source-over'; for (const [x, p, r, k, w] of BU) { const u = fr(p + t * k), y = 1130 - 1200 * u, xx = x + 22 * Math.sin(TAU * (2 * u + w)); c.strokeStyle = `rgba(190,240,255,${0.55 * Math.sin(Math.PI * u)})`; c.lineWidth = 2; c.beginPath(); c.arc(xx, y, r, 0, TAU); c.stroke(); c.fillStyle = `rgba(230,255,255,${0.6 * Math.sin(Math.PI * u)})`; c.beginPath(); c.arc(xx - r * 0.35, y - r * 0.35, r * 0.2, 0, TAU); c.fill(); }
    }} />{0 * wave(t, 1)}
  </>);
};
