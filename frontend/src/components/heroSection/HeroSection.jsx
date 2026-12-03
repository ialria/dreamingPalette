import LinkButton from "../LinkButton";
import PaletteCollage from "../PaletteCollage";
import heroBackground from "../../assets/background.png";   

function HeroSection(){

return <section   data-header-theme="dark"   data-header-fade="#1C0C10"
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

      <LinkButton to="/all-paintings"
      variant="hero" className="hero-content hero-button"
      >
        Explore Collection
      </LinkButton>

    </div>

    {/* Right: Artwork */}
  {/* Right: Painting Palette */}
<div className="hero-content relative w-full">
  <PaletteCollage />
</div>

  </div>
</section>
}

export default HeroSection