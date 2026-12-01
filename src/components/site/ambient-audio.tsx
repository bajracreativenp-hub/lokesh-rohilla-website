"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SpeakerHigh, SpeakerSlash } from "@phosphor-icons/react/dist/ssr";

const STORAGE_KEY = "lr:bg-music";
const TARGET_VOLUME = 0.055;

// Warm ambient chord cycle: Fmaj9 -> Cmaj9 -> Am11 -> G6add9
const CHORDS: number[][] = [
  [174.61, 220.0, 261.63, 329.63, 392.0],
  [130.81, 196.0, 246.94, 293.66, 329.63],
  [110.0, 164.81, 196.0, 261.63, 293.66],
  [98.0, 146.83, 220.0, 246.94, 329.63],
];

type SynthEngine = {
  ctx: AudioContext;
  master: GainNode;
  oscillators: OscillatorNode[];
  chordTimer: ReturnType<typeof setInterval>;
};

export function AmbientAudio() {
  const [playing, setPlaying] = useState(false);
  const engineRef = useRef<SynthEngine | null>(null);
  const wantedRef = useRef<boolean>(true);

  const ensureEngine = useCallback((): SynthEngine | null => {
    if (engineRef.current) return engineRef.current;
    if (typeof window === "undefined") return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);

    // Warm low-pass filter + subtle LFO breathing
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(430, ctx.currentTime);
    filter.Q.setValueAtTime(0.7, ctx.currentTime);

    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = "sine";
    lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
    lfoGain.gain.setValueAtTime(95, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Gentle ambient echo shimmer
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.36, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.22, ctx.currentTime);
    delay.connect(feedback);
    feedback.connect(delay);

    filter.connect(master);
    filter.connect(delay);
    delay.connect(master);
    master.connect(ctx.destination);

    // 5-voice dual-detuned warm pad
    const voiceOscs: [OscillatorNode, OscillatorNode][] = CHORDS[0].map((freq) => {
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const voiceGain = ctx.createGain();

      oscA.type = "sine";
      oscB.type = "triangle";
      oscA.frequency.setValueAtTime(freq, ctx.currentTime);
      oscB.frequency.setValueAtTime(freq, ctx.currentTime);
      oscA.detune.setValueAtTime(-4, ctx.currentTime);
      oscB.detune.setValueAtTime(4, ctx.currentTime);

      voiceGain.gain.setValueAtTime(0.14, ctx.currentTime);
      oscA.connect(voiceGain);
      oscB.connect(voiceGain);
      voiceGain.connect(filter);

      oscA.start();
      oscB.start();
      return [oscA, oscB];
    });

    let chordIdx = 0;
    const chordTimer = setInterval(() => {
      if (ctx.state !== "running") return;
      chordIdx = (chordIdx + 1) % CHORDS.length;
      const nextChord = CHORDS[chordIdx];
      const now = ctx.currentTime;
      voiceOscs.forEach(([oscA, oscB], idx) => {
        const targetFreq = nextChord[idx];
        oscA.frequency.setTargetAtTime(targetFreq, now, 1.4);
        oscB.frequency.setTargetAtTime(targetFreq, now, 1.4);
      });
    }, 8000);

    const engine: SynthEngine = {
      ctx,
      master,
      oscillators: [lfo, ...voiceOscs.flat()],
      chordTimer,
    };
    engineRef.current = engine;
    return engine;
  }, []);

  const startMusic = useCallback(async (): Promise<boolean> => {
    const engine = ensureEngine();
    if (!engine) return false;
    try {
      if (engine.ctx.state === "suspended") {
        await engine.ctx.resume();
      }
      if (engine.ctx.state !== "running") return false;
      const now = engine.ctx.currentTime;
      engine.master.gain.cancelScheduledValues(now);
      engine.master.gain.setTargetAtTime(TARGET_VOLUME, now, 0.45);
      setPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [ensureEngine]);

  const stopMusic = useCallback(() => {
    const engine = engineRef.current;
    if (engine && engine.ctx.state === "running") {
      const now = engine.ctx.currentTime;
      engine.master.gain.cancelScheduledValues(now);
      engine.master.gain.setTargetAtTime(0.0001, now, 0.25);
      setTimeout(() => {
        if (!wantedRef.current && engine.ctx.state === "running") {
          engine.ctx.suspend().catch(() => {});
        }
      }, 700);
    }
    setPlaying(false);
  }, []);

  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }

    if (saved === "off") {
      wantedRef.current = false;
      return;
    }

    wantedRef.current = true;

    const unlock = async (e: Event) => {
      if (!wantedRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-ambient-toggle]")) return;
      const ok = await startMusic();
      if (ok) {
        window.removeEventListener("pointerdown", unlock);
        window.removeEventListener("keydown", unlock);
      }
    };

    // Attempt gentle start immediately; if browser awaits gesture, unlock on first click/tap
    startMusic().then((started) => {
      if (!started && wantedRef.current) {
        window.addEventListener("pointerdown", unlock, { passive: true });
        window.addEventListener("keydown", unlock, { passive: true });
      }
    });

    const onVisibility = () => {
      const engine = engineRef.current;
      if (!engine) return;
      if (document.visibilityState === "hidden") {
        if (engine.ctx.state === "running") engine.ctx.suspend().catch(() => {});
      } else if (wantedRef.current) {
        startMusic();
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [startMusic]);

  useEffect(() => {
    return () => {
      const engine = engineRef.current;
      if (engine) {
        clearInterval(engine.chordTimer);
        engine.oscillators.forEach((o) => {
          try {
            o.stop();
          } catch {
            // Already stopped
          }
        });
        engine.ctx.close().catch(() => {});
        engineRef.current = null;
      }
    };
  }, []);

  const toggle = async () => {
    if (playing) {
      wantedRef.current = false;
      try {
        window.localStorage.setItem(STORAGE_KEY, "off");
      } catch {}
      stopMusic();
    } else {
      wantedRef.current = true;
      try {
        window.localStorage.setItem(STORAGE_KEY, "on");
      } catch {}
      await startMusic();
    }
  };

  return (
    <button
      type="button"
      data-ambient-toggle=""
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Mute background music" : "Play background music"}
      className="fixed right-4 bottom-4 z-30 inline-flex h-10 cursor-pointer items-center gap-2 rounded-pill border border-hairline-strong bg-canvas/90 px-3.5 text-xs font-bold text-ink shadow-card backdrop-blur-md transition-all duration-200 ease-brand hover:-translate-y-0.5 hover:border-ink sm:right-6 sm:bottom-6"
    >
      {playing ? (
        <SpeakerHigh weight="fill" className="size-4 text-[#3B55E6]" aria-hidden="true" />
      ) : (
        <SpeakerSlash weight="bold" className="size-4 text-ink-muted" aria-hidden="true" />
      )}
      <span>{playing ? "Sound On" : "Sound Off"}</span>
    </button>
  );
}
