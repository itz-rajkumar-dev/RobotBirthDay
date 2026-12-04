import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import Cake3D from "./Cake3D.jsx";

const scenes = ["welcome", "envelope", "lights", "birthday", "cake", "wish", "memories", "letter"];

const memories = [
  { type: "image", src: "/photos/memory1.jpg", caption: "A little moment, a forever memory." },
  { type: "video", src: "/photos/memory2.mp4", caption: "The smiles I never want to forget." },
  { type: "image", src: "/photos/memory3.jpg", caption: "My favourite kind of together." },
  { type: "image", src: "/photos/memory4.jpeg", caption: "Here's to many more memories." },
];

function Petals({ count = 18 }) {
  return <div className="petals" aria-hidden="true">{Array.from({ length: count }, (_, i) =>
    <span key={i} style={{ "--i": i, "--left": `${(i * 37) % 100}%`, "--delay": `${(i % 9) * -1.7}s`, "--duration": `${9 + (i % 7)}s` }}>♥</span>
  )}</div>;
}

function Button({ children, onClick, secondary = false }) {
  return <button className={`magic-button ${secondary ? "secondary" : ""}`} onClick={onClick}>{children}</button>;
}

export default function App() {
  const [scene, setScene] = useState("welcome");
  const [lightsOn, setLightsOn] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [cut, setCut] = useState(false);
  const [giftOpen, setGiftOpen] = useState(false);
  const [wishMade, setWishMade] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const audioRef = useRef(null);

  const go = (next) => {
    setScene(next);
    if (next === "birthday" || next === "cake") setShowConfetti(true);
    else setShowConfetti(false);
  };

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (musicOn) { audio.pause(); setMusicOn(false); }
      else { await audio.play(); setMusicOn(true); }
    } catch { setMusicOn(false); }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnd = () => setMusicOn(false);
    audio.addEventListener("ended", onEnd);
    return () => audio.removeEventListener("ended", onEnd);
  }, []);

  const nextPhoto = () => setPhotoIndex((p) => (p + 1) % memories.length);
  const prevPhoto = () => setPhotoIndex((p) => (p - 1 + memories.length) % memories.length);

  return (
    <main className={`app scene-${scene} ${lightsOn ? "lights-on" : ""}`}>
      <audio ref={audioRef} src="/music/romantic-song.mp3" loop preload="none" />
      <div className="ambient-glow" />
      <Petals count={scene === "welcome" ? 12 : 22} />
      {showConfetti && <div className="confetti" aria-hidden="true">{Array.from({length: 55}, (_,i)=><i key={i} style={{"--i":i, left: `${(i * 37) % 100}%`, top: `${(i * 19) % 90}%`, animationDuration: `${1 + (i % 4) * 0.5}s`}} />)}</div>}

      <button className="music-toggle" onClick={startMusic} aria-label="Toggle music">
        <span>{musicOn ? "♫" : "♪"}</span>{musicOn ? "Music on" : "Music"}
      </button>

      <div className="scene-wrap" key={scene}>
        {scene === "welcome" && <section className="scene-content welcome">
          <div className="heart-mark"><span className="heart-outline">♡</span><span className="heart-small">♡</span><b>✦</b></div>
          <p className="eyebrow">A LITTLE SOMETHING FOR SOMEONE SPECIAL</p>
          <h1>For <em>Robot (Sana)</em></h1>
          <p className="lead">A little birthday world, made with love just for you.</p>
          <div className="date-pill">✧ &nbsp; 9 DECEMBER &nbsp; ✧</div>
          <Button onClick={() => go("envelope")}>Open your surprise <span>♡</span></Button>
          <p className="tiny-note">Take your time. There are little surprises waiting.</p>
        </section>}

        {scene === "envelope" && <section className="scene-content envelope-scene">
          <button className="generated-envelope-hero" onClick={() => go("lights")} aria-label="Raj says open it — continue to Sana's surprise">
            <img src="/images/raj-surprise-hero.png" alt="Cute 3D boy Raj holding a birthday gift and saying Open it" />
          </button>
        </section>}

        {scene === "lights" && <section className={`scene-content lights-scene ${lightsOn ? "room-lit" : ""}`}>
          <div className="stars">{Array.from({length:28},(_,i)=><i key={i} style={{"--i":i}} />)}</div>
          <p className="script">Shhhh...</p>
          <h2>{lightsOn ? "Look how beautiful it is." : "The room is waiting for you."}</h2>
          <p className="lead">{lightsOn ? "A little light, for someone who makes life brighter." : "Someone left the lights off on purpose."}</p>
          {lightsOn && <div className="fairy-lights">✦　·　✧　·　✦　·　✧　·　✦</div>}
          <Button onClick={() => lightsOn ? go("birthday") : setLightsOn(true)}>{lightsOn ? "Continue to your birthday" : "Turn on the lights ✨"}</Button>
        </section>}

        {scene === "birthday" && <section className="scene-content birthday-scene gift-only-scene">
          <div className="gift-birthday-heading">
            <p className="script">Look who's having a birthday...</p>
            <h1>Happy Birthday,<br/><em>Robot (Sana)</em> ✨</h1>
          </div>
          <button
            className={`birthday-gift-box ${giftOpen ? "is-opening" : ""}`}
            onClick={() => {
              if (giftOpen) return;
              setGiftOpen(true);
              setShowConfetti(true);
              window.setTimeout(() => go("cake"), 1350);
            }}
            disabled={giftOpen}
            aria-label="Tap to open Sana's birthday gift"
          >
            <span className="gift-glow" />
            <span className="gift-lid"><i /></span>
            <span className="gift-body"><i className="gift-ribbon-vertical" /><i className="gift-ribbon-horizontal" /></span>
            <span className="gift-bow"><i /><b /><em /></span>
            <span className="gift-spark spark-a">✦</span>
            <span className="gift-spark spark-b">✧</span>
            <span className="gift-spark spark-c">♡</span>
          </button>
          <p className="gift-tap-label">{giftOpen ? "Your surprise is opening… ✨" : "A little gift for you, Sana ♡"}</p>
          <p className="tiny-note">Tap the gift box to open it</p>
        </section>}

        {scene === "cake" && <section className="scene-content cake-scene cake-scene-3d">
          <p className="script">Cake time</p>
          <h2>{cut ? "You did it, Sana! ✨" : "Make the first cut"}</h2>
          <p className="lead">{cut ? "A sweet beginning to another beautiful year." : "Tap the cake. Make your birthday wish come true."}</p>
          <Cake3D cut={cut} onCut={() => {setCut(true);setShowConfetti(true);}} onCutComplete={() => setShowConfetti(true)} />
          {cut ? <Button onClick={() => go("wish")}>Make a wish ✨</Button> : <p className="tiny-note">Your special cake is waiting for its first slice.</p>}
        </section>}

        {scene === "wish" && <section className="scene-content wish-scene">
          <div className="wish-bear">🧸 <span>🎂</span></div>
          <p className="script">Close your eyes...</p>
          <h2>{wishMade ? "Your wish is on its way ✨" : "Make a little wish"}</h2>
          <p className="lead">{wishMade ? "May this year bring you everything your heart hopes for." : "Make a little wish for the year ahead."}</p>
          <Button onClick={() => wishMade ? go("memories") : setWishMade(true)}>{wishMade ? "See our memories" : "I made my wish ✨"}</Button>
        </section>}

        {scene === "memories" && <section className="scene-content memories-scene">
          <p className="script">A little collection of moments</p>
          <h2>Some moments are<br/><em>worth keeping forever.</em></h2>
          <p className="lead">Here's to all the laughs, little talks and memories.</p>
          <div className="polaroid-stage">
            <button className="photo-arrow left" onClick={prevPhoto}>‹</button>
            <div className="polaroid">
              {memories[photoIndex].type === "video" ? (
                <video
                  key={memories[photoIndex].src}
                  className="memory-media"
                  src={memories[photoIndex].src}
                  controls
                  muted
                  loop
                  playsInline
                  onLoadedData={(e) => { const p = e.currentTarget.parentElement.querySelector(".photo-placeholder"); if (p) p.style.display = "none"; }}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              ) : (
                <img
                  key={memories[photoIndex].src}
                  className="memory-media"
                  src={memories[photoIndex].src}
                  alt={`Memory ${photoIndex + 1}`}
                  onLoad={(e) => { const p = e.currentTarget.parentElement.querySelector(".photo-placeholder"); if (p) p.style.display = "none"; }}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              )}
              <div className="photo-placeholder">♡<small>Add your photo or video</small></div>
              <p>{memories[photoIndex].caption}</p>
            </div>
            <button className="photo-arrow right" onClick={nextPhoto}>›</button>
          </div>
          <div className="dots">{memories.map((_,i)=><button key={i} className={i===photoIndex?"active":""} onClick={()=>setPhotoIndex(i)} aria-label={`Photo ${i+1}`}/>)}</div>
          <Button onClick={() => go("letter")}>Read your letter 💌</Button>
          <p className="tiny-note">Add your photos or MP4 videos in the public/photos folder and update the memories list in App.jsx.</p>
        </section>}

        {scene === "letter" && <section className="scene-content final-scene">
          <p className="eyebrow">A LETTER FROM MY HEART</p>
          <h2>Dear <em>Sana</em>,</h2>
          <div className="final-letter">
            
<p>I hope you have a really happy birthday and a wonderful year ahead.</p>
<p>May this year bring you lots of happiness, good health, and success. Keep smiling and enjoy your special day to the fullest.</p>
<p>I hope all your little wishes come true and you make many beautiful memories this year.</p>
<p className="signoff">Happy Birthday, my love. <span>♡</span></p>
<p className="signature">With love, always</p>


          </div>
          <div className="final-heart">♡</div>
          <Button onClick={() => {setScene("welcome");setLightsOn(false);setCut(false);setWishMade(false);setGiftOpen(false);}}>Replay your surprise ↻</Button>
          <p className="tiny-note">Made especially for Robot · 9 December</p>
        </section>}
      </div>

      <div className="bottom-progress">
        {scenes.map((s,i)=><span key={s} className={scenes.indexOf(scene)>=i?"done":""}/>)}
      </div>
    </main>
  );
}
