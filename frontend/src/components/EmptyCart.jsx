import cart from "../assets/cart.png"
import { Link } from "react-router-dom";

function EmptyCart() {
  return (
    <section data-header-theme="light" data-header-fade="light"
      className="flex min-h-[65vh] items-center justify-center bg-button-text px-5 py-28 sm:px-6 "
    >
      <div className="mx-auto flex w-full max-w-xl flex-col items-center text-center">


        {/* Heading */}
        <h1 className="text-3xl font-semibold tracking-tight text-brand sm:text-4xl md:text-5xl">
          Well... this is awkward
          <span className="text-primary">.</span>
        </h1>

        {/* Empty Cart Illustration */}
        <div className="my-5 flex justify-center sm:my-7">
          <img
            src={cart}
            alt="A sad burgundy shopping bag mascot"
            className="h-52 w-auto object-contain sm:h-64 md:h-72"
          />
        </div>

        {/* Message */}
        <h2 className="text-xl font-semibold text-brand sm:text-2xl">
          I was expecting some art!
        </h2>

        <p className="mt-3 max-w-md text-xs leading-7 text-secondary-dark sm:text-sm sm:leading-8">
          Your cart is feeling a little empty.
          Maybe it just hasn't found its perfect painting yet?
        </p>

        {/* CTA */}
        <Link
          to="/all-paintings"
          className="group mt-7 inline-flex items-center gap-3 rounded-full bg-button-primary px-7 py-3.5 text-xs font-semibold text-button-text shadow-lg shadow-brand/15 transition-all duration-300 hover:-translate-y-1 hover:bg-button-primary-hover hover:shadow-xl hover:shadow-brand/20 sm:mt-8 sm:px-9 sm:py-4 sm:text-sm"
        >
          Find Something Beautiful

          <svg
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M5 12h14m-6-6 6 6-6 6"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>

        {/* Closing Line */}
        <p className="mt-7 text-[11px] text-secondary sm:mt-8 sm:text-xs">
          Your walls called. They want something new!
        </p>

      </div>
    </section>
  );
}

export default EmptyCart;
