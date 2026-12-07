import { useState } from "react";
import { Heart, Ear, Infinity, RotateCw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const promises = [
  { icon: Ear, title: "A heart that listens", text: "To always listen with my whole heart and never let silly things come between us." },
  { icon: Sparkles, title: "More of your smile", text: "Your smile is my favorite thing in this world—I will always put in the effort to protect it." },
  { icon: Infinity, title: "You, always first", text: "No matter how busy life gets, you will always be my top priority." },
];

export function Promises() {
  const [flipped, setFlipped] = useState<number[]>([]);
  return <div className="promises-grid">{promises.map((promise, i) => {
    const Icon = promise.icon; const isFlipped = flipped.includes(i);
    return <Button key={promise.title} variant="promise" className={`flip-card ${isFlipped ? "is-flipped" : ""}`} aria-label={`Promise #${i + 1}: ${isFlipped ? "show front" : "reveal promise"}`} aria-pressed={isFlipped} onClick={() => setFlipped(previous => previous.includes(i) ? previous.filter(n => n !== i) : [...previous, i])}>
      <span className="flip-inner">
        <span className="flip-front"><span className="promise-number">PROMISE 0{i + 1}</span><span className="promise-icon"><Icon/></span><span className="promise-title">{promise.title}</span><span className="flip-hint"><RotateCw/> a little promise, just for you</span></span>
        <span className="flip-back"><Heart/><span>{promise.text}</span><span className="promise-signature">pinky promise.</span></span>
      </span>
    </Button>;
  })}</div>;
}