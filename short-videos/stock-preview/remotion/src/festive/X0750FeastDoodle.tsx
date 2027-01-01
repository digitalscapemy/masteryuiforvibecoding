import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';
import {f1, Fibre, Grain, ring, Svg} from './k13';
/** 12 ikon garis tangan; jubin 6x4 sel (320) menatal satu jubin setiap kitaran */
const IC: string[] = [
  'M-90 -10H90C86 50 50 80 0 80S-86 50 -90 -10ZM-46 82H46M-60 -12C-50 -50 -20 -46 -14 -22C-4 -62 36 -56 40 -20C56 -40 76 -26 70 -10M20 -60L96 -100M34 -50L106 -84',
  'M-90 30C-84 -40 -30 -64 0 -64S84 -40 90 30C50 56 -50 56 -90 30ZM-66 -18Q-50 4 -54 24M-34 -46Q-22 -20 -28 8M0 -62Q6 -30 0 4M34 -46Q32 -20 28 8M66 -18Q56 4 54 24',
  'M-100 0C-60 -60 30 -60 70 0C30 60 -60 60 -100 0ZM70 0L112 -40V40ZM-68 -8A7 7 0 1 0 -67 -8M-40 -34Q-22 0 -40 34M-8 -26q16 12 0 26q16 12 0 26M26 -22q14 10 0 22q14 10 0 22',
  'M-60 -20C-70 60 -40 76 0 76S70 60 60 -20ZM-52 -24C-40 -56 40 -56 52 -24M0 -50V-66M-8 -66H8M60 0C90 -10 92 -36 108 -42M-60 -8C-112 -24 -112 56 -54 48M-26 14Q0 -6 26 14T-26 40',
  'M-80 50C-96 -20 -50 -60 0 -60S96 -20 80 50ZM0 -60C-8 -30 -40 -20 -50 10M0 -60C8 -30 40 -20 50 10M0 -60V4M-14 -62Q0 -84 14 -62',
  'M0 100V-104M0 62A30 27 0 1 0 1 62M0 8A30 27 0 1 0 1 8M0 -46A30 27 0 1 0 1 -46M-14 24Q-20 34 -14 44M-14 -30Q-20 -20 -14 -10M-14 -84Q-20 -74 -14 -64',
  'M0 74C-60 74 -76 30 -70 -4C-62 -44 -24 -50 0 -40C24 -50 62 -44 70 -4C76 30 60 74 0 74ZM0 -40C0 -60 8 -72 20 -80M14 -62C34 -90 66 -84 74 -66C54 -50 30 -50 14 -62M-40 0Q-46 20 -38 38',
  'M-84 -34H84V60H-84ZM-84 -34L-60 -62H108L84 -34M108 -62V32L84 60M-84 -2H84M-84 28H84M84 -2L108 -30M84 28L108 0',
  'M-70 60L40 -90M-46 74L66 -74M-84 20H-30M-90 92C-40 70 40 100 96 74',
  'M-100 -20H100M-92 -20V40H92V-20M-92 10H92M-76 -20C-70 -60 -30 -60 -26 -20M-26 -20C-20 -66 24 -66 28 -20M28 -20C34 -58 72 -58 76 -20M-20 -84q12 -16 0 -32M14 -84q12 -16 0 -32',
  'M0 -80L84 -20L52 74H-52L-84 -20ZM0 -40L42 -10L26 38H-26L-42 -10ZM0 -80V-40M84 -20L42 -10M52 74L26 38M-52 74L-26 38M-84 -20L-42 -10',
  'M-86 70C-60 20 -30 -10 -60 -70M-86 70C-20 60 40 20 84 -50C50 -60 10 -70 -60 -70M-50 40Q-10 20 10 -6M-44 -40A8 8 0 1 0 -43 -40M0 -30A8 8 0 1 0 1 -30M-26 4A8 8 0 1 0 -25 4'];
const FI = ['M-90 -10H90C86 50 50 80 0 80S-86 50 -90 -10Z', IC[1].split('ZM')[0] + 'Z', 'M-100 0C-60 -60 30 -60 70 0C30 60 -60 60 -100 0Z', 'M-60 -20C-70 60 -40 76 0 76S70 60 60 -20Z', 'M-80 50C-96 -20 -50 -60 0 -60S96 -20 80 50Z', 'M0 62A30 27 0 1 0 1 62ZM0 8A30 27 0 1 0 1 8ZM0 -46A30 27 0 1 0 1 -46Z', IC[6].split('ZM')[0] + 'Z', 'M-84 -34H84V60H-84Z', '', 'M-92 -20V40H92V-20Z', 'M0 -80L84 -20L52 74H-52L-84 -20Z', IC[11].split('M-50 40')[0] + 'Z'];
const C = 320, NX = 6, NY = 4;
export const X0750FeastDoodle: React.FC = () => { const t = useT(); return (<AbsoluteFill style={{background: '#c9222b'}}><Svg><rect width={W} height={H} fill="#c9222b" />
  <g transform={`translate(${f1(-C * NX * t + 100)} ${f1(-C * NY * t + 60)})`}>{ring(8).flatMap((j) => ring(13).map((i) => { const k = ((i % NX) * 5 + (j % NY) * 7 + Math.floor((i % NX) / 3)) % 12, x = i * C + (j % 2) * (C / 2), y = j * C, sx = x - C * NX * t + 100, sy = y - C * NY * t + 60; if (sx < -200 || sx > W + 200 || sy < -200 || sy > H + 200) return null; const p = ((i % NX) * 0.37 + (j % NY) * 0.21) % 1, b = Math.abs(wave(t, 5, p)), red = ((i % NX) + (j % NY)) % 3 === 0; return <g key={`${i}-${j}`} transform={`translate(${x} ${y})`}>
    <g transform={`translate(0 ${f1(-20 * b)}) rotate(${f1(11 * wave(t, 5, p + 0.1))}) scale(${f1(1 + 0.03 * b)} ${(0.94 + 0.1 * b).toFixed(3)})`} strokeLinecap="round" strokeLinejoin="round"><path d={FI[k]} fill={red ? '#fff3dc' : '#e5414a'} transform="translate(7 8)" /><path d={IC[k]} fill="none" stroke={red ? '#8e0f1a' : '#fff3dc'} strokeWidth={9} /></g>
    <g transform={`translate(${C / 2} ${C / 2 - 160 + 160 * 0}) rotate(${f1(90 * t * ((i + j) % 2 ? 1 : -1))})`} stroke="#ffb9a0" strokeWidth={7} strokeLinecap="round">{(i + j) % 2 ? <path d="M-18 0H18M0 -18V18" /> : <circle r={11} fill="none" />}</g><path d="M-22 0q11 -16 22 0t22 0" transform={`translate(${C / 2} ${C / 2 - 20})`} stroke="#ffb9a0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>; }))}</g></Svg><Fibre o={0.1} /><Grain o={0.1} /></AbsoluteFill>); };
