import { useEffect, useRef ,useState} from "react";
import ArtCard from "./ArtCard/ArtCard";
import SliderControls from "./SliderControls";
import {useCart} from "../customHooks/useCart"
import {artworks} from "../data/artworks"

function PaintingRow() {
  const galleryRef = useRef(null);
  const animationFrameRef = useRef(null);
  const resumeTimerRef = useRef(null);
const isHoveringRef=useRef(false);
  const firstGroupRef=useRef(null);
  const secondGroupRef=useRef(null);
  const {addToCart} = useCart();

  const [isManuallyPaused, setIsManuallyPaused] = useState(
  () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
);

const isManuallyPausedRef = useRef(isManuallyPaused);
  const pausedRef = useRef(isManuallyPaused);


  // Automatically scroll the gallery
  useEffect(() => {

  
     let previousTime = 0;
    const speed = 35;

    const animate = (currentTime) => {
      const gallery = galleryRef.current;

      if (gallery && !pausedRef.current) {
        if (previousTime) {
          const elapsed = currentTime - previousTime;

          gallery.scrollLeft += (speed * elapsed) / 1000;

          // Loop back when the first group has passed
      const firstGroup = firstGroupRef.current;
const secondGroup = secondGroupRef.current;

if (firstGroup && secondGroup) {
  const loopPoint =
    secondGroup.offsetLeft - firstGroup.offsetLeft;

  if (loopPoint > 0 && gallery.scrollLeft >= loopPoint) {
    gallery.scrollLeft -= loopPoint;
  }
}

        }
      }

      previousTime = currentTime;
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
   

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Pause automatic scrolling
 const pauseGallery = () => {
  pausedRef.current = true;
  clearTimeout(resumeTimerRef.current);
};

// Resume only when the mouse is NOT hovering
const resumeGallery = () => {
  if (isHoveringRef.current || isManuallyPausedRef.current) {
    return;
  }

  pausedRef.current = false;
};

  // Move the gallery with the arrow controls
  const moveGallery = (direction) => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    pauseGallery();

   const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

gallery.scrollBy({
  left: direction * 350,
  behavior: prefersReducedMotion ? "instant" : "smooth",
});

    resumeTimerRef.current = setTimeout(() => {
      resumeGallery();
    }, 650);
  };

const handleMouseEnter = () => {
  isHoveringRef.current = true;
  pauseGallery();
};

const handleMouseLeave = () => {
  isHoveringRef.current = false;
  resumeGallery();
};

  // Pause while the user manually scrolls
  const handleWheel = () => {
    pauseGallery();

    resumeTimerRef.current = setTimeout(() => {
        if (!isHoveringRef.current) {
      resumeGallery();
    }
    }, 1000);
  };

const toggleAutoScroll = () => {
  const shouldPause = !isManuallyPausedRef.current;

  isManuallyPausedRef.current = shouldPause;
  setIsManuallyPaused(shouldPause);

  if (shouldPause) {
    pauseGallery();
  } else {
    resumeGallery();
  }
};

  return (
    <div className="painting-gallery">

  <button
  type="button"
  onClick={toggleAutoScroll}
  aria-label={
    isManuallyPaused
      ? "Play automatic gallery scrolling"
      : "Pause automatic gallery scrolling"
  }
  aria-pressed={isManuallyPaused}
  className="sr-only focus:not-sr-only focus:absolute focus:z-50 gallery-pause-button"
>
  {isManuallyPaused ? "Play" : "Pause"}
</button>

      <div
        className="art-row"
        ref={galleryRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onPointerDown={pauseGallery}
        onPointerUp={resumeGallery}
        onPointerCancel={resumeGallery}
        onWheel={handleWheel}
      >
        <div className="art-track">

          {/* Original artwork group */}
          <div className="art-group" ref={firstGroupRef}>
            {artworks.map((art) => (
              <ArtCard
                key={art.id}
                variant="painting"
                image={art.image}
                title={art.title}
                description={art.description}
                price={art.price}
                 originalPrice={art.originalPrice}
  isSold={art.isSold}
  onAddToCart={() => addToCart(art)}
              />
            ))}
          </div>

          {/* Duplicate group for continuous scrolling */}
          <div
            className="art-group"
            ref={secondGroupRef}
          >
            {artworks.map((art) => (
              <ArtCard
                key={`duplicate-${art.id}`}
                variant="painting"
                image={art.image}
                title={art.title}
                description={art.description}
                price={art.price}
                originalPrice={art.originalPrice}
  isSold={art.isSold}
  onAddToCart={() => addToCart(art)}
              />
            ))}
          </div>

           <div className="art-group">
    {artworks.map((art) => (
      <ArtCard
      key={`third-${art.id}`}
        variant="painting"
        image={art.image}
        title={art.title}
        description={art.description}
        originalPrice={art.originalPrice}
        price={art.price}
  isSold={art.isSold}
  onAddToCart={() => addToCart(art)}
      />
    ))}
  </div>

        </div>
      </div>

      {/* Left arrow */}
      <div className="gallery-control gallery-control-left">
        <SliderControls
          direction="left"
          onClick={() => moveGallery(-1)}
        />
      </div>

      {/* Right arrow */}
      <div className="gallery-control gallery-control-right">
        <SliderControls
          direction="right"
          onClick={() => moveGallery(1)}
        />
      </div>

    

    </div>
  );
}

export default PaintingRow;
