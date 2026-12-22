type SoundCue = "cop-move" | "robber-move" | "win" | "draw" | "reset";

let sharedContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!sharedContext) {
    sharedContext = new AudioCtx();
  }
  if (sharedContext.state === "suspended") {
    void sharedContext.resume().catch(() => undefined);
  }
  return sharedContext;
}

function playTone(
  ctx: AudioContext,
  frequency: number,
  startOffset: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = "sine"
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(cue: SoundCue, enabled: boolean): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (cue) {
      case "cop-move":
        playTone(ctx, 520, 0, 0.08, 0.05, "triangle");
        break;
      case "robber-move":
        playTone(ctx, 370, 0, 0.09, 0.05, "triangle");
        break;
      case "win":
        playTone(ctx, 523.25, 0, 0.12, 0.06, "triangle");
        playTone(ctx, 659.25, 0.09, 0.14, 0.06, "triangle");
        playTone(ctx, 783.99, 0.18, 0.22, 0.06, "triangle");
        break;
      case "draw":
        playTone(ctx, 392, 0, 0.11, 0.045, "sine");
        playTone(ctx, 349.23, 0.1, 0.18, 0.045, "sine");
        break;
      case "reset":
        playTone(ctx, 440, 0, 0.06, 0.035, "sine");
        break;
    }
  } catch {
    // Audio feedback is optional; never disrupt gameplay.
  }
}
