import { useEffect, useRef, useState } from "react";
import { Heart, Music2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

// The recording is deliberately unset until the owner supplies it.
export const PERSONAL_SONG_SRC: string | null = null;

export function usePersonalSong(src: string | null) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const pending = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [needsTap, setNeedsTap] = useState(false);
  useEffect(() => {
    if (!src) return;
    const element = new Audio(src);
    element.preload = "none";
    audio.current = element;
    const sync = () => { setTime(element.currentTime); setDuration(Number.isFinite(element.duration) ? element.duration : 0); };
    const onPlay = () => { setPlaying(true); setNeedsTap(false); };
    const onPause = () => setPlaying(false);
    const onError = () => { setPlaying(false); setNeedsTap(true); };
    element.addEventListener("timeupdate", sync);
    element.addEventListener("loadedmetadata", sync);
    element.addEventListener("play", onPlay);
    element.addEventListener("pause", onPause);
    element.addEventListener("ended", onPause);
    element.addEventListener("error", onError);
    return () => {
      element.removeEventListener("timeupdate", sync); element.removeEventListener("loadedmetadata", sync);
      element.removeEventListener("play", onPlay); element.removeEventListener("pause", onPause);
      element.removeEventListener("ended", onPause); element.removeEventListener("error", onError);
      audio.current = null; pending.current = false; element.pause(); element.removeAttribute("src"); element.load();
    };
  }, [src]);
  async function toggle() {
    const element = audio.current;
    if (!element || pending.current) return;
    if (!element.paused) { element.pause(); return; }
    pending.current = true;
    try { await element.play(); }
    catch { setPlaying(false); setNeedsTap(true); }
    finally { pending.current = false; }
  }
  function seek(value: number) {
    if (!audio.current || duration <= 0) return;
    audio.current.currentTime = Math.min(duration, Math.max(0, value)); setTime(audio.current.currentTime);
  }
  return { available: !!src, playing, time, duration, needsTap, toggle, seek };
}
export type PersonalSong = ReturnType<typeof usePersonalSong>;
const timestamp = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export function SongPlayer({ song }: { song: PersonalSong }) {
  return <div className={`personal-song-card ${song.playing ? "song-playing" : ""}`}>
    <span className="song-eyebrow"><Music2 size={13}/> A LITTLE SONG JUST FOR YOU <Heart size={12}/></span>
    <div className="song-main">
      <Button variant="romantic" size="icon" className={`song-play ${song.needsTap ? "needs-tap" : ""}`} disabled={!song.available} aria-label={song.playing ? "Pause personal song" : "Play personal song"} aria-pressed={song.playing} title={!song.available ? "Waiting for your personal recording" : "Tap to listen anytime"} onClick={() => void song.toggle()}>{song.playing ? <Pause/> : <Play/>}</Button>
      <div className="song-copy"><p>Press play... I sang this just for you</p><span>{!song.available ? "Your personal recording is coming soon" : song.needsTap ? "Tap play to listen, whenever you’re ready" : "A little melody. A whole lot of heart."}</span></div>
      <span className="song-wave" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <i key={i}/>)}</span>
    </div>
    <div className="song-progress"><span>{timestamp(song.time)}</span><input type="range" min="0" max={song.duration || 1} step="0.1" value={song.time} disabled={!song.available || !song.duration} onChange={event => song.seek(Number(event.target.value))} aria-label="Song progress"/><span>{timestamp(song.duration)}</span></div>
  </div>;
}