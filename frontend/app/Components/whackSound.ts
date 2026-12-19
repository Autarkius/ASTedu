/**
 * The sounds of «ادي فوزي على دماغه»: a soft bonk and a meow when he is hit, a
 * short pop when he shows up, a dull tap when the ground is hit instead.
 *
 * Everything is made here with the Web Audio API except the meow, which is the
 * cat's own recording already used elsewhere on the site. The context is built
 * on the first press, inside the user gesture, which is what unlocks audio on
 * mobile Safari.
 */

const MEOW = "/meow.mp3";

type Tone = {
  from: number;
  to: number;
  seconds: number;
  type: OscillatorType;
  volume: number;
};

export type Sfx = {
  unlock: () => void;
  bonk: () => void;
  pop: () => void;
  tap: () => void;
  end: () => void;
  setMuted: (muted: boolean) => void;
  dispose: () => void;
};

export function createSfx(): Sfx {
  let context: AudioContext | null = null;
  let meow: HTMLAudioElement | null = null;
  let muted = false;

  function audio(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!context) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      try {
        context = new Ctor();
      } catch {
        return null;
      }
    }
    if (context.state === "suspended") void context.resume();
    return context;
  }

  function play(tone: Tone) {
    if (muted) return;
    const ctx = audio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = tone.type;
    osc.frequency.setValueAtTime(tone.from, now);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(30, tone.to),
      now + tone.seconds,
    );
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(tone.volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + tone.seconds);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + tone.seconds + 0.02);
  }

  return {
    unlock() {
      audio();
      if (!meow) {
        meow = new Audio(MEOW);
        meow.preload = "auto";
        meow.volume = 0.4;
      }
    },
    bonk() {
      play({ from: 320, to: 92, seconds: 0.17, type: "triangle", volume: 0.22 });
      play({ from: 170, to: 60, seconds: 0.22, type: "sine", volume: 0.16 });
      if (muted) return;
      const sound = meow;
      if (!sound) return;
      try {
        sound.currentTime = 0;
        const played = sound.play();
        if (played && typeof played.catch === "function") played.catch(() => {});
      } catch {
        /* The browser refused it; the bonk still played. */
      }
    },
    pop() {
      play({ from: 520, to: 760, seconds: 0.06, type: "sine", volume: 0.05 });
    },
    tap() {
      play({ from: 190, to: 120, seconds: 0.09, type: "sine", volume: 0.06 });
    },
    end() {
      play({ from: 420, to: 180, seconds: 0.3, type: "triangle", volume: 0.14 });
    },
    setMuted(next: boolean) {
      muted = next;
      if (muted && meow) {
        meow.pause();
        meow.currentTime = 0;
      }
    },
    dispose() {
      if (context) {
        void context.close().catch(() => {});
        context = null;
      }
      if (meow) {
        meow.pause();
        meow = null;
      }
    },
  };
}
