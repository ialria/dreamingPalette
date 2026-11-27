
import { useEffect, useRef } from "react";
import ArtCard from "./ArtCard";
import SliderControls from "./SliderControls";

import img1 from "../assets/flowerVase.jpeg";
import img2 from "../assets/girl-on-lily-leaf.jpeg";
import img3 from "../assets/girl.jpeg";
import img4 from "../assets/swing.jpeg";
import img5 from "../assets/village.jpeg";
import img6 from "../assets/peacock.jpeg";

const artworks = [
  {
    id: 1,
    image: img1,
    title: "The Quiet Bloom",
    description: "A delicate celebration of flowers, colour and quiet moments.",
    price: "Rs. 8,500",
    badge: "Best Seller",
  },
  {
    id: 2,
    image: img2,
    title: "Golden Hour",
    description: "A dreamy scene inspired by the warmth of golden light.",
    price: "Rs. 9,000",
    badge: "New Arrival",
  },
  {
    id: 3,
    image: img3,
    title: "A Moment in Blue",
    description: "An expressive artwork capturing everyday beauty.",
    price: "Rs. 7,500",
    badge: "",
  },
  {
    id: 4,
    image: img4,
    title: "Soft Memories",
    description: "A gentle reminder of the moments we hold close.",
    price: "Rs. 8,000",
    badge: "Popular",
  },
  {
    id: 5,
    image: img5,
    title: "Beyond the Garden",
    description: "A peaceful escape into colour and imagination.",
    price: "Rs. 9,500",
    badge: "",
  },
    {
    id: 6,
    image: img6,
    title: "Beyond the Garden",
    description: "A peaceful escape into colour and imagination.",
    price: "Rs. 9,500",
    badge: "",
  }
];

function PaintingRow({ onAddToCart }) {
  const galleryRef = useRef(null);
  const animationFrameRef = useRef(null);
  const pausedRef = useRef(false);
  const resumeTimerRef = useRef(null);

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
          const loopPoint = gallery.scrollWidth / 2;

          if (loopPoint > 0 && gallery.scrollLeft >= loopPoint) {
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

  // Pause automatic scrolling
  const pauseGallery = () => {
    pausedRef.current = true;
    clearTimeout(resumeTimerRef.current);
  };

  // Resume automatic scrolling
  const resumeGallery = () => {
    pausedRef.current = false;
  };

  // Move the gallery with the arrow controls
  const moveGallery = (direction) => {
    const gallery = galleryRef.current;

    if (!gallery) return;

    pauseGallery();

    gallery.scrollBy({
      left: direction * 350,
      behavior: "smooth",
    });

    resumeTimerRef.current = setTimeout(() => {
      resumeGallery();
    }, 650);
  };

  // Pause while the user manually scrolls
  const handleWheel = () => {
    pauseGallery();

    resumeTimerRef.current = setTimeout(() => {
      resumeGallery();
    }, 1000);
  };

  return (
    <div className="painting-gallery">

      <div
        className="art-row"
        ref={galleryRef}
        onMouseEnter={pauseGallery}
        onMouseLeave={resumeGallery}
        onPointerDown={pauseGallery}
        onPointerUp={resumeGallery}
        onPointerCancel={resumeGallery}
        onWheel={handleWheel}
      >
        <div className="art-track">

          {/* Original artwork group */}
          <div className="art-group">
            {artworks.map((art) => (
              <ArtCard
                key={art.id}
                variant="painting"
                image={art.image}
                title={art.title}
                description={art.description}
                price={art.price}
                badge={art.badge}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>

          {/* Duplicate group for continuous scrolling */}
          <div
            className="art-group"
          
          >
            {artworks.map((art) => (
              <ArtCard
                key={`duplicate-${art.id}`}
                variant="painting"
                image={art.image}
                title={art.title}
                description={art.description}
                price={art.price}
                badge={art.badge}
                 onAddToCart={onAddToCart}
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
