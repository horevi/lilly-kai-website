import type { Metadata } from "next";
import { articles } from "@/lib/articles";
import ArticleCard from "@/components/ui/ArticleCard";
import PageHero from "@/components/ui/PageHero";

const title = "Journal: Koh Phangan, Skin & Wellness | Lilly Kai";
const description =
  "Notes from Lilly Kai in Koh Phangan: facials, after-sun skin care, face massage, natural rejuvenation and Chinese medicine, in simple words.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: { type: "website", siteName: "Lilly Kai Wellness Center", title, description, url: "/journal", images: ["/images/journal/koh-phangan-palm.jpg"] },
};

export default function JournalPage() {
  return (
    <>
      <PageHero
        image="/images/journal/koh-phangan-palm.jpg"
        imageAlt="Palm tree by the sea at dusk in Koh Phangan"
        label="Lilly Kai Island"
        title="Journal"
        subtitle="The island, the skin, the plants, and the people behind them."
        height="60vh"
      />
      <section className="py-20 px-6" style={{ background: "var(--color-brand-white)" }}>
        <h2 className="sr-only">All articles</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
