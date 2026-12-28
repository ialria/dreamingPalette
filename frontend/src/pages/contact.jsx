
const WHATSAPP_NUMBER = "923144956758";
const INSTAGRAM_URL = "https://www.instagram.com/your_username/";

const inputStyles =
  "w-full rounded-xl border border-[#E5D8D1] bg-[#FFF6EA] px-4 py-3.5 text-sm text-brand placeholder:text-secondary outline-none transition-all duration-300 focus:border-primary focus:ring-2 focus:ring-primary/20";

function ContactCard({ icon, title, description, href, linkText, iconStyle }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center justify-center rounded-2xl bg-brand px-4 py-8 text-center shadow-lg shadow-brand-dark/15 transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-brand-light hover:shadow-xl hover:shadow-brand-dark/25 sm:px-5 sm:py-10"
    >
      <div
        className={`mb-5 flex size-14 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110 ${iconStyle}`}
      >
        {icon}
      </div>

      <h2 className="mb-2 text-base font-semibold text-button-text">
        {title}
      </h2>

      <p className="text-xs leading-6 text-text-secondary sm:text-sm">
        {description}
      </p>

      <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-button-text transition-all duration-300 group-hover:gap-3">
        {linkText}
        <span aria-hidden="true">→</span>
      </span>
    </a>
  );
}

function ContactUsPage() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const whatsappMessage =
      `Hello Dreaming Palette!\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Subject: ${subject}\n\n` +
      `Message:\n${message}`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  }

  return (
    <main
      data-header-theme="light"
      data-header-fade="var(--color-button-text)"
      className="min-h-screen bg-button-text"
    >
      <section className="px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* Contact Information */}
            <div className="flex flex-col justify-center">
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-secondary">
                We'd Love to Hear From You
              </p>

              <h1 className="mb-5 text-4xl font-semibold leading-tight text-brand sm:text-5xl lg:text-6xl">
                Let's Connect<span className="text-primary">.</span>
              </h1>

              <p className="mb-9 max-w-lg text-sm leading-8 text-secondary-dark sm:text-base">
                Every artwork has a story, and we'd love to hear yours.
                Whether you have a question about a painting or need
                assistance choosing the right piece, we're here to help.
              </p>

              {/* Contact Cards */}
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                <ContactCard
                  title="WhatsApp"
                  description="Have a question? Send us a message directly."
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  linkText="Message Us"
                  iconStyle="bg-[#DCE8D5] text-[#315B3C]"
                  icon={
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="size-7"
                      aria-hidden="true"
                    >
                      <path d="M12.04 2C6.5 2 2 6.48 2 12c0 1.77.47 3.43 1.29 4.87L2 22l5.25-1.38A10 10 0 1 0 12.04 2Zm0 18.2c-1.57 0-3.11-.42-4.44-1.22l-.32-.19-3.12.82.83-3.04-.21-.33A8.2 8.2 0 1 1 12.04 20.2Zm4.5-6.14c-.25-.13-1.47-.73-1.7-.81-.23-.08-.4-.13-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.13-1.05-.39-2-.1-.74-.69-1.24-1.55-1.38-1.81-.15-.25-.02-.39.11-.52.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.08s.9 2.41 1.03 2.58c.12.17 1.76 2.69 4.26 3.77.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
                    </svg>
                  }
                />

                <ContactCard
                  title="Instagram"
                  description="Explore our artwork and follow our journey."
                  href={INSTAGRAM_URL}
                  linkText="Visit Instagram"
                  iconStyle="bg-[#EBD9D5] text-[#793D4D]"
                  icon={
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="size-7"
                      aria-hidden="true"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="18" cy="6" r="0.8" fill="currentColor" />
                    </svg>
                  }
                />
              </div>

              {/* Supporting Text */}
              <div className="mt-9 flex items-start gap-4">
                <span className="mt-1 h-10 w-0.5 shrink-0 rounded-full bg-primary" />

                <p className="max-w-md text-sm leading-7 text-secondary-dark">
                  Your thoughts, questions and appreciation mean a lot
                  to us. We look forward to connecting with you.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-3xl bg-button-text p-6 shadow-2xl shadow-brand/10 transition-shadow duration-300 hover:shadow-brand/20 sm:p-8 md:p-10">

              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-secondary">
                Contact
              </p>

              <h2 className="mb-4 text-2xl font-semibold text-brand sm:text-3xl">
                Get In Touch<span className="text-primary">.</span>
              </h2>

              <p className="mb-8 text-sm leading-7 text-secondary-dark">
                Have something on your mind? Fill in the details
                below and reach out to us.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-brand"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                    className={inputStyles}
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-brand"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                    className={inputStyles}
                  />
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-brand"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What is your message about?"
                    required
                    className={inputStyles}
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-brand"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    required
                    className={`${inputStyles} resize-y`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-background px-6 py-4 text-sm font-semibold text-button-text shadow-lg shadow-brand/15 transition-all duration-300 hover:bg-button-primary-hover hover:shadow-xl hover:shadow-brand/20 active:translate-y-0"
                >
                  Send Message

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>

                <p className="text-center text-xs leading-6 text-secondary">
                  Your message will open in WhatsApp for you to send.
                </p>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}

export default ContactUsPage;
