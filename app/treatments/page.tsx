import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import PageHero from "@/components/ui/PageHero";
import TreatmentsFilter from "@/components/sections/TreatmentsFilter";
import CTABanner from "@/components/ui/CTABanner";

export const metadata: Metadata = {
  title: pageMetadata.treatments.title,
  description: pageMetadata.treatments.description,
  openGraph: pageMetadata.treatments.openGraph,
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        image="https://images.unsplash.com/photo-1552693673-1bf958298935?w=1600&q=85"
        imageAlt="Cosmetic acupuncture treatment at Lilly Kai Wellness Center, Koh Phangan Thailand"
        label="Healing Treatments"
        title="Our Treatments"
        subtitle="Each treatment is a journey — designed to restore, renew, and reconnect."
        height="65vh"
      />

      <TreatmentsFilter />

      <CTABanner
        title="Ready to Experience Healing?"
        subtitle="Every treatment at Lilly Kai is a step toward wholeness. We look forward to welcoming you."
      />
    </>
  );
}
