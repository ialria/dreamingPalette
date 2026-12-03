
import { CircleLetterC, Mail } from "../components/icons";
import { Link } from "react-router-dom";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
function Footer() {
  return (
    <footer data-header-theme="dark"   data-header-fade="#1C0C10" className="bg-background footer-section px-6 sm:px-10 lg:px-16 pt-14 pb-5">

      {/* Main Footer */}
      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">

        {/* Brand Information */}
        <div className="max-w-md">
          <Link to="/" className="inline-block">
            <h2 className="text-2xl font-semibold tracking-wide text-text-primary">
              Dreaming Palette<span className="text-accent">.</span>
            </h2>
          </Link>

          <p className="text-sm text-primary-subtle tracking-wide mt-4 mb-3 leading-relaxed">
            Art that brings emotion, colour, and imagination into your space.
          </p>

          <p className="text-xs text-text-secondary leading-4">
            Dreaming Palette is a collection of original paintings, each
            created to tell a story and bring a little beauty into everyday
            life. Every piece is made with care, waiting to find a place to
            call home.
          </p>
        </div>

        {/* Footer Navigation */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-10 gap-y-10 flex-1 md:pt-2">

          {/* Explore */}
          <div className="flex flex-col items-start">
            <h3 className="footer-links">Explore</h3>

            <Link className="footer-link" to="/all-paintings">
              All Paintings
            </Link>
            <Link className="footer-link" to="/collections">
              Collections
            </Link>
            <Link className="footer-link" to="/new-arrivals">
              New Arrivals
            </Link>
            <Link className="footer-link" to="/aboutUs">
              About the Artist
            </Link>
          </div>

          {/* Help */}
          <div className="flex flex-col items-start">
            <h3 className="footer-links">Help</h3>

            <Link className="footer-link" to="/faqs">
              FAQs
            </Link>
            <Link className="footer-link" to="/shipping">
              Shipping
            </Link>
            <Link className="footer-link" to="/returns">
              Returns
            </Link>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start">
            <h3 className="footer-links">Get in touch</h3>

            <a
              className="footer-link"
              href="https://instagram.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
            >
             <FaInstagram size={18}/> Instagram 
            </a>

            <a className="footer-link" href="mailto:your-email@example.com">
               <Mail size={18}/>Email us
            </a>
            <a className="footer-link"
  href="https://wa.me/923001234567"
  target="_blank"
  rel="noopener noreferrer"
>
 <FaWhatsapp size={18} /> WhatsApp
</a>
          </div>

        </div>
      </div>

      {/* Footer Bottom */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 border-t border-border-subtle mt-12 pt-5">

        <div className="flex items-center gap-2 text-text-secondary">
          <CircleLetterC size={14} />
          <p className="text-xs tracking-wide">
            2026 Dreaming Palette. All rights reserved.
          </p>
        </div>

        <p className="text-xs tracking-wide text-text-muted">
          Made by hand, shipped with care.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
