import LinkButton from "../LinkButton";
import heroImage from "../../assets/flowerVase.jpeg";

/*
  One painting, cut into tiles. Every tile is a window onto the SAME image:
  inside a tile the <img> is as big as the whole frame and shifted back by the
  tile's position, so each tile shows exactly the slice that sits at that spot.

  IMAGE_WIDTH / IMAGE_HEIGHT = real pixel size of the image (sets the frame's
  proportions). Tile values are percentages of the frame:
  x, y = top-left corner, w, h = size, delay = start time in seconds,
  fromX / fromY / rotate = where the tile starts before sliding in.
*/
const IMAGE_WIDTH = 1400;
const IMAGE_HEIGHT = 1400;

const tiles = [
  { id: "main",    x: 14, y: 7,  w: 60, h: 50, delay: 0.15, fromX: "-34vw", fromY: "-3vh", rotate: "-3deg" },
  { id: "strip",   x: 79, y: 14, w: 15, h: 42, delay: 0.3,  fromX: "34vw",  fromY: "-2vh", rotate: "4deg" },
  { id: "mid",     x: 4,  y: 60, w: 50, h: 22, delay: 0.45, fromX: "-38vw", fromY: "2vh",  rotate: "-2deg" },
  { id: "lower",   x: 38, y: 72, w: 58, h: 24, delay: 0.6,  fromX: "38vw",  fromY: "3vh",  rotate: "3deg" },
  { id: "bottom",  x: 10, y: 84, w: 22, h: 14, delay: 0.75, fromX: "-22vw", fromY: "5vh",  rotate: "-4deg" },
  { id: "edge",    x: 0,  y: 28, w: 7,  h: 11, delay: 0.9,  fromX: "-18vw", fromY: "0vh",  rotate: "-5deg" },
  { id: "sliverA", x: 58, y: 58.4, w: 24, h: 1.6, delay: 1.0, fromX: "26vw", fromY: "0vh", rotate: "0deg" },
  { id: "sliverB", x: 90, y: 65, w: 2.6, h: 12, delay: 1.1,  fromX: "20vw",  fromY: "2vh",  rotate: "3deg" },
];

function HeroSection() {
  return (
    <section
     data-header-theme="light"  data-header-fade="#FFF6EA"
      className="hero-section relative isolate overflow-hidden bg-button-text"
    >
      <div className="hero-stage">
        <div className="hero-art">
          {/* THE PAINTING, IN TILES */}
          <div
            className="hero-image-frame"
            style={{ "--frame-ratio": IMAGE_HEIGHT / IMAGE_WIDTH }}
            role="img"
            aria-label="A waterfall flowing over mossy rocks into a green pool, painted in oils"
          >
            <div className="collage-backdrop" aria-hidden="true" />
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

          {/* PAINT STROKE, drawn from left to right across the whole viewport */}
          <svg
            className="hero-stroke"
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              {/* roughens the edges and leaves dry-brush streaks */}
              <filter id="hero-brush" x="-4%" y="-25%" width="108%" height="150%">
                <feTurbulence type="fractalNoise" baseFrequency="0.011 0.22" numOctaves="3" seed="4" result="edge" />
                <feDisplacementMap in="SourceGraphic" in2="edge" scale="30" xChannelSelector="R" yChannelSelector="G" result="rough" />
                <feTurbulence type="fractalNoise" baseFrequency="0.0025 0.8" numOctaves="2" seed="11" result="streak" />
                <feColorMatrix in="streak" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  14 0 0 0 -3.9" result="mask" />
                <feComposite in="rough" in2="mask" operator="in" />
              </filter>
            </defs>
            <path
              className="stroke-body"
              filter="url(#hero-brush)"
              d="M -40 200 C 180 140, 380 80, 640 100 S 1020 175, 1240 150 S 1400 100, 1490 95 L 1490 240 C 1390 255, 1300 320, 1100 318 S 780 255, 600 262 S 200 290, -40 330 Z"
            />
            <path className="stroke-ridge" d="M 20 215 C 200 160, 380 108, 640 125 S 1020 195, 1240 172" />
          </svg>

          {/* TITLE */}
          <h1 className="hero-title font-bold uppercase text-accent-highlight">
            Reverie<span className="text-accent">.</span>
          </h1>
        </div>

        {/* SUPPORTING COPY */}
        <div className="hero-copy">
          <p className="hero-eyebrow mb-4 text-xs uppercase tracking-[0.35em] text-accent">
            Original artwork · A world of imagination
          </p>
          <p className="mb-7 max-w-xs text-sm leading-7 text-text-secondary">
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
