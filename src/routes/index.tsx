import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Heart, MoveDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Bear } from "@/components/romance/Bear";
import { AmbientHearts, MusicToggle } from "@/components/romance/Ambience";
import { Promises } from "@/components/romance/Promises";
import { Finale } from "@/components/romance/Finale";
import { MemoryGallery } from "@/components/romance/MemoryGallery";
import { PERSONAL_SONG_SRC, SongPlayer, usePersonalSong } from "@/components/romance/SongPlayer";
import { angerMood, dodgePhrases, forgivenessScale, safeDodge } from "@/lib/romance";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    {title: "For You, Cutie — A Little Sorry, A Whole Lot of Love"},
    {name: "description", content: "A little peace offering for my favorite Cutie. Three heartfelt promises, a whole lot of love, and a date just for us."},
    {property: "og:title", content: "For You, Cutie — A Little Peace Offering"},
    {property: "og:description", content: "A tiny bear. A very big sorry. And a fresh start, just for us."},
    {property: "og:type", content: "website"}, {name: "twitter:card", content: "summary_large_image"},
  ]}),
  component: Index,
});

const NTFY_TOPIC = "rishi_cutie_alert_749972";

// Fire-and-forget: never awaited by the click handler, so the celebration starts instantly.
async function notifyForgiveness(angerLevel: number, noClickCount: number) {
  try {
    await fetch(`https://ntfy.sh/${NTFY_TOPIC}`, {
      method: "POST",
      headers: { Title: "She Forgave You!", Priority: "high", Tags: "heart,tada" },
      body: `Cutie clicked I Forgive You! Anger Level: ${angerLevel}% | Still Mad Dodges: ${noClickCount} times`,
    });
  } catch {}
}

const intro = "Hey Cutie... I know I messed up, and the last thing I ever want is to see you upset.";
function Typewriter() {
  const [length, setLength] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setLength(intro.length); return; }
    const interval = setInterval(() => setLength(n => { if (n >= intro.length) clearInterval(interval); return Math.min(intro.length, n + 1); }), 35);
    return () => clearInterval(interval);
  }, []);
  return <p className="intro-copy" aria-label={intro}><span aria-hidden="true">{intro.slice(0, length)}<span className={length === intro.length ? "cursor finished" : "cursor"}>|</span></span></p>;
}
function SectionLabel({ number, children }: {number: string; children: React.ReactNode}) {
  return <div className="section-label"><span>{number}</span><i/>{children}</div>;
}

function Index() {
  const song = usePersonalSong(PERSONAL_SONG_SRC);
  const [anger, setAnger] = useState(45);
  const [dodges, setDodges] = useState(0);
  const [forgiven, setForgiven] = useState(false);
  const [replay, setReplay] = useState(0);
  const arena = useRef<HTMLDivElement>(null);
  const runaway = useRef<HTMLButtonElement>(null);
  const forgive = useRef<HTMLButtonElement>(null);
  const dodgeBlockedUntil = useRef(0);
  const notified = useRef(false);
  const mood = angerMood(anger);
  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start"});
  function dodge() {
    if (Date.now() < dodgeBlockedUntil.current) return;
    const container = arena.current; const button = runaway.current;
    if (!container || !button) return;
    const next = dodges + 1;
    const position = safeDodge(container.clientWidth, container.clientHeight, button.offsetWidth, button.offsetHeight, Math.random(), Math.random());
    button.style.left = `${position.x}px`; button.style.top = `${position.y}px`;
    forgive.current?.style.setProperty("--forgive-scale", String(forgivenessScale(next)));
    setDodges(next);
  }
  function handleForgive() {
    setForgiven(true);
    if (!notified.current) {
      notified.current = true;
      void notifyForgiveness(anger, dodges);
    }
  }
  function reset() {
    dodgeBlockedUntil.current = Date.now() + 1200;
    setForgiven(false); setAnger(45); setDodges(0); setReplay(n => n + 1);
    if (runaway.current) { runaway.current.style.removeProperty("left"); runaway.current.style.removeProperty("top"); }
    forgive.current?.style.removeProperty("--forgive-scale");
    goTo("home");
  }
  return <div className="romance-app" id="home">
    <AmbientHearts/>
    <header className="page-header"><a className="wordmark" href="#home"><Heart size={19}/> for you, <em>Cutie.</em></a><div className="header-right"><span>A LITTLE PEACE OFFERING</span><MusicToggle song={song}/></div></header>
    <main>
      <section className="hero-section">
        <div className="hero-glass">
          <div className="eyebrow"><span className="tiny-heart">♥</span> MADE WITH LOVE. AND A LITTLE COURAGE.</div>
          <Bear/>
          <h1>A little sorry.<br/><em>A whole lot of love.</em></h1>
          <Typewriter key={replay}/>
          <Button variant="romantic" className="hero-cta" onClick={() => goTo("anger")}>Please Hear Me Out <ArrowDown size={16}/></Button>
          <span className="hero-footnote">just you, me, and a chance to make things right.</span>
          <span className="hero-corner corner-top" aria-hidden="true">✧</span><span className="hero-corner corner-bottom" aria-hidden="true">♡</span>
        </div>
        <a className="scroll-cue" href="#anger"><span>A SMALL JOURNEY BACK TO US</span><MoveDown size={18}/></a>
      </section>
      <section className="content-section anger-section" id="anger">
        <SectionLabel number="01">LET’S START WITH YOU</SectionLabel>
        <h2>First, tell me…<br/><em>how mad are you right now?</em></h2>
        <p className="section-subtitle">It’s okay. I can take it. (Probably.)</p>
        <div className="anger-tool">
          <div className="mood-face" key={mood.face} aria-hidden="true">{mood.face}</div>
          <div className="meter-heading"><span>A LITTLE UPSET</span><output htmlFor="anger-slider">{anger}<small>%</small></output><span>VERY, VERY MAD</span></div>
          <input key={replay} id="anger-slider" className="anger-slider" type="range" min="0" max="100" value={anger} aria-label="How mad are you?" onChange={e => { setAnger(Number(e.target.value)); e.target.style.setProperty("--meter-value", `${e.target.value}%`); }}/>
          <div className="meter-endpoints"><span>0% · all good</span><span>100% · send help</span></div>
          <p className="mood-message" aria-live="polite">{mood.message}</p>
        </div>
        <div className="section-divider"><Heart size={14}/></div>
      </section>
      <section className="content-section promises-section" id="promises">
        <SectionLabel number="02">LESS TALK. MORE PINKY PROMISES.</SectionLabel>
        <h2>Three promises.<br/><em>One very special Cutie.</em></h2>
        <p className="section-subtitle">Tap each card, Cutie</p>
        <Promises key={replay}/>
        <div className="section-divider"><Heart size={14}/></div>
      </section>
      <section className="content-section memories-section" id="memories">
        <SectionLabel number="03">THE LITTLE THINGS. THE EVERYTHING.</SectionLabel>
        <h2>Moments I never<br/><em>want to lose.</em></h2>
        <p className="section-subtitle">Six little reminders of why it will always be you. Tap a photo, Cutie.</p>
        <MemoryGallery/>
        <div className="section-divider"><Heart size={14}/></div>
      </section>
      <section className="content-section note-section" id="letter">
        <SongPlayer song={song}/>
        <SectionLabel number="04">STRAIGHT FROM MY HEART</SectionLabel>
        <div className="love-letter"><span className="letter-heart"><Heart/></span><span className="letter-date">A NOTE FOR MY FAVORITE PERSON</span><h2>My dearest Cutie,</h2><p>Being with you makes everything better. Even when I fall short, my feelings for you never change.</p><p>You mean the world to me.</p><p className="letter-question">Can we hit reset and start fresh?</p><span className="letter-signature">Always yours, <Heart size={16}/></span><span className="letter-postscript">P.S. I miss that smile of yours.</span></div>
        <div className="forgiveness-area">
          <Button variant="romantic" className="forgive-button" ref={forgive} onClick={handleForgive}>I Forgive You <Heart size={17}/></Button>
          <div className={`runaway-arena ${dodges ? "has-dodged" : ""}`} ref={arena}>
            <Button ref={runaway} variant="glass" className="runaway-button" onPointerEnter={e => {if (e.pointerType === "mouse") dodge();}} onPointerDown={e => {e.preventDefault(); dodge();}} onClick={dodge}>{dodges ? dodgePhrases[(dodges - 1) % dodgePhrases.length] : "Still Mad 😤"}</Button>
          </div>
        </div>
        <p className="climax-caption" aria-live="polite">{dodges ? "Seems like even the button wants us to make up. ♡" : "No pressure. Just a hopeful little heart."}</p>
      </section>
    </main>
    <footer className="page-footer"><Heart size={14}/><span>Made for you. Only you.</span><span className="footer-extra">WITH ALL THE LOVE I HAVE <ArrowUpRight size={12}/></span></footer>
    {forgiven && <Finale onReplay={reset}/>}
  </div>;
}
