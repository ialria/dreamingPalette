
import { Link } from "react-router-dom";

function ShippingDeliveryPage() {
  return (
    <main
      className="bg-button-text text-brand"
    >
      {/* Hero */}
      <section   data-header-theme="light" data-header-fade="--color-button-text"
     className="px-6 pb-16 pt-32 text-center sm:pb-20 md:pt-40">
       

        <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Shipping & Delivery
          <span className="text-primary">.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-secondary-dark sm:text-base">
          Every artwork deserves a thoughtful journey.
          We carefully prepare your order and bring a little
          piece of art closer to your home.
        </p>
      </section>

      {/* Delivery Highlights */}
    
{/* Delivery Highlights */}

{/* Delivery Highlights */}
<section  data-header-theme="light" data-header-fade="--color-button-text" className="px-6 pb-20 sm:pb-24">
  <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">

    {/* Delivery Time */}
    <div className="group flex flex-col items-center rounded-[2rem] bg-brand px-6 py-9 text-center text-button-text shadow-[0_15px_40px_-18px_rgba(28,12,16,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_-15px_rgba(28,12,16,0.35)] sm:px-7 sm:py-10">

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#82947A]/20 text-[#B7C9A8] transition-transform duration-500 group-hover:scale-110">
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" strokeWidth="1.5" />
          <path d="M12 7v5l3 2" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>

      <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-[#C9B5B0]">
        Estimated delivery
      </p>

      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        1–2 Weeks
      </h2>

      <p className="mt-4 max-w-xs text-sm leading-7 text-[#D6C5C0]">
        Your artwork will generally arrive within one to two weeks of placing your order.
      </p>
    </div>

    {/* Nationwide Delivery */}
    <div className="group flex flex-col items-center rounded-[2rem] bg-brand px-6 py-9 text-center text-button-text shadow-[0_15px_40px_-18px_rgba(28,12,16,0.3)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_45px_-15px_rgba(28,12,16,0.35)] sm:px-7 sm:py-10">

      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#A9684F]/20 text-[#D9A58C] transition-transform duration-500 group-hover:scale-110">
        <svg className="h-10 w-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="7.5" cy="18.5" r="1.5" strokeWidth="1.5" />
          <circle cx="17.5" cy="18.5" r="1.5" strokeWidth="1.5" />
        </svg>
      </div>

      <p className="mb-2 text-xs font-medium uppercase tracking-[0.25em] text-[#C9B5B0]">
        Delivery coverage
      </p>

      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Nationwide
      </h2>

      <p className="mt-4 max-w-xs text-sm leading-7 text-[#D6C5C0]">
        We deliver across Pakistan, bringing our artwork to customers nationwide.
      </p>
    </div>

  </div>
</section>



      {/* Free Delivery Banner */}

{/* Free Delivery Banner */}
<section  data-header-theme="light" data-header-fade="--color-button-text" className="px-6 pb-24 sm:pb-28">
  <div className="mx-auto flex max-w-5xl flex-col items-center gap-7 rounded-[2rem] bg-[#E9D8CE] px-7 py-12 text-center shadow-[0_15px_45px_-20px_rgba(28,12,16,0.22)] transition-shadow duration-300 hover:shadow-[0_20px_55px_-15px_rgba(28,12,16,0.25)] sm:px-12 sm:py-14">

    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-[#F1D9B8] shadow-lg shadow-brand/15">
      <svg
        className="h-10 w-10"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="7.5" cy="18.5" r="1.5" strokeWidth="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" strokeWidth="1.5" />
      </svg>
    </div>

    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
        A little something extra
      </p>

      <h2 className="text-3xl font-semibold text-brand sm:text-4xl">
        Delivery is on us.
      </h2>

      <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-secondary-dark">
        Enjoy complimentary delivery on your artwork orders across Pakistan.
      </p>
    </div>

    <span className="rounded-full bg-brand px-6 py-2 text-xs font-medium tracking-wide text-button-text">
      Complimentary Nationwide Delivery
    </span>

  </div>
</section>


      {/* How Delivery Works */}
  
{/* How Delivery Works */}
<section  data-header-theme="dark" data-header-fade="--color-background" className="bg-background px-6 py-24 sm:py-28">
  <div className="mx-auto max-w-5xl">

    <div className="mb-16 text-center">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-secondary-light">
        From our studio to your home
      </p>

      <h2 className="text-3xl font-semibold text-button-text sm:text-4xl">
        How Delivery Works
        <span className="text-primary-light">.</span>
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-text-secondary">
        From the moment you place your order, we take care of the details.
      </p>
    </div>

    <div className="grid gap-12 md:grid-cols-3">
      {[
        {
          number: "01",
          title: "Order Placed",
          description: "Once your order is placed, we begin preparing it for its journey.",
        },
        {
          number: "02",
          title: "Careful Packaging",
          description: "Your artwork is carefully prepared and packaged before dispatch.",
        },
        {
          number: "03",
          title: "Delivered to You",
          description: "Your order makes its way to your doorstep, wherever you are in Pakistan.",
        },
      ].map((step) => (
        <div key={step.number} className="group flex flex-col items-center text-center">

          <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#80616E]/40 bg-[#3B1421] text-2xl font-semibold text-[#E9D8CE] shadow-lg shadow-black/10 transition-all duration-300 group-hover:scale-110 ">
            {step.number}
          </div>

          <h3 className="mb-3 text-xl font-semibold text-button-text">
            {step.title}
          </h3>

          <p className="max-w-xs text-sm leading-7 text-text-secondary">
            {step.description}
          </p>

        </div>
      ))}
    </div>
  </div>
</section>


      {/* Delivery Policy */}
      <section  data-header-theme="light" data-header-fade="--color-button-text" className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-secondary">
              Good to know
            </p>

            <h2 className="text-3xl font-semibold sm:text-4xl">
              Delivery Policy
              <span className="text-primary">.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-secondary-dark">
              A few things to keep in mind when
              placing your order.
            </p>
          </div>

          <div className="divide-y divide-border-subtle">
            <div className="py-7">
              <h3 className="mb-3 text-lg font-semibold">
                Delivery Timeframe
              </h3>
              <p className="text-sm leading-7 text-secondary-dark">
                Orders generally take 1–2 weeks to arrive.
                This is an estimated timeframe and may vary
                depending on your location and delivery
                circumstances.
              </p>
            </div>

            <div className="py-7">
              <h3 className="mb-3 text-lg font-semibold">
                Nationwide Delivery
              </h3>
              <p className="text-sm leading-7 text-secondary-dark">
                We currently offer delivery across Pakistan.
                Please make sure your delivery address and
                contact details are accurate when placing
                your order.
              </p>
            </div>

            <div className="py-7">
              <h3 className="mb-3 text-lg font-semibold">
                Packaging & Care
              </h3>
              <p className="text-sm leading-7 text-secondary-dark">
                Each artwork is carefully prepared and
                packaged before dispatch to help protect
                it during transit.
              </p>
            </div>

            <div className="py-7">
              <h3 className="mb-3 text-lg font-semibold">
                Delivery Delays
              </h3>
              <p className="text-sm leading-7 text-secondary-dark">
                Although we aim to meet the estimated
                delivery timeframe, unexpected circumstances
                or courier delays may occasionally affect
                delivery.
              </p>
            </div>

            <div className="py-7">
              <h3 className="mb-3 text-lg font-semibold">
                Damaged or Incorrect Orders
              </h3>
              <p className="text-sm leading-7 text-secondary-dark">
                If your artwork arrives damaged or you
                receive an incorrect order, please contact
                us as soon as possible with photographs
                of the package and artwork so we can
                look into the issue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
     

        <section   data-header-theme="light" data-header-fade="--color-button-text" className=" px-6 py-16 md:py-20 text-center ">
  <div className="max-w-xl mx-auto bg-brand p-10 rounded-4xl">
    <p className="text-xs uppercase tracking-[0.25em] text-primary-light mb-4">
      We're Here for You
    </p>

    <h2 className="text-2xl md:text-3xl font-semibold text-button-text mb-4">
      Still have questions?
    </h2>

    <p className="text-sm md:text-base leading-7 text-text-secondary mb-8 max-w-md mx-auto">
      We would love to hear from you. Get in touch with us
      and we will be happy to assist you.
    </p>

    <a
      href="/contact"
      className="inline-flex items-center justify-center rounded-full bg-button-text px-9 py-3 text-sm font-medium text-brand transition-all duration-300 hover:bg-brand-hover hover:-translate-y-1"
    >
      Contact Us
    </a>
  </div>
</section>
    </main>
  );
}

export default ShippingDeliveryPage;
