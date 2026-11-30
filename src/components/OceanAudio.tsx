import React, { useEffect, useRef } from 'react';

interface OceanAudioProps {
  isActive: boolean; // Should start when main app is shown and loading is complete
  volume?: number;
  // Checked when a click would start blocked audio, so the click that turns
  // the sound off doesn't start it.
  canPlay?: () => boolean;
  /** Fetch the waves ahead of time (once the island is showing), so the
   * first press of the sound button starts them straight away */
  preload?: boolean;
}

const FADE_IN_MS = 600;
const FADE_OUT_MS = 300;
const STEP_MS = 30;

// iPhone and iPad Safari ignore audio.volume (it always reads back 1), so a
// fade there would just be a delay at full volume: start and stop at once.
const canSetVolume = (() => {
  if (typeof Audio === 'undefined') return false;
  const probe = new Audio();
  probe.volume = 0.5;
  return probe.volume === 0.5;
})();

export default function OceanAudio({
  isActive,
  volume = 0.2,
  canPlay,
  preload = false,
}: OceanAudioProps): React.JSX.Element | null {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<number | null>(null);

  const stopFade = () => {
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    fadeRef.current = null;
  };

  // Ramp the volume to `target` from where it is now; pause at 0
  const fadeTo = (target: number, duration: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    stopFade();
    if (!canSetVolume) {
      if (target === 0) audio.pause();
      return;
    }
    const start = audio.volume;
    const steps = Math.max(1, Math.round(duration / STEP_MS));
    let step = 0;
    fadeRef.current = window.setInterval(() => {
      step++;
      audio.volume = start + ((target - start) * step) / steps;
      if (step >= steps) {
        stopFade();
        if (target === 0) audio.pause();
      }
    }, STEP_MS);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isActive) {
      if (!audio.paused) fadeTo(0, FADE_OUT_MS);
      return;
    }

    const start = () => {
      if (canSetVolume && audio.paused) audio.volume = 0;
      return audio.play().then(() => fadeTo(volume, FADE_IN_MS));
    };

    let cleanup: (() => void) | undefined;
    start().catch(() => {
      // Autoplay blocked (e.g. the sound was left on from a past visit):
      // start on the visitor's first interaction instead
      const onInteract = () => {
        remove();
        if (!canPlay || canPlay()) start().catch(() => {});
      };
      const events = ['click', 'keydown', 'touchstart'] as const;
      const remove = () =>
        events.forEach((e) => document.removeEventListener(e, onInteract));
      events.forEach((e) => document.addEventListener(e, onInteract));
      cleanup = remove;
    });
    return () => cleanup?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, volume]);

  // Download the waves in the background once asked to, a few seconds
  // later so it never competes with the island's own models
  useEffect(() => {
    if (!preload) return;
    const timer = window.setTimeout(() => {
      const audio = audioRef.current;
      // already playing or loading: nothing to do
      if (!audio || !audio.paused || audio.readyState > 0) return;
      audio.preload = 'auto';
      audio.load();
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [preload]);

  // Cleanup on unmount
  useEffect(
    () => () => {
      stopFade();
      audioRef.current?.pause();
    },
    []
  );

  return (
    <audio
      ref={audioRef}
      src='/assets/audio/sound_ocean.mp3'
      loop
      // Not downloaded with the page (~900 KB); see `preload`
      preload='none'
      style={{ display: 'none' }}
    />
  );
}
