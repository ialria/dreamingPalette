import {artworks} from "../data/artworks";
import {useCart} from "../customHooks/useCart";
import GalleryCard from "../components/ArtCard/GalleryCard";

function OriginalPaintingsPage()
{
const {addToCart}=useCart();

    return (
        <div data-header-theme="light" data-header-fade="var(--color-button-text)" className="py-24 bg-button-text">
<h2 className="text-4xl font-extrabold text-primary my-4 text-center
">Original Artworks</h2>
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 px-8 py-8 gap-6">
{artworks.filter((art)=>art.type==="Original").map((art)=>(
  <GalleryCard
  key={art.id}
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
        </div>
    );
}

export default OriginalPaintingsPage