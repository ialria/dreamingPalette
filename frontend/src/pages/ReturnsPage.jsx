
function ReturnsPage() {

 const policySections = [
    {
      number: "01",
      title: "All Sales Are Final",
      paragraphs: [
        "Every purchase made through Dreaming Palette is considered final. We do not accept returns, exchanges, or cancellations due to a change of mind, personal preference, or an incorrect selection made at the time of purchase.",
        "We encourage you to take your time exploring our collection and carefully review your chosen artwork before completing your order."
      ]
    },
    {
      number: "02",
      title: "No Refund Policy",
      paragraphs: [
        "Please be aware that Dreaming Palette does not offer voluntary refunds on completed purchases. Payments cannot be refunded simply because a customer changes their mind or decides they no longer wish to keep their selected artwork.",
        "This policy remains subject to any refunds or other remedies required under applicable consumer protection laws."
      ]
    },
    {
      number: "03",
      title: "Review Before You Order",
      paragraphs: [
        "We want you to feel confident about your choice. Before placing an order, please take a moment to review the information provided on the artwork's product page, including:"
      ],
      points: [
        "Artwork images and design.",
        "Product dimensions and specifications.",
        "Whether the artwork is an original painting or a print.",
        "Product description and listed price.",
        "Any additional details provided with the artwork."
      ],
      ending:
        "Please keep in mind that colours may appear slightly different depending on your device, screen settings, and display characteristics."
    },
    {
      number: "04",
      title: "Customer Responsibility",
      paragraphs: [
        "Customers are responsible for reviewing the available product information and ensuring that their chosen artwork meets their preferences and requirements before completing a purchase.",
        "Dreaming Palette is not responsible for personal preferences, changes of mind, or selection errors made by customers. Nothing in this policy excludes responsibilities or remedies that cannot legally be excluded under applicable law."
      ]
    },
    {
      number: "05",
      title: "Questions Before Ordering",
      paragraphs: [
        "We understand that choosing artwork is a personal decision. If you would like to know more about a painting, its dimensions, design, or other product details, we are always happy to help.",
        "Please feel free to contact us before placing your order so you can make your purchase with confidence."
      ]
    }
  ];


  return (
    <main
      data-header-theme="light"
      data-header-fade="var(--color-button-text)"
      className="min-h-screen bg-button-text"
    >
      {/* Page Header */}
      <section className="px-6 pt-28 pb-16 md:pt-36 md:pb-20 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-secondary mb-5">
          Customer Information
        </p>

        <h1 className="text-3xl md:text-5xl font-semibold text-brand mb-5">
          Returns & Refunds Policy
        </h1>

        <p className="max-w-2xl mx-auto text-sm md:text-base leading-8 text-secondary-dark">
          We want every customer to feel informed and confident when
          choosing artwork from our collection. Please take a moment
          to review our policy before placing an order.
        </p>
      </section>

      {/* Policy Content */}
      <section className="max-w-4xl mx-auto px-6 pb-24">

        {/* Policy Notice */}
        <div className="bg-brand rounded-2xl px-7 py-9 md:px-10 md:py-11 mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-primary-light mb-4">
            Please Note
          </p>

          <h2 className="text-2xl md:text-3xl font-semibold text-button-text mb-4">
            All Sales Are Final
          </h2>

          <p className="max-w-xl mx-auto text-sm leading-7 text-text-secondary">
            We do not offer voluntary returns, exchanges, or refunds
            for changes of mind, personal preferences, or incorrect
            selections made by customers. This policy remains subject
            to rights and remedies that cannot legally be excluded.
          </p>
        </div>

      
<div className="space-y-10 md:space-y-12">
  {policySections.map((section) => (
    <div
      key={section.number}
      className="border-b border-border-subtle pb-9 last:border-0"
    >
      {/* Section Heading */}
      <div className="flex items-center gap-4 mb-5">
        <span className="flex shrink-0 items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-brand text-button-text text-sm md:text-base font-semibold tracking-wider">
          {section.number}
        </span>

        <h2 className="text-xl md:text-2xl font-semibold text-brand">
          {section.title}
        </h2>
      </div>

      {/* Section Content */}
      <div className="pl-0 md:pl-[4.5rem] space-y-4">
        {section.paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className="text-sm md:text-base leading-8 text-secondary-dark"
          >
            {paragraph}
          </p>
        ))}

        {section.points && (
          <ul className="space-y-3 pl-5 list-disc marker:text-primary">
            {section.points.map((point, index) => (
              <li
                key={index}
                className="text-sm md:text-base leading-7 text-secondary-dark"
              >
                {point}
              </li>
            ))}
          </ul>
        )}

        {section.ending && (
          <p className="text-sm md:text-base leading-8 text-secondary-dark">
            {section.ending}
          </p>
        )}
      </div>
    </div>
  ))}
</div>

      </section>

    </main>
  );
}

export default ReturnsPage;
