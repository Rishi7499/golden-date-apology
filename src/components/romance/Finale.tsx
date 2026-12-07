import { useEffect, useRef } from "react";
import { Heart, Infinity, RotateCcw, Camera, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";

function Confetti() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.width = window.innerWidth; element.height = window.innerHeight;
    const styles = getComputedStyle(element);
    const colors = [styles.getPropertyValue("--primary"), styles.getPropertyValue("--gold"), styles.getPropertyValue("--foreground")];
    const particles = Array.from({length: 100}, () => ({x: element.width / 2, y: element.height / 3, vx: (Math.random() - .5) * 18, vy: -Math.random() * 15 - 3, size: Math.random() * 9 + 5, angle: Math.random() * Math.PI, color: colors[Math.floor(Math.random() * colors.length)] ?? colors[0] ?? ""}));
    let frame = 0; let animation = 0;
    const draw = () => {
      context.clearRect(0, 0, element.width, element.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += .13; p.vx *= .993; p.angle += .02;
        context.save(); context.translate(p.x, p.y); context.rotate(p.angle); context.fillStyle = p.color;
        context.globalAlpha = Math.min(1, (300 - frame) / 70);
        context.beginPath(); context.moveTo(0, p.size / 3); context.bezierCurveTo(-p.size, -p.size / 2, -p.size / 2, -p.size, 0, -p.size / 3); context.bezierCurveTo(p.size / 2, -p.size, p.size, -p.size / 2, 0, p.size / 3); context.fill(); context.restore();
      });
      frame += 1; if (frame < 300) animation = requestAnimationFrame(draw);
    };
    draw(); return () => cancelAnimationFrame(animation);
  }, []);
  return <canvas className="confetti-canvas" ref={canvas} aria-hidden="true"/>;
}

export function Finale({ onReplay }: { onReplay: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => { modal.current?.showModal(); }, []);
  return <dialog ref={modal} className="finale-dialog" onCancel={onReplay} aria-labelledby="finale-title">
    <Confetti/>
    <div className="finale-content">
      <Button variant="glass" size="icon" className="close-finale" aria-label="Close celebration and replay" onClick={onReplay}><X/></Button>
      <span className="eyebrow"><Heart size={13}/> LOVE WINS. ALWAYS.</span>
      <h2 id="finale-title">Us, all over again.</h2><p>That’s my favorite happy ending, Cutie.</p>
      <div className="date-ticket">
        <div className="ticket-top"><span><Sparkles size={15}/> A LITTLE SOMETHING FOR YOU</span><Heart size={23}/></div>
        <div className="ticket-main"><span className="ticket-label">OFFICIAL PEACE TREATY VOUCHER</span><h3>The VIP Date Pass</h3><span className="ticket-label">ISSUED TO</span><strong>My Favorite Cutie</strong><span className="ticket-label">REDEEMABLE FOR</span><p>1 Unlimited Treat Date</p><span className="ticket-details">Your Favorite Food + Long Drive + Unlimited Hugs</span></div>
        <div className="ticket-bottom"><span><Infinity size={19}/> Valid Anytime — No Expiration</span><span className="ticket-code">JUST US · 001</span></div>
      </div>
      <span className="screenshot-badge"><Camera size={16}/> Take a Screenshot &amp; Send Me ❤️</span>
      <Button variant="ghost" className="replay-button" onClick={onReplay}><RotateCcw/> Replay Experience</Button>
    </div>
  </dialog>;
}