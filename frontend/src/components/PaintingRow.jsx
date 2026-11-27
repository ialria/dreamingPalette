
import { useEffect, useRef } from "react";
import ArtCard from "./ArtCard";
import SliderControls from "./SliderControls";

import img1 from "../assets/flowerVase.jpeg";
import img2 from "../assets/girl-on-lily-leaf.jpeg";
import img3 from "../assets/girl.jpeg";
import img4 from "../assets/swing.jpeg";
import img5 from "../assets/village.jpeg";

const artworks = [
  { id: 1, image: img1, title: "The Quiet Bloom" },
  { id: 2, image: img2, title: "Golden Hour" },
  { id: 3, image: img3, title: "A Moment in Blue" },
  { id: 4, image: img4, title: "Soft Memories" },
  { id: 5, image: img5, title: "Beyond the Garden" },
];

function PaintingRow() {
  const galleryRef = useRef(null);
  const animationFrameRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

  // Automatically move the gallery
  useEffect(() => {
    let previousTime = 0;

    const speed = 35; // pixels per second

    const animate = (currentTime) => {
      const gallery = galleryRef.current;

      if (gallery && !pausedRef.current) {
        if (previousTime) {
          const elapsed = currentTime - previousTime;

          gallery.scrollLeft += (speed * elapsed) / 1000;

          // Restart at the beginning of the duplicate group
          const loopPoint = gallery.scrollWidth / 2;

          if (gallery.scrollLeft >= loopPoint) {
            gallery.scrollLeft -= loopPoint;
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

  // Pause automatic movement temporarily
  const pauseGallery = () => {
    pausedRef.current = true;
    clearTimeout(resumeTimerRef.current);
  };

  // Resume automatic movement
  const resumeGallery = () => {
    pausedRef.current = false;
  };

  // Move in either direction using the controls
  const moveGallery = (direction) => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    pauseGallery();

    gallery.scrollBy({
      left: direction * 350,
      behavior: "smooth",
    });

    // Let the smooth movement finish before automatic movement resumes
    resumeTimerRef.current = setTimeout(() => {
      resumeGallery();
    }, 650);
  };

  const scrollLeft = () => moveGallery(-1);
  const scrollRight = () => moveGallery(1);

  // Pause while the user interacts with the gallery
  const handlePointerDown = () => {
    pauseGallery();
  };

  const handlePointerUp = () => {
    resumeGallery();
  };

  // Pause briefly when the user scrolls with a mouse or trackpad
  const handleWheel = () => {
    pauseGallery();

    clearTimeout(resumeTimerRef.current);

    resumeTimerRef.current = setTimeout(() => {
      resumeGallery();
    }, 1000);
  };

 
return (
  <div className="painting-gallery">

    {/* Scrollable paintings */}
    <div
      className="art-row"
      ref={galleryRef}
      onMouseEnter={pauseGallery}
      onMouseLeave={resumeGallery}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      <div className="art-track">

        {/* Original group */}
        <div className="art-group">
          {artworks.map((art) => (
            <ArtCard
              key={art.id}
              image={art.image}
              title={art.title}
              className="text-brand"
            />
          ))}
        </div>

        {/* Duplicate group */}
        <div className="art-group" aria-hidden="true">
          {artworks.map((art) => (
            <ArtCard
              key={`duplicate-${art.id}`}
              image={art.image}
              title={art.title}
            />
          ))}
        </div>

      </div>
    </div>

    {/* Floating left control */}
    <div className="gallery-control gallery-control-left">
      <SliderControls
        direction="left"
        onClick={scrollLeft}
      />
    </div>

    {/* Floating right control */}
    <div className="gallery-control gallery-control-right">
      <SliderControls
        direction="right"
        onClick={scrollRight}
      />
    </div>

  </div>
);

}

export default PaintingRow;
