import React from 'react';
import {useT, wave} from '../lib';
import {ez, fr, LG, mix, RG, Svg} from './N0401Kit';

/** Suis togol besar: naik = siang (gelombang kuning merebak dari suis), turun = malam (gelombang biru). */
export const N0428WallSwitch: React.FC = () => {
  const t = fr(useT() + 0.6), up = ez(t, 0.1, 0.15) * (1 - ez(t, 0.6, 0.65)), day = t > 0.12 && t < 0.62, r1 = ez(t, 0.12, 0.42) * 1900, r2 = (t < 0.12 ? 1 : ez(t, 0.62, 0.92)) * 1900, X = 1330, Y = 540;
  const nx = <g><rect width={1920} height={1080} fill="url(#nt)" />{Array.from({length: 46}, (_, i) => { const x = (i * 433) % 1920, y = (i * 197) % 1000, s = 5 + (i % 4) * 3; return <path key={i} d={`M0 ${-s * 2}L${s * 0.5} ${-s * 0.5}L${s * 2} 0L${s * 0.5} ${s * 0.5}L0 ${s * 2}L${-s * 0.5} ${s * 0.5}L${-s * 2} 0L${-s * 0.5} ${-s * 0.5}Z`} transform={`translate(${x} ${y}) scale(${0.75 + 0.25 * wave(t, 3, i * 0.17)})`} fill="#ffe9a0" opacity={0.85} />; })}<path d="M430 250A190 190 0 1 0 610 520A160 160 0 0 1 430 250Z" fill="#ffe9a0" /><g fill="#34428f">{[[260, 780, 1], [760, 860, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x + 30 * wave(t, 1)} ${y}) scale(${s})`}><ellipse rx={170} ry={44} /><ellipse cx={-50} cy={-34} rx={74} ry={56} /><ellipse cx={50} cy={-46} rx={90} ry={66} /></g>)}</g></g>;
  const dx = <g><rect width={1920} height={1080} fill="url(#dy)" /><g transform={`translate(440 420) rotate(${30 * t})`}>{Array.from({length: 12}, (_, i) => <path key={i} d="M-26 -236L0 -330L26 -236Z" fill="#ff9d2e" transform={`rotate(${i * 30})`} />)}</g><circle cx={440} cy={420} r={186} fill="#ffb52e" /><circle cx={440} cy={420} r={150} fill="#ffcb52" /><g fill="#fff">{[[260, 780, 1], [760, 860, 0.8]].map(([x, y, s]) => <g key={x} transform={`translate(${x + 30 * wave(t, 1)} ${y}) scale(${s})`}><ellipse rx={170} ry={44} /><ellipse cx={-50} cy={-34} rx={74} ry={56} /><ellipse cx={50} cy={-46} rx={90} ry={66} /></g>)}</g></g>;
  const lv = 1 - 2 * up; // -1 atas, 1 bawah
  return (
    <Svg bg="#1b2360">
      <defs><LG i="nt" s={['#141a4f', '#283488']} v={[0, 0, 1, 1]} /><LG i="dy" s={['#ffe36a', '#ffd23f@0.5', '#ffc02e']} v={[0, 0, 1, 1]} /><LG i="pl" s={['#ffffff', '#e4e2ea']} v={[0, 0, 1, 1]} /><LG i="sl" s={['#8d8a99', '#d5d3dd']} /><LG i="tg" s={['#ffffff', '#c9c6d3']} /><clipPath id="a"><circle cx={X} cy={Y} r={Math.max(0.1, day ? r1 : r2)} /></clipPath><RG i="ss" s={['#ffffff', '#9a97a8']} c={[0.35, 0.3, 0.8]} /></defs>
      {day ? nx : dx}<g clipPath="url(#a)">{day ? dx : nx}</g>{((day && r1 < 1890) || (!day && r2 > 1 && r2 < 1890)) && <circle cx={X} cy={Y} r={day ? r1 : r2} fill="none" stroke={day ? '#fff6cf' : '#5b6ae0'} strokeWidth={26} />}
      <rect x={X - 200} y={Y - 300} width={400} height={600} rx={52} fill="#0b0f33" opacity={0.32} transform="translate(26 34)" /><rect x={X - 200} y={Y - 300} width={400} height={600} rx={52} fill="url(#pl)" /><rect x={X - 186} y={Y - 286} width={372} height={572} rx={42} fill="none" stroke="#fff" strokeWidth={6} />
      {[-232, 232].map((y) => <g key={y} transform={`translate(${X} ${Y + y}) rotate(${y > 0 ? 30 : -20})`}><circle r={24} fill="url(#ss)" /><path d="M-16 0H16" stroke="#6a677a" strokeWidth={6} /></g>)}
      <rect x={X - 62} y={Y - 130} width={124} height={260} rx={30} fill="url(#sl)" /><rect x={X - 48} y={Y - 116} width={96} height={232} rx={22} fill={mix('#3b3a4c', '#7a5a1a', up)} />
      <path d={`M${X - 34} ${Y}L${X - 46} ${Y + lv * 128}Q${X - 46} ${Y + lv * 156} ${X} ${Y + lv * 158}T${X + 46} ${Y + lv * 128}L${X + 34} ${Y}Z`} fill="#0b0f33" opacity={0.3} transform="translate(12 18)" /><path d={`M${X - 34} ${Y}L${X - 46} ${Y + lv * 128}Q${X - 46} ${Y + lv * 156} ${X} ${Y + lv * 158}T${X + 46} ${Y + lv * 128}L${X + 34} ${Y}Z`} fill="url(#tg)" stroke="#a5a2b3" strokeWidth={3} /><ellipse cx={X} cy={Y + lv * 128} rx={44} ry={Math.max(6, 24 * Math.abs(lv))} fill="#fff" /><ellipse cx={X} cy={Y} rx={36} ry={12} fill="#8d8a99" />
      {Array.from({length: 8}, (_, i) => { const k = Math.exp(-(((t - 0.16) / 0.035) ** 2)) + Math.exp(-(((t - 0.66) / 0.035) ** 2)), a = (i * Math.PI) / 4 + 0.39; return <path key={i} d={`M${X + 330 * Math.cos(a)} ${Y + 380 * Math.sin(a)}L${X + 390 * Math.cos(a)} ${Y + 440 * Math.sin(a)}`} stroke={day ? '#ff9d2e' : '#ffe9a0'} strokeWidth={14} strokeLinecap="round" opacity={Math.min(1, k)} />; })}
    </Svg>
  );
};
