
import heroBackground from "../assets/background.png"
import PaintingRow from "../components/PaintingRow"
import ArtCard from "../components/ArtCard";
import img1 from "../assets/girl.jpeg"
import img2 from "../assets/village.jpeg"
import artistImage from "../assets/girl.jpeg"
import PaletteCollage from "../components/PaletteCollage";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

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
                    tracking-[0.3em] text-accent-highlight">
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
    <div className="grid grid-cols-1 gap-12 md:px-12
                    md:grid-cols-2 md:gap-8 lg:gap-12 ">

      {categories.map((category) => (
        <ArtCard
          key={category.id}
          image={category.image}
          title={category.title}
       className="text-accent-highlight"
        />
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

    <section className="cta-section bg-button-text overflow-hidden py-8">
<div className="border bg-background border-button-text mx-8 my-8 cta-section-wrapper rounded-4xl px-6 py-6 text-center">
  <h2 className="font-semibold text-4xl mt-4">
  Bring home a painting that feel like yours.
</h2>
<p className="mt-4">
  Every piece is an original. Once it finds a home, it's gone, so take your time and choose the one that stays with you.
</p>
<div className="flex gap-4 justify-center items-center my-4">
  <button className="bg-accent py-2 px-3 rounded-4xl text-background text-sm font-semibold">Shop all paintings</button>
  <button className="bg-primary-hover rounded-4xl px-3 py-2 text-sm">Ask about a piece</button>
</div>
</div>
    </section>

</main>
  );
}

export default LandingPage