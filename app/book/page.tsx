import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import BookingForm from "@/components/sections/BookingForm";
import SectionLabel from "@/components/ui/SectionLabel";
import WingsDecoration from "@/components/ui/WingsDecoration";

export const metadata: Metadata = {
  title: pageMetadata.book.title,
  description: pageMetadata.book.description,
  openGraph: pageMetadata.book.openGraph,
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const params = await searchParams;
  const initialId = params.id;

  return (
    <>
      {/* Header */}
      <div
        className="pt-36 pb-16 px-6 text-center"
        style={{ background: "#F7FBF5", borderBottom: "1px solid var(--color-accent)" }}
      >
        <WingsDecoration size={92} color="var(--color-secondary)" className="mx-auto mb-6" />
        <SectionLabel centered className="mb-5">
          Reserve Your Journey
        </SectionLabel>
        <h1
          className="font-heading mx-auto"
          style={{
            fontWeight: 300,
            color: "var(--color-dark)",
            maxWidth: "600px",
            fontSize: "clamp(40px, 6vw, 68px)",
          }}
        >
          Book a Treatment
        </h1>
        <p
          className="mt-5 mx-auto"
          style={{
            fontFamily: "'Jost', sans-serif",
            fontSize: "17px",
            color: "var(--color-text-light)",
            maxWidth: "480px",
            lineHeight: "1.8",
          }}
        >
          Complete your request below. We will confirm your appointment via WhatsApp within 2 hours.
        </p>
      </div>

      <div
        className="min-h-screen"
        style={{ background: "var(--color-brand-white)" }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 max-w-7xl mx-auto">
          {/* Main form */}
          <div className="lg:col-span-2">
            <BookingForm initialId={initialId} />
          </div>

          {/* Sidebar */}
          <div
            className="p-10 lg:p-14 lg:border-l"
            style={{ borderColor: "var(--color-accent)", background: "#F7FBF5" }}
          >
            <div className="sticky top-28 space-y-10">
              {/* WhatsApp Direct */}
              <div>
                <SectionLabel className="mb-4">Prefer to Book Directly?</SectionLabel>
                <p className="mb-5" style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
                  Our fastest booking option. Message us directly on WhatsApp and we&apos;ll arrange
                  everything personally.
                </p>
                <a
                  href="https://wa.me/66638036384"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-4 rounded-full transition-all duration-300 hover:opacity-90"
                  style={{
                    background: "#25D366",
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "white",
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" width="20" height="20">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Location */}
              <div style={{ borderTop: "1px solid var(--color-accent)", paddingTop: "32px" }}>
                <SectionLabel className="mb-4">Find Us</SectionLabel>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--color-text)", lineHeight: "1.75" }}>
                  Koh Phangan,<br />
                  Surat Thani Province,<br />
                  Thailand 84280
                </p>
                <p className="mt-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
                  Open Monday – Sunday<br />
                  9:00 AM – 6:00 PM
                </p>
              </div>

              {/* Cancellation policy */}
              <div style={{ borderTop: "1px solid var(--color-accent)", paddingTop: "32px" }}>
                <SectionLabel className="mb-4">Cancellation Policy</SectionLabel>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--color-text-light)", lineHeight: "1.75" }}>
                  We kindly ask for 24 hours notice for any changes or cancellations.
                  Cancellations with less than 24 hours notice may result in loss of deposit.
                  We understand that unexpected things happen, please reach out via WhatsApp
                  and we will do our best to accommodate you.
                </p>
              </div>

              {/* Trust markers */}
              <div style={{ borderTop: "1px solid var(--color-accent)", paddingTop: "32px" }}>
                <div className="space-y-3">
                  {[
                    "✓ Confirmation within 2 hours",
                    "✓ Personal WhatsApp support",
                    "✓ Flexible rescheduling",
                    "✓ Secure deposit process",
                  ].map((item) => (
                    <p
                      key={item}
                      style={{
                        fontFamily: "'Jost', sans-serif",
                        fontSize: "13px",
                        color: "var(--color-secondary-dark)",
                      }}
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
