import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AmbientHearts() {
  return <div className="ambient-hearts" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} className={`ambient-heart heart-${i % 7}`}>{i % 3 === 0 ? "✧" : "♡"}</span>)}</div>;
}

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const note = useRef(0);
  const stop = () => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    if (audio.current) void audio.current.close();
    audio.current = null;
  };
  useEffect(() => () => stop(), []);
  async function toggle() {
    if (playing) { stop(); setPlaying(false); return; }
    try {
      const context = new AudioContext();
      audio.current = context;
      await context.resume();
      const notes = [261.63, 329.63, 392, 523.25, 440, 392, 329.63, 293.66, 261.63, 349.23, 440, 523.25, 493.88, 392, 329.63, 293.66];
      const play = () => {
        const frequency = notes[note.current % notes.length];
        if (!frequency) return;
        note.current += 1;
        for (const [harmonic, volume] of [[1, .065], [2, .018], [3, .006]]) {
          if (!harmonic || !volume) continue;
          const oscillator = context.createOscillator(); const gain = context.createGain();
          oscillator.type = "sine"; oscillator.frequency.value = frequency * harmonic;
          gain.gain.setValueAtTime(0, context.currentTime);
          gain.gain.linearRampToValueAtTime(volume, context.currentTime + .015);
          gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + 2.5);
          oscillator.connect(gain); gain.connect(context.destination);
          oscillator.start(); oscillator.stop(context.currentTime + 2.6);
        }
      };
      play(); timer.current = setInterval(play, 680); setPlaying(true);
    } catch { stop(); setPlaying(false); }
  }
  return <Button variant="glass" size="icon" className="music-toggle" onClick={() => void toggle()} aria-label={playing ? "Pause music" : "Play soft piano"} aria-pressed={playing} title={playing ? "Pause music" : "Play soft piano"}>{playing ? <Music2/> : <VolumeX/>}</Button>;
}