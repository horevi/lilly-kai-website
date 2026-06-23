import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/ui/PageHero";
import SectionLabel from "@/components/ui/SectionLabel";
import ContactForm from "@/components/sections/ContactForm";
import LotusDecoration from "@/components/ui/LotusDecoration";

export const metadata: Metadata = {
  title: pageMetadata.contact.title,
  description: pageMetadata.contact.description,
  openGraph: pageMetadata.contact.openGraph,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1600&q=85"
        imageAlt="Koh Phangan Thailand — location of Lilly Kai Wellness Center"
        label="Get in Touch"
        title="Find Us"
        subtitle="We would love to hear from you."
        height="55vh"
      />

      {/* Contact layout */}
      <section className="py-28 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* Left: Contact methods */}
          <div>
            <SectionLabel className="mb-6">Reach Us</SectionLabel>
            <h2 className="font-heading mb-8" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "36px" }}>
              How to Connect
            </h2>

            {/* WhatsApp — most prominent */}
            <div className="mb-8 p-8" style={{ background: "#F0FBF4", border: "1px solid rgba(37,211,102,0.2)", borderRadius: "20px" }}>
              <div className="section-label mb-3" style={{ color: "#25D366" }}>Fastest Response · WhatsApp</div>
              <h3 className="font-heading mb-3" style={{ fontSize: "26px", fontWeight: 400, color: "var(--color-dark)" }}>
                Chat With Us Directly
              </h3>
              <p className="mb-5" style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
                Our fastest way to reach us. We respond within 2 hours during operating hours.
                Perfect for booking, questions, or anything at all.
              </p>
              <a
                href="https://wa.me/message/LILLYKAIPHANGAN"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 inline-flex transition-all duration-300 hover:opacity-90"
                style={{
                  background: "#25D366",
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "white",
                  display: "inline-flex",
                  borderRadius: "50px",
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20" height="20">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                Open WhatsApp
              </a>
            </div>

            {/* Other channels */}
            <div className="space-y-6">
              {[
                {
                  label: "Instagram",
                  value: "@lillykaiphangan",
                  href: "https://instagram.com/lillykaiphangan",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <circle cx="12" cy="12" r="4"/>
                      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                    </svg>
                  ),
                },
                {
                  label: "Facebook",
                  value: "Lilly Kai Wellness Center",
                  href: "https://facebook.com/lillykaiwellness",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                    </svg>
                  ),
                },
                {
                  label: "Email",
                  value: "hello@lillykaiphangan.com",
                  href: "mailto:hello@lillykaiphangan.com",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  ),
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 group transition-colors duration-300 hover:opacity-70"
                  style={{ color: "var(--color-text)" }}
                >
                  <div
                    className="w-11 h-11 flex items-center justify-center flex-shrink-0"
                    style={{ border: "1px solid var(--color-accent)", color: "var(--color-primary)", borderRadius: "12px" }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div className="section-label" style={{ fontSize: "10px" }}>{item.label}</div>
                    <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-dark)" }}>
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}

              {/* Address */}
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 flex items-center justify-center flex-shrink-0 mt-1"
                  style={{ border: "1px solid var(--color-accent)", color: "var(--color-primary)", borderRadius: "12px" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <div className="section-label mb-1" style={{ fontSize: "10px" }}>Our Address</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-dark)", lineHeight: "1.7" }}>
                    Koh Phangan,<br />
                    Surat Thani Province,<br />
                    Thailand 84280
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div
                className="p-6"
                style={{ background: "#F7FBF5", border: "1px solid var(--color-accent)", borderRadius: "20px" }}
              >
                <div className="section-label mb-3" style={{ fontSize: "10px" }}>Opening Hours</div>
                <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-dark)", lineHeight: "1.8" }}>
                  Monday – Sunday<br />
                  9:00 AM – 6:00 PM
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div>
            <SectionLabel className="mb-6">Send a Message</SectionLabel>
            <h2 className="font-heading mb-8" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "36px" }}>
              Write to Us
            </h2>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map section */}
      <section style={{ borderTop: "1px solid var(--color-accent)" }}>
        <div className="w-full" style={{ height: "450px", background: "#E0EDDF", position: "relative" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d62690.67741498!2d100.023!3d9.7513!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3054f4c4b7c12b0d%3A0x400d18a0a9a6f90!2sKoh%20Phangan%2C%20Surat%20Thani!5e0!3m2!1sen!2sth!4v1"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "sepia(20%) saturate(80%)" }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lilly Kai Wellness Center location on Koh Phangan, Thailand"
          />
        </div>
      </section>

      {/* Getting Here */}
      <section className="py-20 px-6" style={{ background: "#F7FBF5" }}>
        <div className="max-w-4xl mx-auto text-center">
          <LotusDecoration size={36} color="var(--color-primary)" className="mx-auto mb-6" />
          <SectionLabel centered className="mb-5">Getting Here</SectionLabel>
          <h2 className="font-heading mb-8" style={{ fontWeight: 300, color: "var(--color-dark)", fontSize: "clamp(28px, 4vw, 44px)" }}>
            Reaching Koh Phangan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {[
              { title: "By Air", desc: "Fly into Koh Samui Airport (USM), with direct flights from Bangkok, Singapore, and regional hubs. Then take a ferry to Koh Phangan (30 min)." },
              { title: "By Ferry", desc: "Regular ferries depart from Koh Samui (30 min), Surat Thani pier (2.5 hours), and Chumphon (1.5 hours). Multiple sailings daily." },
              { title: "On Island", desc: "Koh Phangan is easily navigated by taxi, songthaew (shared van), or scooter. We will share precise directions via WhatsApp after booking." },
            ].map((item) => (
              <div key={item.title} className="p-6" style={{ background: "white", border: "1px solid var(--color-accent)", borderRadius: "20px" }}>
                <h3 className="font-heading mb-3" style={{ fontSize: "22px", fontWeight: 400, color: "var(--color-primary-dark)" }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
