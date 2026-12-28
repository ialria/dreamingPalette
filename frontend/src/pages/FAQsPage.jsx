import { useState } from "react";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-border-subtle">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer group"
      >
        <span className="text-base md:text-lg font-medium text-brand transition-colors duration-300 group-hover:text-primary">
          {question}
        </span>

        <span
          className={`flex shrink-0 items-center justify-center w-8 h-8 rounded-full border border-border-subtle text-primary text-xl transition-all duration-300 ${
            isOpen
              ? "rotate-45 bg-brand text-button-text border-brand"
              : "rotate-0"
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <div aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden min-h-0">
          <p className="text-sm md:text-base leading-7 text-secondary-dark pb-6 pr-10">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}

function FAQsPage(){

const faqs = [
  {
    question: "Are the paintings original artworks or prints?",
    answer:
      "We offer both original paintings and art prints. Each artwork's product description specifies whether it is an original piece or a print.",
  },
  {
    question: "Are the paintings delivered framed or unframed?",
    answer:
      "All paintings are delivered unframed, giving you the freedom to choose a frame that complements your personal style and space.",
  },
  {
    question: "Do you offer nationwide delivery?",
    answer:
      "Yes! We offer delivery across Pakistan, so you can enjoy our artwork wherever you are in the country.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes approximately 1–2 weeks, depending on your location and order processing time.",
  },
  // {
  //   question: "How can I place an order?",
  //   answer:
  //     "Browse our collection, select your preferred artwork, add it to your cart, and follow the checkout process to place your order.",
  // },
  {
    question: "How should I care for my painting?",
    answer:
      "Keep your artwork away from direct sunlight, excessive moisture, and harsh cleaning products. Handle it carefully to preserve its appearance.",
  },
  {
    question: "What if my artwork arrives damaged?",
    answer:
      "Please visit our Returns page for information about damaged artwork and the steps to follow if your order arrives in unsatisfactory condition.",
  },
];


   return (
    <main
      data-header-theme="light"
      data-header-fade="var(--color-button-text)"
      className="min-h-screen bg-button-text py-24"
    >
      {/* Page Heading */}
      <section className="px-6 text-center mb-14 md:mb-20">
        <p className="text-xs uppercase tracking-[0.25em] text-secondary mb-4">
          Here to Help
        </p>

        <h1 className="text-3xl md:text-5xl font-semibold text-brand mb-5">
          Frequently Asked Questions
        </h1>

        <p className="max-w-xl mx-auto text-sm md:text-base leading-7 text-secondary-dark">
          Everything you need to know about our artworks, orders, and delivery.
        </p>
      </section>

      {/* FAQ Questions */}
      <section className="w-full max-w-3xl mx-auto px-6 md:px-8">
        {faqs.map((faq, index) => (
          <FAQItem
            key={index}
            question={faq.question}
            answer={faq.answer}
          />
        ))}
      </section>

      {/* Contact Section */}
  <section className="mt-20 px-6 py-16 md:py-20 text-center ">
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




export default FAQsPage;