/* 音は Web Audio で合成する。クリック処理の中からだけ呼ぶ */
import type { Motion } from "./vending";

function tone(
  ctx: AudioContext,
  type: OscillatorType,
  from: number,
  to: number,
  start: number,
  length: number,
  volume: number,
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + length);
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + length + 0.02);
}

function noise(
  ctx: AudioContext,
  start: number,
  length: number,
  cutoff: number,
  volume: number,
): void {
  const size = Math.max(1, Math.floor(ctx.sampleRate * length));
  const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < size; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / size);
  }
  const source = ctx.createBufferSource();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  source.buffer = buffer;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(cutoff, start);
  gain.gain.setValueAtTime(volume, start);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  source.start(start);
}

export function playBeep(ctx: AudioContext): void {
  tone(ctx, "triangle", 1320, 1300, ctx.currentTime + 0.01, 0.08, 0.12);
}

export function playMotion(ctx: AudioContext, motion: Motion, delay: number): void {
  const at = ctx.currentTime + delay;
  if (motion === "float") {
    tone(ctx, "sine", 300, 900, at, 0.42, 0.12);
    tone(ctx, "sine", 450, 1350, at + 0.05, 0.4, 0.05);
    return;
  }
  if (motion === "flip") {
    noise(ctx, at, 0.1, 500, 0.35);
    tone(ctx, "triangle", 420, 880, at + 0.1, 0.08, 0.12);
    tone(ctx, "triangle", 880, 420, at + 0.19, 0.09, 0.12);
    return;
  }
  if (motion === "note") {
    noise(ctx, at, 0.05, 3200, 0.16);
    noise(ctx, at + 0.08, 0.04, 2600, 0.1);
    return;
  }
  tone(ctx, "sine", 135, 48, at, 0.2, 0.4);
  noise(ctx, at, 0.13, 700, 0.45);
  noise(ctx, at + 0.13, 0.07, 480, 0.2);
}
