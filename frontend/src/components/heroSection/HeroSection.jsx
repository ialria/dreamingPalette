
import LinkButton from "../LinkButton";
import heroImage from "../../assets/heroImage.jpeg";

function HeroSection() {
  return (
    <section
      data-header-theme="hero"
      data-header-fade="transparent"
      className="hero-section"
    >
      {/* Background image */}
      <div
        className="hero-background"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
        role="img"
        aria-label="A painting of flowers"
      />

      {/* Burgundy overlay */}
      <div
        className="hero-overlay"
        aria-hidden="true"
      />

      {/* Hero content */}
      <div className="hero-content">
        <p className="hero-eyebrow">
          Original artwork · A world of imagination
        </p>

        <h1 className="hero-title">
          Reverie<span>.</span>
        </h1>

        <p className="hero-text">
          A collection of paintings for the dreamers,
          the observers, and those who find beauty
          in the little things.
        </p>

        <LinkButton to="/all-paintings" variant="hero">
          Explore Collection
        </LinkButton>
      </div>
    </section>
  );
}

export default HeroSection;
