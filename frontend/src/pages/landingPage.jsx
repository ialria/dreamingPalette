
import heroBackground from "../assets/background.png"
import PaintingRow from "../components/PaintingRow"
import ArtCard from "../components/ArtCard";
import img1 from "../assets/girl.jpeg"
import img2 from "../assets/village.jpeg"
import artistImage from "../assets/girl.jpeg"
import PaletteCollage from "../components/PaletteCollage";
import { ArrowRight,MessageCircle, ArrowUpRight } from "../components/icons";
import { Link } from "react-router-dom";

function LandingPage() {

  const categories=[ { id: 1, image: img1, title: "The Quiet Bloom" },
    { id: 2, image: img2, title: "Golden Hour" },]
    
  return (
 <main>

  {/* hero-section */}

<section
  className="relative pt-12 isolate overflow-hidden bg-brand"
  style={{
    backgroundImage: `
  
      url(${heroBackground})
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Soft overlay to unify the background */}
  <div className="absolute inset-0 bg-brand/35" />

  {/* Hero content */}
  <div className="relative z-10 mx-auto grid
                  max-w-7xl grid-cols-1
                  items-center gap-10
                  px-6 py-12
                  md:grid-cols-2 md:gap-12
                  md:px-10 md:py-12">

    {/* Left: Text */}
    <div className="flex flex-col items-start md:-translate-y-6">

      <h1 className="hero-content hero-title
                     mb-5 text-accent-highlight
                     text-[clamp(4rem,9vw,8rem)]
                     font-bold uppercase tracking-widest">
        Reverie<span className="text-accent">.</span>
      </h1>

      <p className="hero-content hero-description
                    max-w-md text-sm leading-7">
        A collection of paintings for the dreamers,
        the observers, and those who find beauty
        in the little things.
      </p>

      <button
        className="hero-button hero-content mt-8
                   rounded-full bg-accent
                   px-6 py-3 text-sm
                   tracking-wider text-text-inverse"
      >
        Explore Collection
      </button>

    </div>

    {/* Right: Artwork */}
  {/* Right: Painting Palette */}
<div className="hero-content relative w-full">
  <PaletteCollage />
</div>

  </div>
</section>


<section className="featured-section bg-button-text py-20 md:py-28">

  {/* Section introduction */}
  <div className="mx-auto max-w-7xl px-6 md:px-10 mb-12">

    <p className="mb-3 text-xs font-semibold uppercase
                  tracking-[0.3em] text-primary">
      Discover the collection
    </p>

    <h2 className="font-normal text-brand
                   text-[clamp(2.8rem,5vw,4.8rem)]
                   leading-tight tracking-tight">
      A Curated Selection
    </h2>

    <p className="mt-3 text-sm font-medium
                  tracking-wide text-secondary-dark">
      Art worth a closer look.
    </p>

    <p className="mt-5 max-w-xl text-xs
                 text-[#634B50]">
      Each work begins by hand and is made as a singular
      object — layered, imperfect, and alive with the
      marks of its making.
    </p>

    {/* Decorative divider */}
    <div className="mt-8 h-px w-60 bg-decoration decoration-line" />

  </div>

  {/* Horizontal gallery */}
  <PaintingRow />

  {/* Bottom note */}
  <div className="mx-auto max-w-7xl px-6 md:px-10 mt-10">
    <p className="text-[10px] uppercase tracking-[0.25em]
                  text-secondary-dark">
      A little beauty, collected and kept.
    </p>
  </div>

</section>


<section className="categories bg-brand px-6 py-20 md:px-10 md:py-28">

  <div className="mx-auto max-w-7xl">

    {/* Section Introduction */}
    <div className="mb-12 text-center md:mb-16">

      <p className="mb-3 text-xs font-semibold uppercase
                    tracking-[0.3em] text-accent">
        Explore our collections
      </p>

      <h2 className="font-serif text-[clamp(2.5rem,5vw,4.5rem)]
                     font-normal leading-tight ">
        Art for Every Way of Seeing.
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm
                   text-white/65">
        Discover one-of-a-kind creations and timeless prints,
        each bringing a little beauty into your world.
      </p>

    </div>

    {/* Category Cards */}
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-7 px-8 max-w-4xl mx-auto">
        {categories.map((category) => (
          <Link
            key={category.title}
            to={category.link}
            className="category-card group"
          >
            <img
              src={category.image}
              alt={category.alt}
              className="category-image"
            />

            <div className="category-overlay" />

            <div className="category-content">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-accent-highlight/80">
                  {category.subtitle}
                </p>

                <h3 className="font-serif text-3xl text-white sm:text-4xl lg:text-5xl">
                  {category.title}
                </h3>
              </div>

              <span className="category-arrow">
                <ArrowUpRight size={20} />
              </span>
            </div>
          </Link>
        ))}
      </div>

  </div>

</section>


<section className="featured-section bg-button-text py-20 md:py-28">

  {/* Section introduction */}
  <div className="mx-auto max-w-7xl px-6 md:px-10 mb-12">

    <p className="mb-3 text-xs font-semibold uppercase
                  tracking-[0.3em] text-primary">
      Just Arrived
    </p>

    <h2 className="font-serif font-normal text-brand
                   text-[clamp(2.8rem,5vw,4.8rem)]
                   leading-tight tracking-tight">
      Fresh from the studio
    </h2>

    <p className="mt-5 max-w-xl text-xs
                 text-[#634B50]">
  A collection of new expressions, waiting to find their place in your world.
    </p>

    {/* Decorative divider */}
    <div className="mt-8 h-px w-60 bg-decoration decoration-line" />

  </div>

  {/* Horizontal gallery */}
  <PaintingRow />

  {/* Bottom note */}
  <div className="mx-auto max-w-7xl px-6 md:px-10 mt-10">
    <p className="text-[10px] uppercase tracking-[0.25em]
                  text-secondary-dark">
      A little beauty, collected and kept.
    </p>
  </div>

</section>


{/* about the artist */}
<section className="bg-accent-highlight overflow-hidden">

      <div className="mx-auto grid max-w-7xl
                      grid-cols-1 items-center
                      md:grid-cols-2">

        {/* Text Content */}
        <div className="order-1 px-6 py-16
                        md:order-2 md:px-12
                        lg:px-20 lg:py-24">

          <p className="mb-4 text-xs font-semibold uppercase
                        tracking-[0.3em] text-primary">
            The story behind the art
          </p>

          <h2 className="font-serif font-normal
                         text-brand
                         text-[clamp(2.8rem,5vw,4.5rem)]
                         leading-tight tracking-tight">
            The Hands
            <br />
            Behind the Art.
          </h2>

          <div className="my-7 h-px w-50 bg-primary/75" />

          <h3 className="font-serif text-xl
                         font-normal text-primary">
            Every canvas has a story.
          </h3>

          <p className="mt-5 max-w-lg text-sm
                      leading-5 text-[#634B50]">
            Behind every brushstroke is a story, a feeling,
            and a moment worth remembering. Through a love
            for colours, textures, and the beauty of
            everyday moments, each artwork captures
            something beyond what the eye can see.
          </p>

          <p className="mt-4 max-w-lg text-sm
                        leading-5 text-[#634B50]">
            Each piece is an invitation to pause, look
            closer, and discover a little beauty in
            the ordinary.
          </p>

          <button className="mt-8 border font-semibold
                             px-7 py-3 text-xs uppercase
                             tracking-[0.2em]
                             transition-all duration-300
                             hover:bg-success hover:text-white bg-accent-cool rounded-4xl">
            Discover the Artist
          </button>

        </div>

        {/* Artist Image */}
        <div className="order-2 px-6 pb-16
                        md:order-1 md:px-12
                        md:py-20 lg:px-20">

          <div className="artist-image-wrapper">

            {/* Decorative background layer */}
            <div className="artist-image-backdrop" />

            {/* Decorative frame */}
           
<div className="artist-image-wrapper">

  {/* Background decorative circle */}
  <div className="artist-deco-circle" />

  {/* Soft background shape */}
  <div className="artist-deco-blob" />

  {/* Decorative outlined circle */}
  <div className="artist-outline-circle" />

  {/* Small decorative dots */}
  <div className="artist-deco-dots">✳</div>

  {/* Image frame */}
  <div className="artist-image-frame" />

  {/* Main image */}
  <img
    src={artistImage}
    alt="The artist behind Reverie"
    loading="lazy"
    className="artist-image"
  />



</div>


        </div>

      </div>
</div>
    </section>

    <section className="bg-accent-highlight px-4 py-12 sm:px-8 sm:py-16 lg:px-16 lg:py-20">

      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-primary/30 bg-background px-6 py-14 text-center shadow-xl sm:px-12 sm:py-16 lg:px-20 lg:py-20">

        {/* Decorative details */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-decoration/20" />
        <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-decoration/20" />
        <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full border border-decoration/20" />

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-3xl">

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Find your forever piece
          </p>

          <h2 className="font-serif text-3xl font-medium leading-tight tracking-tight text-text-primary sm:text-4xl lg:text-6xl">
            Bring home a painting
            <span className="block italic text-primary-subtle">
              that feels like yours.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-text-secondary sm:text-base">
            Every piece is an original, created with care and waiting for a
            place to call home. Take your time, explore the collection, and
            discover the one that speaks to you.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">

            <Link
              to="/categories"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-background transition-all duration-300 hover:-translate-y-1 hover:bg-text-accent sm:w-auto"
            >
              Shop all paintings
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary-subtle/50 bg-transparent px-7 py-3.5 text-sm font-medium text-text-primary transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface sm:w-auto"
            >
              <MessageCircle size={16} />
              Ask about a piece
            </Link>

          </div>

      

        </div>
      </div>
    </section>

</main>
  );
}

export default LandingPage