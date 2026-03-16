import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-deep-navy text-slate-300 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-6 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.jpg"
              alt="Shupe Construction & Landscaping"
              className="h-8 w-auto"
            />
            <h3 className="font-display text-lg font-bold">
              Shupe Construction &amp; Landscaping
            </h3>
          </div>
          <p className="text-sm text-slate-400 mb-6">
            Premium craftsmanship for Idaho&apos;s most beautiful outdoor
            spaces. Owner-operated and quality-obsessed since day one.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/p/Shupe-Construction-Landscaping-100089272963647/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"
              aria-label="Facebook"
            >
              <span className="material-symbols-outlined text-sm">link</span>
            </a>
            <a
              href="https://nextdoor.com/pages/shupe-construction-landscaping-meridian-id/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors"
              aria-label="Nextdoor"
            >
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display text-white font-bold mb-6">
            Our Services
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/services"
                className="hover:text-primary-hover transition-colors"
              >
                Landscape Design
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-primary-hover transition-colors"
              >
                Hardscaping &amp; Stone
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-primary-hover transition-colors"
              >
                Custom Fencing
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-primary-hover transition-colors"
              >
                Deck Construction
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-primary-hover transition-colors"
              >
                Lawn Maintenance
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-white font-bold mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link
                href="/about"
                className="hover:text-primary-hover transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-primary-hover transition-colors"
              >
                Our Services
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-primary-hover transition-colors"
              >
                Get an Estimate
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-white font-bold mb-6">
            Contact Us
          </h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-xl">
                location_on
              </span>
              <span>Boise, Eagle &amp; Meridian, Idaho</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-xl">
                phone
              </span>
              <a
                className="hover:text-primary-hover transition-colors"
                href="tel:+12083536622"
              >
                (208) 353-6622
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-xl">
                email
              </span>
              <a
                className="hover:text-primary-hover transition-colors"
                href="mailto:allin1enterprises@deanshupe.com"
              >
                allin1enterprises@deanshupe.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 text-center text-sm text-slate-500">
        <p>
          &copy; {new Date().getFullYear()} Shupe Construction &amp;
          Landscaping. All rights reserved. | License RCE-64595
        </p>
      </div>
    </footer>
  );
}
