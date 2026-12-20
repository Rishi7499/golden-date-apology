import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import photo1 from "@/assets/photo1.jpg.asset.json";
import photo2 from "@/assets/photo2.jpg.asset.json";
import photo3 from "@/assets/photo3.jpg.asset.json";
import photo4 from "@/assets/photo4.jpg.asset.json";
import photo5 from "@/assets/photo5.jpg.asset.json";
import photo6 from "@/assets/photo6.jpg.asset.json";

const memories = [
  { photo: photo1, note: "I’m sorry for the moments I didn’t listen properly—you always deserve my full attention." },
  { photo: photo2, note: "I’m sorry for my silly mistakes; losing your smile is the last thing I ever want." },
  { photo: photo3, note: "Every memory with you means so much to me, and I never want to take you for granted." },
  { photo: photo4, note: "I’m sorry for making you upset—even for a minute, you deserve peace and happiness." },
  { photo: photo5, note: "Thank you for being so patient with me. I promise to try harder and be better for you." },
  { photo: photo6, note: "No matter how mad you get, my favourite place will always be right beside you." },
];

export function MemoryGallery() {
  const grid = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const element = grid.current;
    if (!element) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = Array.from(element.children);
    cards.forEach(card => card.classList.add("awaiting-reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.remove("awaiting-reveal"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    cards.forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);
  const current = active === null ? null : memories[active];
  const navigate = (direction: number) => setActive(index => index === null ? null : (index + direction + memories.length) % memories.length);
  return <>
    <div className="memories-grid" ref={grid}>
      {memories.map((memory, index) => <div className="memory-reveal" key={memory.photo.asset_id} style={{ "--memory-delay": `${index % 3 * 110}ms`, "--memory-angle": `${[-2, 1.5, -1, 2, -1.5, 1][index]}deg` } as CSSProperties}>
        <button type="button" className="memory-card" onClick={event => { opener.current = event.currentTarget; setActive(index); }} aria-label={`Open memory ${index + 1}`}>
          <span className="memory-photo"><img src={memory.photo.url} alt={`Our cherished memory ${index + 1}`} width={600} height={800} loading="lazy" decoding="async"/><span className="memory-photo-hint">a closer look <Heart size={12}/></span></span>
          <span className="memory-number">MOMENT {String(index + 1).padStart(2, "0")} <Heart size={12}/></span>
          <span className="memory-caption">{memory.note}</span>
        </button>
      </div>)}
    </div>
    <Dialog open={active !== null} onOpenChange={open => { if (!open) setActive(null); }}>
      <DialogContent className="memory-lightbox" onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus(); }} onKeyDown={event => {
        if (event.key === "ArrowRight") { event.preventDefault(); navigate(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); navigate(-1); }
      }}>
        {current && <>
          <DialogTitle className="memory-lightbox-title">A moment I never want to lose</DialogTitle>
          <div className="memory-large-photo" onTouchStart={event => {
            const touch = event.touches[0]; if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
          }} onTouchEnd={event => {
            const touch = event.changedTouches[0]; const start = touchStart.current; touchStart.current = null;
            if (touch && start && Math.abs(touch.clientX - start.x) > 50 && Math.abs(touch.clientX - start.x) > Math.abs(touch.clientY - start.y)) navigate(touch.clientX < start.x ? 1 : -1);
          }}>
            <img src={current.photo.url} alt={`Our cherished memory ${(active ?? 0) + 1}`} width={900} height={1200}/>
          </div>
          <DialogDescription className="memory-full-note">{current.note}</DialogDescription>
          <div className="memory-navigation">
            <Button variant="glass" size="icon" aria-label="Previous memory" onClick={() => navigate(-1)}><ChevronLeft/></Button>
            <span aria-live="polite">{(active ?? 0) + 1} / 6 <Heart size={12}/></span>
            <Button variant="glass" size="icon" aria-label="Next memory" onClick={() => navigate(1)}><ChevronRight/></Button>
          </div>
        </>}
      </DialogContent>
    </Dialog>
  </>;
}