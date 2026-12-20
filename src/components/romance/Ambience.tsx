import { Music2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PersonalSong } from "./SongPlayer";

export function AmbientHearts() {
  return <div className="ambient-hearts" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} className={`ambient-heart heart-${i % 7}`}>{i % 3 === 0 ? "\u2726" : "\u2661"}</span>)}</div>;
}

export function MusicToggle({ song }: { song: PersonalSong }) {
  return <Button variant="glass" size="icon" className="music-toggle" disabled={!song.available} onClick={() => void song.toggle()} aria-label={song.playing ? "Pause music" : "Play music"} aria-pressed={song.playing} title={!song.available ? "Waiting for your personal recording" : song.playing ? "Pause music" : "Tap to play your personal song"}>{song.playing ? <Music2/> : <VolumeX/>}</Button>;
}
