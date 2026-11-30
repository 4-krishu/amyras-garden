import { useState, useRef } from "react";

import "./App.css";
import Flower from "./components/Flower";

import musicFile from "./assets/music/blessys-garden-blooming.mp3";

import heroFlower from "./assets/flowers/flower9.png";

import flower1 from "./assets/flowers/flower1.png";
import flower2 from "./assets/flowers/flower2.png";
import flower3 from "./assets/flowers/flower3.png";
import flower4 from "./assets/flowers/flower4.png";
import flower5 from "./assets/flowers/flower5.png";
import flower6 from "./assets/flowers/flower6.png";
import flower7 from "./assets/flowers/flower7.png";
import flower8 from "./assets/flowers/flower8.png";
import flower9 from "./assets/flowers/flower9.png";

const flowerPool = [
  flower1,
  flower2,
  flower3,
  flower4,
  flower5,
  flower6,
  flower8,
  flower8,
  flower8,
  flower9,
  flower9,
  flower7,
];

export default function App() {
  const [flowers, setFlowers] = useState([]);
  const [started, setStarted] = useState(false);
  const [manualCount, setManualCount] = useState(0);

  const [showLetter, setShowLetter] = useState(false);

  const [openLetter, setOpenLetter] = useState(false);

  const audioRef = useRef(null);
  const musicStarted = useRef(false);
  const bloomRunning = useRef(false);
  const bloomInterval = useRef(null);

  const startMusic = () => {
    if (musicStarted.current) return;

    musicStarted.current = true;

    if (audioRef.current) {
      audioRef.current.volume = 0.12;

      audioRef.current
        .play()
        .catch(() => {});
    }
  };

  const createFlower = (x) => {
    const flower = {
      id: Date.now() + Math.random(),

      x,

      height: 120 + Math.random() * 320,

      image:
        flowerPool[
          Math.floor(
            Math.random() * flowerPool.length
          )
        ],
    };

    setFlowers((prev) => [...prev, flower]);
  };

  const handleClick = (e) => {
  startMusic();

  if (!started) {
    setStarted(true);
  }

  createFlower(e.clientX);

  setManualCount((prev) => {
    const next = prev + 1;

    if (next >= 50) {
      setShowLetter(true);
    }

    return next;
  });
};

  const blessyBloom = () => {
    startMusic();

    if (bloomRunning.current) return;

    bloomRunning.current = true;

    if (!started) {
      setStarted(true);
    }

    let count = 0;

    bloomInterval.current = setInterval(() => {
      createFlower(
        75 +
          Math.random() *
            (window.innerWidth - 150)
      );

      count++;

      if (count >= 200) {
        clearInterval(bloomInterval.current);

        bloomInterval.current = null;

        bloomRunning.current = false;
      }
    }, 250);
  };

  const clearGarden = () => {
  setFlowers([]);

  setStarted(false);

  setManualCount(0);

  setShowLetter(false);

  setOpenLetter(false);

  bloomRunning.current = false;

  if (bloomInterval.current) {
    clearInterval(bloomInterval.current);

    bloomInterval.current = null;
  }
};

  return (
    <div
      className="garden"
      onClick={handleClick}
    >
      {!started && (
        <div className="hero">
          <div className="hero-content">

            <div className="garden-title">
              Garden For My
            </div>

            <div className="blessy-title">
              Blessy
            </div>

            <p>
              Press anywhere to
              <br />

              plant flowers
            </p>

            <span>
              ✨ or press Blessy Bloom
            </span>

          </div>

          <div className="hero-flower">
            <img
              src={heroFlower}
              alt="Tulip"
            />
          </div>
        </div>
      )}

      {started && (
        <div className="garden-header">
          Blessy's Garden
        </div>
      )}
{showLetter && (
  <button
    className="letter-btn"
    onClick={(e) => {
      e.stopPropagation();
      setOpenLetter(true);
    }}
  >
    💌 A Letter For Blessy
  </button>
)}
      <div className="controls">
        <button
          className="control-btn"
          onClick={(e) => {
            e.stopPropagation();
            clearGarden();
          }}
        >
          🧹 Clear Garden
        </button>

        <button
          className="control-btn"
          onClick={(e) => {
            e.stopPropagation();
            blessyBloom();
          }}
        >
          ✨ Blessy Bloom
        </button>
      </div>

      {flowers.map((flower) => (
        <Flower
          key={flower.id}
          flower={flower}
        />
      ))}
{openLetter && (
  <div
    className="letter-overlay"
    onClick={() => setOpenLetter(false)}
  >
    <div
      className="letter-card"
      onClick={(e) => e.stopPropagation()}
    >
      <h2>For Blessy ❤️</h2>

      <p>
        I could have simply sent you flowers.
        <br /><br />

        Instead, I built you a garden.

        <br /><br />

        I knew you were feeling a little sad today, so I wanted to create something that might bring a smile to your face.

        <br /><br />

        But you didn't just visit this garden; you made it bloom with your own hands, giving life to every little flower.
        <br /><br />

        And that's why you deserve this letter, because every flower here carries something more valuable than money.
        <br /><br />
        It carries my time, my effort, and a little piece of my heart.
        <br /><br />

        So, here's my little way of saying that I'd love to keep making you smile, today and every day.
        <br /><br />

        I love you, Blessy. love you so much baccha. 
        <br /><br />
        🌷❤️
      </p>

      <button
        className="close-letter"
        onClick={() => setOpenLetter(false)}
      >
        Close
      </button>
    </div>
  </div>
)}
      <audio
        ref={audioRef}
        src={musicFile}
        loop
      />
    </div>
  );
}
