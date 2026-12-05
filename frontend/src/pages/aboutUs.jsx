import splash from "../assets/splash.png";
import aboutImg from "../assets/aboutUs.jpg";

function AboutUsPage() {
  return (
    <section
      data-header-theme="light"
      data-header-fade="var(--color-button-text)"
      className="bg-button-text py-24 px-4 overflow-x-clip flex flex-col items-center"
    >
      <h2 className="text-center text-background-alt font-bold text-3xl sm:text-4xl ">
        Meet the Artist
      </h2>

      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start px-2 sm:px-6 py-8">

        {/* Desktop image */}
        <div className="about-wrapper relative hidden lg:block">
          <div className="blur-Img-wrapper">
            <img src={aboutImg} className="about-Img-blur" alt="" />
          </div>

          <div className="about-Img-wrapper">
            <img src={aboutImg} className="about-Img" alt="Portrait of artist Tooba Khan" />
          </div>
        </div>

        {/* Artist description */}
        <div className="w-full max-w-3xl px-2 sm:px-4 text-center lg:text-left">

          <p className="text-background text-base leading-relaxed">
            I’m Tooba Khan, the artist behind dreamingpallete. With a Bachelor
            of Fine Arts behind me, my work lives at the crossroads of memory,
            landscape, and quiet emotion. While academic training taught me how
            to look closely and build form, painting is how I hold onto the
            feelings that words can’t quite keep.
          </p>

          {/* Mobile image */}
          <div className="about-wrapper relative mx-auto block lg:hidden my-8">
            <div className="blur-Img-wrapper">
              <img src={aboutImg} className="about-Img-blur" alt="" />
            </div>

            <div className="about-Img-wrapper">
              <img src={aboutImg} className="about-Img" alt="Portrait of artist Tooba Khan" />
            </div>
          </div>

          <p className="text-background my-5 text-base leading-relaxed">
            Much of my practice centers on nostalgia and a longing for
            belonging. I’m drawn to fleeting moments, old memories, and familiar
            atmospheres that stay tucked inside us long after they pass. For me,
            putting paint on canvas is a way of preserving those quiet threads,
            turning memory into something tangible, tender, and still. Alongside
            that emotional pull, I love painting landscapes that offer a visual
            sense of calm. Whether it’s open space, shifting light, or a quiet
            horizon, I want the places I paint to feel like a breath of fresh
            air somewhere the eye can rest and the noise of the day can slow
            down.
          </p>

          <p className="text-background my-5 text-base leading-relaxed">
            While I explore different textures and compositions, oil paint
            remains closest to my heart, the medium I keep coming back to when I
            want depth, warmth, and time to sit with an image.
          </p>

          <p className="text-background my-5 text-base leading-relaxed">
            I create for anyone who feels deeply, remembers vividly, or simply
            needs a quiet space to pause. My hope is that my paintings feel like
            a gentle sanctuary a place to linger, breathe, and recognize a
            feeling you thought you’d forgotten.
          </p>
        </div>
      </div>
<div className="thank-you-wrapper w-full relative my-8 lg:my-24">
   <div className="splash-wrapper">
          <img src={splash} className="splash" alt=""/>
        </div>
<div className="thank-you-call w-full max-w-2xl mx-auto mt-8 py-6 px-6 sm:px-12 rounded-3xl sm:rounded-full text-center bg-background">
       
        <p className="text-button-text md:text-sm text-xs leading-relaxed">
          Thank you for being here and for letting me share this work with
          you.
        </p>
      </div>
</div>
      
    </section>
  );
}

export default AboutUsPage;
