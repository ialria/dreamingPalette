import LinkButton from "../LinkButton";
import heroImage from "../../assets/heroImage.jpeg";

/*
  One painting cut into tiles. Every tile shows the SAME image: the <img> is as
  big as the whole frame and shifted back by the tile's position, so each tile
  reveals exactly the slice of the painting at that spot.

  Tile values are percentages of the frame:
  x, y = top-left corner, w, h = size, delay = start time (s),
  fromX / fromY / rotate = where the tile starts before it settles.
*/
const IMAGE_WIDTH = 1400;
const IMAGE_HEIGHT = 1400;

const tiles = [
  { id: "main",    x: 14, y: 8,    w: 60, h: 48, delay: 0.5,  fromX: "-40vw", fromY: "-4vh", rotate: "-3deg" },
  { id: "strip",   x: 79, y: 14,   w: 15, h: 42, delay: 0.7,  fromX: "40vw",  fromY: "-2vh", rotate: "4deg" },
  { id: "mid",     x: 4,  y: 60,   w: 50, h: 22, delay: 0.9,  fromX: "-44vw", fromY: "2vh",  rotate: "-2deg" },
  { id: "lower",   x: 38, y: 72,   w: 58, h: 24, delay: 1.1,  fromX: "44vw",  fromY: "3vh",  rotate: "3deg" },
  { id: "bottom",  x: 10, y: 84,   w: 22, h: 14, delay: 1.3,  fromX: "-26vw", fromY: "5vh",  rotate: "-4deg" },
  { id: "edge",    x: 0,  y: 28,   w: 7,  h: 11, delay: 1.5,  fromX: "-20vw", fromY: "0vh",  rotate: "-5deg" },
  { id: "sliverA", x: 58, y: 58.4, w: 24, h: 1.6, delay: 1.65, fromX: "30vw",  fromY: "0vh",  rotate: "0deg" },
  { id: "sliverB", x: 90, y: 65,   w: 2.6,h: 12, delay: 1.75, fromX: "24vw",  fromY: "2vh",  rotate: "3deg" },
];

function HeroSection() {
  return (
    <section
      data-header-theme="dark"
      data-header-fade="#1C0C10"
      className="hero-section relative isolate overflow-hidden"
    >
      {/* 1. paint swirl, lowest layer */}
      <svg
        className="hero-swirl"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* ragged paint edges plus dry-brush streaks */}
          <filter id="paint" x="-5%" y="-30%" width="110%" height="160%">
            <feTurbulence type="fractalNoise" baseFrequency="0.012 0.18" numOctaves="3" seed="7" result="edge" />
            <feDisplacementMap in="SourceGraphic" in2="edge" scale="34" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feTurbulence type="fractalNoise" baseFrequency="0.003 0.9" numOctaves="2" seed="3" result="streak" />
            <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  12 0 0 0 -3.2" result="mask" />
            <feComposite in="rough" in2="mask" operator="in" />
          </filter>
        </defs>

        {/* main ribbon, a swirl that loops through the middle */}
        <path
          className="swirl-body"
          filter="url(#paint)"
          d="M -60 620 C 200 470, 420 760, 700 600 S 1080 170, 1290 320 S 1560 540, 1680 250 L 1680 420 C 1560 650, 1360 520, 1220 610 S 900 980, 640 830 S 240 770, -60 900 Z"
        />
        {/* thinner second stroke, slightly lighter, for depth */}
        <path
          className="swirl-highlight"
          filter="url(#paint)"
          d="M -40 560 C 220 420, 440 690, 700 540 S 1060 150, 1270 290 S 1520 480, 1660 210 L 1660 240 C 1520 470, 1300 350, 1260 320 S 1050 200, 700 470 S 230 630, -40 720 Z"
        />
      </svg>

      <div className="hero-stage">
        {/* 2. tiled painting */}
        <div
          className="hero-image-frame"
          style={{ "--frame-ratio": IMAGE_HEIGHT / IMAGE_WIDTH }}
          role="img"
          aria-label="A painting of a waterfall, flowers, or a scene from the collection"
        >
          <span className="collage-line line-top" aria-hidden="true" />
          <span className="collage-line line-right" aria-hidden="true" />
          <span className="collage-line line-bottom" aria-hidden="true" />

          {tiles.map((tile, index) => (
            <div
              key={tile.id}
              className={`hero-fragment fragment-${tile.id}`}
              style={{
                "--x": tile.x,
                "--y": tile.y,
                "--w": tile.w,
                "--h": tile.h,
                "--delay": `${tile.delay}s`,
                "--from-x": tile.fromX,
                "--from-y": tile.fromY,
                "--from-rotate": tile.rotate,
                "--layer": index + 2,
              }}
              aria-hidden="true"
            >
              <img
                src={heroImage}
                alt=""
                decoding="async"
                fetchPriority={index === 0 ? "high" : undefined}
                draggable="false"
              />
            </div>
          ))}
        </div>

        {/* 3. title, on top of everything */}
        <h1 className="hero-title">
          Reverie<span>.</span>
        </h1>

        {/* 4. supporting copy */}
        <div className="hero-copy">
          <p className="hero-eyebrow">Original artwork · A world of imagination</p>
          <p className="hero-text">
            A collection of paintings for the dreamers, the observers, and those
            who find beauty in the little things.
          </p>
          <LinkButton to="/all-paintings" variant="hero">
            Explore Collection
          </LinkButton>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;