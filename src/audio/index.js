// Efeitos sintetizados originais. As trilhas ambientais seguem sem arquivo aprovado.
export function createAudio(getPreferences) {
  let context;
  let unlocked = false;
  const voices = new Set();

  function stop() {
    for (const oscillator of voices) {
      try { oscillator.stop(); } catch {}
    }
    voices.clear();
  }

  return {
    unlock() { unlocked = true; },
    stop,
    transition(flavor) {
      const preferences = getPreferences();
      if (!preferences.audio || !unlocked || preferences.volume === 0) return;
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        context ??= new Audio();
        context.resume().catch(() => {});
        const now = context.currentTime;
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const soft = flavor.theme === 'ultra';
        oscillator.type = flavor.audio?.wave ?? 'sine';
        oscillator.frequency.setValueAtTime(flavor.audio?.frequency?.[0] ?? (soft ? 330 : 140), now);
        oscillator.frequency.exponentialRampToValueAtTime(flavor.audio?.frequency?.[1] ?? (soft ? 220 : 48), now + .32);
        gain.gain.setValueAtTime(.0001, now);
        gain.gain.exponentialRampToValueAtTime((flavor.audio?.gain ?? (soft ? .07 : .13)) * preferences.volume / 100, now + .04);
        gain.gain.exponentialRampToValueAtTime(.0001, now + .45);
        oscillator.connect(gain).connect(context.destination);
        voices.add(oscillator);
        oscillator.onended = () => { voices.delete(oscillator); oscillator.disconnect(); gain.disconnect(); };
        oscillator.start(now);
        oscillator.stop(now + .46);
      } catch {}
    },
  };
}
