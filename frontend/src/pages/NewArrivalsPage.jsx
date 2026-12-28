import { artworks } from "../data/artworks";
import { useEffect, useState } from "react";
import { useCart } from "../customHooks/useCart";
import GalleryCard from "../components/ArtCard/GalleryCard";

function NewArrivalsPage() {
   const { addToCart } = useCart();
  const [currentTime, setCurrentTime] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentTime(Date.now());
    }, 0);

    return () => clearTimeout(timer);
  }, []);

const isNewArtwork = (createdAt) => {
  if (!currentTime || !createdAt) return false;

  const age = currentTime - new Date(createdAt).getTime();
  const thirtyDays = 30 * 24 * 60 * 60 * 1000;

  return age >= 0 && age <= thirtyDays;
};


  const newArrivals = [...artworks].sort(
    (a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
  ).slice(0,4);
  return (
    <div
      data-header-theme="light"
      data-header-fade="var(--color-button-text)"
      className="min-h-screen py-24 bg-button-text"
    >
      <h2 className="text-4xl font-extrabold text-primary my-4 text-center">
        New Arrivals
      </h2>

      <p className="text-center text-secondary-dark text-sm mb-6">
        Discover the latest additions to our collection.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-8 py-8 gap-6">
        {newArrivals.map((art) => (
          <GalleryCard
            key={art.id}
            image={art.image}
            title={art.title}
            description={art.description}
            price={art.price}
            originalPrice={art.originalPrice}
            isSold={art.isSold}
            isNew={isNewArtwork(art.createdAt)}
            onAddToCart={() => addToCart(art)}
          />
        ))}
      </div>
    </div>
  );
}

export default NewArrivalsPage;
