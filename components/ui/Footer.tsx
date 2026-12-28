import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/book", label: "Book Now" },
  { href: "/contact", label: "Contact" },
];

const serviceLinks = [
  { href: "/treatments", label: "Anti Aging & Skin Rejuvenation" },
  { href: "/treatments", label: "Pigmentation & Uneven Skin Tone" },
  { href: "/treatments", label: "Acne & Acne Scars" },
  { href: "/treatments", label: "Rosacea & Sensitive Skin" },
];

const circleLinks = [
  { href: "/circles", label: "Tuesday Morning Circle" },
  { href: "/circles", label: "Thursday Evening Circle" },
];

const retreatLinks = [
  { href: "/retreats", label: "Monthly Signature Retreat" },
];

export default function Footer() {
  return (
    <footer
      className="pt-20 pb-8"
      style={{ background: "var(--color-dark)", color: "rgba(244,255,234,0.65)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 pb-16"
          style={{ borderBottom: "1px solid rgba(172,235,163,0.15)" }}>

          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Image
                src="/Logo/LK_LOGO_425C.png"
                alt="Lilly Kai Wellness Center"
                height={44}
                width={200}
                style={{
                  height: "38px",
                  width: "auto",
                  filter: "brightness(0) invert(1)",
                  opacity: 0.88,
                }}
              />
              <div
                style={{
                  fontFamily: "var(--font-script)",
                  fontSize: "22px",
                  color: "rgba(172,235,163,0.8)",
                  lineHeight: 1,
                  marginTop: "4px",
                  paddingLeft: "3px",
                }}
              >
                Island
              </div>
            </div>
            <p
              className="font-heading italic mb-6"
              style={{
                fontSize: "18px",
                color: "rgba(172,235,163,0.9)",
                lineHeight: "1.5",
                fontWeight: 300,
              }}
            >
              &ldquo;Ancient Wisdom. Modern Wellness. Rooted in Thailand.&rdquo;
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/lilly_kai_island/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-100"
                style={{ background: "rgba(255,255,255,0.06)", opacity: 0.7 }}
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
              <a
                href="https://facebook.com/lillykaiwellness"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-100"
                style={{ background: "rgba(255,255,255,0.06)", opacity: 0.7 }}
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href="https://wa.me/66638036384"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:opacity-100"
                style={{ background: "rgba(255,255,255,0.06)", opacity: 0.7 }}
                aria-label="WhatsApp"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p
              className="section-label mb-6"
              style={{ color: "rgba(172,235,163,0.9)", fontSize: "11px", lineHeight: 1.15 }}
            >
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-300 hover:text-white"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "14px",
                      color: "rgba(244,255,234,0.55)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <p
              className="section-label mb-6"
              style={{ color: "rgba(172,235,163,0.9)", fontSize: "11px", lineHeight: 1.15 }}
            >
              Treatments
            </p>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-300 hover:text-white"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "14px",
                      color: "rgba(244,255,234,0.55)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Beauty Circles & Retreats */}
          <div>
            <p
              className="section-label mb-6"
              style={{ color: "rgba(172,235,163,0.9)", fontSize: "11px", lineHeight: 1.15 }}
            >
              Beauty Circles
            </p>
            <ul className="space-y-3 mb-8">
              {circleLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-300 hover:text-white"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "14px",
                      color: "rgba(244,255,234,0.55)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p
              className="section-label mb-4"
              style={{ color: "rgba(172,235,163,0.9)", fontSize: "11px", lineHeight: 1.15 }}
            >
              Retreats
            </p>
            <ul className="space-y-3">
              {retreatLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-300 hover:text-white"
                    style={{
                      fontFamily: "'Jost', sans-serif",
                      fontSize: "14px",
                      color: "rgba(244,255,234,0.55)",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p
              className="section-label mb-6"
              style={{ color: "rgba(172,235,163,0.9)", fontSize: "11px", lineHeight: 1.15 }}
            >
              Contact
            </p>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://wa.me/66638036384"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition-colors duration-300 hover:text-white group"
                  style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px" }}
                >
                  <span style={{ color: "#25D366" }}>WhatsApp</span>
                </a>
              </li>
              <li
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "14px",
                  color: "rgba(244,255,234,0.55)",
                }}
              >
                contact@lillykaisland.com
              </li>
              <li
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "14px",
                  color: "rgba(244,255,234,0.55)",
                  lineHeight: "1.6",
                }}
              >
                Koh Phangan,<br />
                Surat Thani Province,<br />
                Thailand 84280
              </li>
              <li>
                <Link href="/book" className="btn-primary inline-flex mt-2" style={{ padding: "10px 24px", fontSize: "12px" }}>
                  Book a Treatment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "13px",
              color: "rgba(244,255,234,0.3)",
            }}
          >
            © 2026 Lilly Kai Island Ltd. All rights reserved.
          </p>
          <p
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "13px",
              color: "rgba(244,255,234,0.25)",
            }}
          >
            Built with love in Koh Phangan
          </p>
        </div>
      </div>
    </footer>
  );
}
