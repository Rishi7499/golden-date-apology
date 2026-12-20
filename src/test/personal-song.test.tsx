import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MusicToggle } from "@/components/romance/Ambience";
import { SongPlayer, usePersonalSong } from "@/components/romance/SongPlayer";

function Harness({ src = "/test-song.mp3" }: { src?: string | null }) {
  const song = usePersonalSong(src);
  return <><MusicToggle song={song}/><SongPlayer song={song}/></>;
}
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
function mockAudio(reject = false) {
  const element = document.createElement("audio");
  let paused = true;
  Object.defineProperty(element, "paused", { get: () => paused });
  Object.defineProperty(element, "duration", { value: 120 });
  const play = vi.spyOn(element, "play").mockImplementation(async () => {
    if (reject) throw new Error("Gesture required");
    paused = false; element.dispatchEvent(new Event("play"));
  });
  const pause = vi.spyOn(element, "pause").mockImplementation(() => { paused = true; element.dispatchEvent(new Event("pause")); });
  vi.spyOn(element, "load").mockImplementation(() => {});
  vi.stubGlobal("Audio", class { constructor() { return element; } });
  return { element, play, pause };
}
describe("shared personal song", () => {
  it("starts only on a tap and synchronizes both controls, progress and cleanup", async () => {
    const { element, play, pause } = mockAudio();
    const { unmount } = render(<Harness/>);
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Play personal song" }));
    await waitFor(() => expect(screen.getByRole("button", { name: "Pause music" })).toHaveAttribute("aria-pressed", "true"));
    fireEvent.loadedMetadata(element);
    fireEvent.change(screen.getByRole("slider", { name: "Song progress" }), { target: { value: "30" } });
    expect(element.currentTime).toBe(30);
    fireEvent.click(screen.getByRole("button", { name: "Pause music" }));
    expect(screen.getByRole("button", { name: "Play personal song" })).toHaveAttribute("aria-pressed", "false");
    unmount(); expect(pause).toHaveBeenCalledTimes(2);
  });
  it("handles playback restrictions gently without throwing", async () => {
    mockAudio(true); render(<Harness/>);
    fireEvent.click(screen.getByRole("button", { name: "Play personal song" }));
    await waitFor(() => expect(screen.getByText("Tap play to listen, whenever you’re ready")).toBeInTheDocument());
    expect(screen.getByRole("button", { name: "Play music" })).toHaveAttribute("aria-pressed", "false");
  });
  it("does not request a nonexistent recording", () => {
    const audio = vi.fn(); vi.stubGlobal("Audio", audio); render(<Harness src={null}/>);
    expect(audio).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Play personal song" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Play music" })).toBeDisabled();
  });
});