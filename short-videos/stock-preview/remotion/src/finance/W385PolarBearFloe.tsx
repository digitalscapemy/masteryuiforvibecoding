import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Origami bersegi: beruang kutub kertas berdiri atas serpihan ais yang mengecil, cermin air berlipat dan matahari rendah berwarna pic. */
const T: React.FC<{p: string; f: string}> = ({p, f}) => <path d={`M${p}Z`} fill={f} stroke={f} strokeWidth={1.4} strokeLinejoin="round" />;
export const W385PolarBearFloe: React.FC = () => {
  const t = useT(), y = 9 * wave(t, 2), a = 1.7 * wave(t, 1, 0.1), m = 0.5 - 0.5 * Math.cos(TAU * t), w = 1 - m * 0.3, hd = 7 * wave(t, 1, 0.3), tl = 6 * wave(t, 2);
  const Bear = <g>
    {/* kaki belakang jauh */}<T p="-196 -150L-150 -160L-146 -10L-190 -10" f="#a9bcd6" /><T p="96 -150L140 -140L150 -8L108 -8" f="#a9bcd6" />
    {/* badan */}<T p="-260 -196L-170 -290L-90 -200L-190 -90" f="#d3deee" /><T p="-170 -290L10 -310L-90 -200" f="#ffffff" /><T p="10 -310L120 -286L60 -170L-90 -200" f="#edf2fa" /><T p="-90 -200L60 -170L40 -92L-100 -86" f="#cbd8ea" /><T p="-190 -90L-90 -200L-100 -86" f="#b6c6de" /><T p="120 -286L190 -236L160 -120L60 -170" f="#f8fafe" /><T p="60 -170L160 -120L40 -92" f="#bccbe2" />
    {/* kaki depan dekat */}<T p="-226 -140L-150 -120L-164 0L-228 0" f="#e6edf7" /><T p="-150 -120L-120 -90L-136 0L-164 0" f="#c4d2e6" /><T p="66 -130L130 -120L124 0L62 0" f="#edf2fa" /><T p="130 -120L156 -100L146 0L124 0" f="#c4d2e6" /><T p="-228 0L-136 0L-142 -16L-232 -14" f="#9fb3d0" /><T p="62 0L156 0L148 -16L58 -14" f="#9fb3d0" />
    <g transform={`rotate(${tl} -256 -196)`}><T p="-250 -210L-290 -190L-252 -172" f="#ffffff" /></g>
    {/* kepala */}<g transform={`rotate(${hd} 150 -240)`}><T p="110 -292L196 -340L210 -220L140 -190" f="#dfe8f4" /><T p="196 -340L268 -326L250 -240L210 -220" f="#ffffff" /><T p="268 -326L342 -268L330 -236L250 -240" f="#edf2fa" /><T p="250 -240L330 -236L280 -210L210 -220" f="#b6c6de" /><T p="342 -268L356 -252L330 -236" f="#26324a" /><T p="190 -338L196 -374L226 -336" f="#c4d2e6" /><T p="226 -336L244 -366L258 -328" f="#ffffff" /><path d="M264 -292L280 -286L268 -278Z" fill="#26324a" /></g></g>;
  const Floe = <g><T p={`${-430 * w} 0L${-250 * w} -30L0 -14L-60 44`} f="#ffffff" /><T p={`0 -14L${260 * w} -34L${440 * w} 4L120 40L-60 44`} f="#e4eefa" /><T p={`${-430 * w} 0L-60 44L${-190 * w} 104L${-340 * w} 74`} f="#a9d0ea" /><T p={`-60 44L120 40L${80 * w} 126L${-190 * w} 104`} f="#7fb6dc" /><T p={`120 40L${440 * w} 4L${330 * w} 82L${80 * w} 126`} f="#5a96c6" /></g>;
  return (
    <AbsoluteFill style={{background: '#f7c4a8'}}><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="s385" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fb3d9" /><stop offset=".55" stopColor="#f6cdb8" /><stop offset="1" stopColor="#ffd9b0" /></linearGradient><linearGradient id="w385" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8b3a6" /><stop offset=".3" stopColor="#6f9cc8" /><stop offset="1" stopColor="#1e4474" /></linearGradient></defs>
      <rect width={W} height={720} fill="url(#s385)" /><T p="560 420L650 380L730 430L740 530L660 590L560 570L510 490" f="#ff9a72" /><T p="560 420L650 380L640 480L510 490" f="#ffb48c" /><T p="640 480L740 530L660 590L560 570L510 490" f="#f58562" />
      {[[140, 180], [900, 120], [1500, 230]].map(([x0, y0], i) => { const x = ((x0 / 1920 + t) % 1) * (W + 500) - 250; return <g key={i} transform={`translate(${x} ${y0})`}><T p="0 0L80 -44L130 0" f="#ffffff" /><T p="80 -44L190 -30L130 0" f="#e6edf7" /><T p="130 0L190 -30L250 0" f="#f8fafe" /></g>; })}
      {/* gunung ais jauh berlipat */}{[[0, 200], [330, 150], [980, 170], [1330, 240], [1680, 180]].map(([x, h], i) => <g key={i} transform={`translate(${x} 720)`}><T p={`-120 0L${20} ${-h}L60 0`} f="#d9e6f3" /><T p={`20 ${-h}L${200} 0L60 0`} f="#9fbddb" /><T p={`20 ${-h}L60 ${-h * 0.5}L60 0L-10 0`} f="#c1d5ea" /></g>)}
      <rect y={716} width={W} height={364} fill="url(#w385)" />
      {/* pantulan matahari berlipat */}{[0, 1, 2, 3, 4, 5].map((i) => { const q = 80 - i * 9, s = 14 * wave(t, 2, i * 0.17); return <T key={i} p={`${625 - q + s} ${746 + i * 50}L${625 + s} ${734 + i * 50}L${625 + q + s} ${746 + i * 50}L${625 + s} ${758 + i * 50}`} f="#ffb48c" />; })}
      {/* gelombang kertas */}
      {[0, 1, 2, 3].map((k) => { const yy = 800 + k * 82, d = (k % 2 ? 1 : -1) * t * 240; return <g key={k} opacity={0.5 + k * 0.12}>{Array.from({length: 11}, (_, i) => { const x = -300 + i * 240 + (((d % 240) + 240) % 240) - (k * 60), h = 17 + 6 * wave(t, 2, i * 0.13 + k * 0.2); return <g key={i}><T p={`${x} ${yy}L${x + 120} ${yy - h}L${x + 130} ${yy + h * 0.7}`} f={['#8fb6da', '#5f90c0', '#3d6ea4', '#2a5486'][k]} /><T p={`${x + 120} ${yy - h}L${x + 240} ${yy}L${x + 130} ${yy + h * 0.7}`} f={['#7aa5cd', '#4c7db0', '#305f94', '#214878'][k]} /></g>; })}</g>; })}
      {/* cermin air */}<g transform={`translate(1290 ${884 - y}) rotate(${-a}) scale(1 -.56)`} opacity={0.24}>{Bear}</g>
      <g transform={`translate(1290 ${806 + y}) rotate(${a})`}>{Floe}<g transform="translate(-20 14)">{Bear}</g></g>
      {/* cebisan ais tercerai */}{[[-1, 0], [1, 0.25], [-1, 0.5], [1, 0.75]].map(([s, p], i) => { const q = (t + p) % 1, x = 1290 + s * (330 + q * 420), yy = 850 + i * 22 + 7 * wave(t, 2, p), k = Math.min(1, q * 6, (1 - q) * 4); return <g key={i} transform={`translate(${x} ${yy}) rotate(${q * 40 * s}) scale(${k * (0.8 + i * 0.1)})`}><T p="-50 0L-10 -20L10 12" f="#ffffff" /><T p="-10 -20L52 -4L10 12" f="#d9e6f3" /><T p="-50 0L10 12L-14 30" f="#8fc0e2" /><T p="10 12L52 -4L-14 30" f="#5a96c6" /></g>; })}
    </svg></AbsoluteFill>
  );
};
