import React, { useEffect, useRef, useState } from "react";
import "./index.css";
import Cake3D from "./Cake3D.jsx";

const scenes = ["welcome", "envelope", "lights", "birthday", "cake", "wish", "memories", "timeline", "letter", "quiz", "secret", "momo", "scratch", "song", "finale"];

const memories = [
  { type: "image", src: "/photos/memory1.jpg", caption: "A little moment, a forever memory." },
  { type: "video", src: "/photos/memory2.mp4", caption: "The smiles I never want to forget." },
  { type: "image", src: "/photos/memory3.jpg", caption: "My favourite kind of together." },
  { type: "image", src: "/photos/memory4.jpeg", caption: "Here's to many more memories." },
];


const quizQuestions = [
  {
    question: "Hum log relationship mein kab aaye the? 💞",
    options: ["11 March, 1:37", "11 March, 1:30", "12 March, 1:37", "10 March, 1:37"],
    answer: "11 March, 1:37",
    reward: "Our special date! 💗"
  },
  {
    question: "Hitler ko tumhe kis naam se bulana pasand tha? 😄",
    options: ["Anty", "Robot", "Chikni Chameli", "Kaleshi"],
    answer: "Robot",
    reward: "Beep boop! His favourite Robot 🤖"
  },
  {
    question: "Hitler ne tumhari kis cheez ki tareef ki hai? 🥰",
    options: ["Kabhi nahi", "Voice", "Maal", "Chikni Chameli"],
    answer: "Voice",
    reward: "A voice worth listening to 🎶"
  },
  {
    question: "Boyfriend ko woh kis naam se bulana pasand karta hai? 💕",
    options: ["Hitler", "Nishu", "Akkru", "Both (Hitler & Nishu)"],
    answer: "Both (Hitler & Nishu)",
    reward: "Dono naam, ek hi special person ❤️"
  },
  {
    question: "Tumhare hisaab se zyada romantic kaun hai? 🌹",
    options: ["Hitler", "Robot", "Dono unromantic", "Dono equally romantic"],
    answer: "Hitler",
    reward: "Hitler gets the romantic crown 👑"
  },
  {
    question: "Hitler tumhe sabse zyada kya advice deta hai? 🍎",
    options: ["Eat Healthy Food", "Late night jagna", "Junk food khana", "Phone chalate rehna"],
    answer: "Eat Healthy Food",
    reward: "Healthy food, healthy pyaar 🥗"
  },
  {
    question: "Hitler ko sabse zyada kya pasand hai? 😉",
    options: ["Lips", "Neck", "Milk", "Pussy"],
    answer: "Milk",
    reward: "Milk time! 🥛"
  },
  {
    question: "तुम कितनी देर तक Hitler को गरम करके ठंडा कर देती हो? 😂",
    options: ["10 मिनट", "30 मिनट", "1 घंटा", "2 घंटे"],
    answer: "30 मिनट",
    reward: "Half an hour ka magic ⏰"
  },
  {
    question: "Hitler ताना क्यों मारता है? 😏",
    options: ["Orgasm aata hai", "Charan sukh prapt hota hai", "Mazza aata hai", "Pyaar karta hai"],
    answer: "Pyaar karta hai",
    reward: "Taane ke peeche bhi pyaar hai 💘"
  },
  {
    question: "Hitler ko mood mein kaise bnaogi? 😘",
    options: ["Kiss", "Neck", "Blowjob", "Chocolate"],
    answer: "Blowjob",
    reward: "You know his secret switch 😉"
  },
  {
    question: "Hitler ka future dream kya hai? 🏡",
    options: ["1000+ bacche", "Tumhe utha kar phenk dena", "Paisa", "Gaon basana"],
    answer: "Gaon basana",
    reward: "A whole little world together 🌳"
  }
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
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState("");
  const [quizDone, setQuizDone] = useState(false);
  const [scratchProgress, setScratchProgress] = useState(0);
  const audioRef = useRef(null);

  const go = (next) => {
    setScene(next);
    if (next === "birthday" || next === "cake" || next === "finale") setShowConfetti(true);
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

  const chooseQuizAnswer = (option) => {
    if (quizAnswer || quizDone) return;
    setQuizAnswer(option);
    if (option === quizQuestions[quizIndex].answer) setQuizScore((score) => score + 1);
  };

  const nextQuizQuestion = () => {
    if (quizIndex === quizQuestions.length - 1) {
      setQuizDone(true);
      setShowConfetti(true);
    } else {
      setQuizIndex((index) => index + 1);
      setQuizAnswer("");
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizScore(0);
    setQuizAnswer("");
    setQuizDone(false);
    setShowConfetti(false);
  };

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
          <h1>For <em>Robot(Sana)</em></h1>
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
            <h1>Happy Birthday,<br/><em>Robot(Sana)</em> ✨</h1>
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
          <Button onClick={() => go("timeline")}>See our love timeline 💗</Button>
          <Button secondary onClick={() => go("letter")}>Read your letter 💌</Button>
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
          <Button onClick={() => {restartQuiz();go("quiz");}}>Take our little quiz 💞</Button>
          <div className="surprise-hub">
            <button onClick={() => go("momo")}>🤖 Meet Momo</button>
            <button onClick={() => go("scratch")}>🎁 Scratch a surprise</button>
            <button onClick={() => go("song")}>🎵 Our song</button>
            <button onClick={() => go("timeline")}>🗓️ Our timeline</button>
          </div>
          <Button secondary onClick={() => go("finale")}>Go to the grand finale 🎆</Button>
          <Button secondary onClick={() => {setScene("welcome");setLightsOn(false);setCut(false);setWishMade(false);setGiftOpen(false);restartQuiz();setScratchProgress(0);}}>Replay your surprise ↻</Button>
          <p className="tiny-note">Made especially for Sana Afrin · 9 December</p>
        </section>}

        {scene === "timeline" && <section className="scene-content feature-scene timeline-scene">
          <p className="script">Our little story</p>
          <h2>A timeline of <em>us</em> 💗</h2>
          <p className="lead">Not every moment needs a date to be special. These are the little things that make our story ours.</p>
          <div className="timeline-list">
            <article className="timeline-item"><span className="timeline-dot">♡</span><div><small>11 MARCH · 1:37</small><h3>The beginning of us</h3><p>The moment our relationship began — one tiny timestamp, one big chapter. 💞</p></div></article>
            <article className="timeline-item"><span className="timeline-dot">✦</span><div><small>ALL THE LITTLE DAYS</small><h3>Our everyday memories</h3><p>Little talks, silly jokes, teasing, caring and moments that quietly become favourites.</p></div></article>
            <article className="timeline-item"><span className="timeline-dot">🎂</span><div><small>9 DECEMBER · SANA'S DAY</small><h3>A new birthday chapter</h3><p>More reasons to smile, more dreams to chase and many more memories waiting for us.</p></div></article>
          </div>
          <Button onClick={() => go("letter")}>Read your letter 💌</Button>
          <Button secondary onClick={() => go("momo")}>Meet Momo 🤖</Button>
        </section>}

        {scene === "secret" && <section className="scene-content feature-scene secret-scene">
          <div className="secret-seal">💌</div>
          <p className="script">Only for my perfect quiz champion</p>
          <h2>A little secret, <em>Sana</em> 💗</h2>
          <div className="secret-letter-card">
            <p>My favourite part of our story isn't just the big moments. It's the small things — your voice, your silly side, the way we tease each other and how even an ordinary day can feel special.</p>
            <p>Thank you for being my person. I hope we keep choosing each other, laughing together and building the little world we dream about.</p>
            <p className="secret-sign">Always yours, Hitler & Nishu's favourite Robot 🤖❤️</p>
          </div>
          <div className="reward-stamp">11 / 11 · PERFECT MATCH 👑</div>
          <Button onClick={() => go("finale")}>Celebrate our love 🎆</Button>
        </section>}

        {scene === "momo" && <section className="scene-content feature-scene momo-scene">
          <p className="script">Your tiny birthday buddy</p>
          <div className="momo-robot" aria-label="Cute Momo robot smiling"><div className="momo-antenna"/><div className="momo-ear left"/><div className="momo-ear right"/><div className="momo-head"><div className="momo-face"><span className="momo-eye"/><span className="momo-eye wink"/><span className="momo-smile"/></div></div><div className="momo-body"><span>MOMO</span><b>♡</b></div><div className="momo-arm left"/><div className="momo-arm right"/></div>
          <h2>Hi Sana! I'm <em>Momo</em> 🤖</h2>
          <p className="lead momo-message">Hitler loves you 3000! Keep smiling, birthday girl. You make this little universe brighter. 💙💗</p>
          <div className="momo-bubbles"><span>Beep boop! ✨</span><span>Sending hugs 🤗</span><span>Birthday mode: ON 🎂</span></div>
          <Button onClick={() => go("scratch")}>Momo has a gift for you 🎁</Button>
          <Button secondary onClick={() => go("letter")}>Back to your letter 💌</Button>
        </section>}

        {scene === "scratch" && <section className="scene-content feature-scene scratch-scene">
          <p className="script">A tiny game for you</p>
          <h2>Scratch & <em>win!</em> 🎁</h2>
          <p className="lead">Tap the card a few times to uncover your surprise.</p>
          <div className="scratch-card">
            <div className="scratch-reveal"><span className="scratch-big">💋</span><strong>Your reward is unlimited hugs & kisses!</strong><small>Redeem whenever you want. No expiry. 💗</small></div>
            {scratchProgress < 100 && <button className="scratch-cover" onClick={() => setScratchProgress(p => Math.min(100, p + 25))} style={{clipPath:`inset(0 ${scratchProgress}% 0 0)`}} aria-label="Scratch to reveal your gift"><span>✨ SCRATCH HERE ✨</span><small>{scratchProgress === 0 ? "Tap to start" : "Keep going!"}</small></button>}
          </div>
          <div className="scratch-progress"><span style={{width:`${scratchProgress}%`}}/></div>
          <p className="tiny-note">{scratchProgress >= 100 ? "Surprise unlocked! Mwah! 😘" : `${scratchProgress}% revealed`}</p>
          {scratchProgress >= 100 && <Button onClick={() => go("finale")}>Let's celebrate! 🎆</Button>}
          <Button secondary onClick={() => {setScratchProgress(0);go("momo");}}>Ask Momo for another hug 🤖</Button>
        </section>}

        {scene === "song" && <section className="scene-content feature-scene song-scene">
          <p className="script">A song for our little world</p>
          <div className="song-disc" aria-hidden="true"><span>♡</span></div>
          <h2>Our Special <em>Song</em> 🎵</h2>
          <p className="lead">A little music for a little love story. Press play and enjoy your moment.</p>
          <div className="song-player-card"><strong>For Sana Afrin 💗</strong><span>Our birthday soundtrack</span><button className="song-play" onClick={startMusic}>{musicOn ? "Ⅱ Pause music" : "▶ Play our song"}</button><small>{musicOn ? "Music is playing ♫" : "Add your MP3 as public/music/romantic-song.mp3"}</small></div>
          <Button secondary onClick={() => go("finale")}>Go to grand finale 🎆</Button>
        </section>}

        {scene === "finale" && <section className="scene-content feature-scene finale-scene">
          <div className="finale-fireworks" aria-hidden="true"><i/><i/><i/><i/></div>
          <p className="script">And one last thing...</p>
          <div className="finale-hearts">💗 💙 💗</div>
          <h1>Happy Birthday,<br/><em>Sana Afrin!</em></h1>
          <p className="lead">May your days be soft, your dreams be big, and your heart always feel loved. Here's to our story and all the beautiful chapters still to come.</p>
          <div className="finale-sign">With all my love — Hitler 💞</div>
          <Button onClick={() => {restartQuiz();setScratchProgress(0);go("welcome");}}>Relive the surprise ↻</Button>
          <Button secondary onClick={() => go("momo")}>One more hug from Momo 🤖</Button>
        </section>}

        {scene === "quiz" && <section className="scene-content quiz-scene">
          {!quizDone ? <>
            <p className="script">Just one last little game...</p>
            <h2>How Well Do You Know<br/><em>Your Hitler?</em> 💗</h2>
            <div className="quiz-progress-row">
              <span>Question {quizIndex + 1} of {quizQuestions.length}</span>
              <span>❤️ {quizScore} points</span>
            </div>
            <div className="quiz-progress-track"><span style={{width: `${((quizIndex + 1) / quizQuestions.length) * 100}%`}} /></div>
            <article className="quiz-card">
              <p className="quiz-number">QUESTION {quizIndex + 1}</p>
              <h3>{quizQuestions[quizIndex].question}</h3>
              <div className="quiz-options">
                {quizQuestions[quizIndex].options.map((option) => {
                  const isCorrect = option === quizQuestions[quizIndex].answer;
                  const isChosen = quizAnswer === option;
                  let stateClass = "";
                  if (quizAnswer && isCorrect) stateClass = "correct";
                  else if (isChosen && !isCorrect) stateClass = "incorrect";
                  return <button
                    key={option}
                    className={`quiz-option ${stateClass}`}
                    onClick={() => chooseQuizAnswer(option)}
                    disabled={!!quizAnswer}
                  >
                    <span>{option}</span>
                    {quizAnswer && isCorrect && <b>✓</b>}
                    {isChosen && !isCorrect && <b>✕</b>}
                  </button>;
                })}
              </div>
              {quizAnswer && <div className={`quiz-feedback ${quizAnswer === quizQuestions[quizIndex].answer ? "good" : "oops"}`}>
                {quizAnswer === quizQuestions[quizIndex].answer
                  ? <><strong>YAY! 🎉 Correct answer!</strong><span>{quizQuestions[quizIndex].reward} +1 💖</span></>
                  : <><strong>Oops! 😢💔 Not quite!</strong><span>Correct answer: <b>{quizQuestions[quizIndex].answer}</b></span></>}
              </div>}
            </article>
            {quizAnswer && <Button onClick={nextQuizQuestion}>{quizIndex === quizQuestions.length - 1 ? "See my result 🏆" : "Next question →"}</Button>}
          </> : <>
            <p className="script">And the result is...</p>
            <div className="quiz-result-emoji">{quizScore >= 11 ? "👑💖🎉" : quizScore >= 8 ? "🏆💝✨" : "🥺💗"}</div>
            <h2>{quizScore >= 11 ? "Perfect Soulmate!" : quizScore >= 8 ? "You know him so well!" : "A little more learning, love!"}</h2>
            <p className="quiz-score-final">{quizScore} / {quizQuestions.length} correct</p>
            <div className="quiz-reward-box">
              {quizScore >= 8
                ? <><strong>🎁 Special reward unlocked!</strong><span>You earned a big hug, unlimited kisses & all the love. 💋</span></>
                : <><strong>💌 Your reward is waiting!</strong><span>Try again and score at least 8 to unlock your special surprise.</span></>}
              {quizScore === 11 && <span className="perfect-reward">Bonus reward: You're officially Hitler's favourite person! 👑</span>}
            </div>
            {quizScore === 11 && <Button onClick={() => go("secret")}>Unlock your secret love letter 💌</Button>}
            <Button onClick={restartQuiz}>Play again ↻</Button>
            <Button secondary onClick={() => go("momo")}>Meet Momo 🤖</Button>
            <Button secondary onClick={() => go("letter")}>Back to your letter 💌</Button>
          </>}
        </section>}
      </div>

      <div className="bottom-progress">
        {scenes.map((s,i)=><span key={s} className={scenes.indexOf(scene)>=i?"done":""}/>)}
      </div>
    </main>
  );
}
