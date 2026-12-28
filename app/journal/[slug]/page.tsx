import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/lib/articles";
import { siteUrl } from "@/lib/site";
import ArticleCard from "@/components/ui/ArticleCard";
import PageHero from "@/components/ui/PageHero";

type Props = { params: Promise<{ slug: string }> };

const bodyText = {
  fontFamily: "'Jost', sans-serif",
  fontSize: "18px",
  color: "var(--color-text)",
  lineHeight: "1.8",
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return {
    title: { absolute: article.metaTitle },
    description: article.description,
    openGraph: {
      type: "article",
      siteName: "Lilly Kai Wellness Center",
      title: article.title,
      description: article.description,
      url: `/journal/${article.slug}`,
      images: [article.image],
      publishedTime: article.published,
      modifiedTime: article.updated,
    },
  };
}

// Renders **bold** inside article text
function rich(text: string) {
  return text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} style={{ fontWeight: 500, color: "var(--color-dark)" }}>{part}</strong>
    ) : (
      part
    )
  );
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = `${siteUrl}/journal/${article.slug}`;
  const index = articles.indexOf(article);
  const more = [1, 2, 3].map((step) => articles[(index + step) % articles.length]);
  const updated = new Date(article.updated).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: `${siteUrl}${article.image}`,
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: "en",
    mainEntityOfPage: url,
    author: { "@id": `${siteUrl}/#business` },
    publisher: { "@id": `${siteUrl}/#business` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        image={article.image}
        imageAlt={article.imageAlt}
        label={article.category}
        title={article.title}
        height="70vh"
        overlay="rgba(40,54,30,0.75)"
        titleSize="clamp(34px, 5vw, 56px)"
      />

      <article className="py-16 px-6" style={{ background: "var(--color-brand-white)" }}>
        <div className="max-w-2xl mx-auto">
          <p className="mb-10" style={{ ...bodyText, fontSize: "14px" }}>
            By Lilly Kai · Last updated <time dateTime={article.updated}>{updated}</time>
          </p>
          {article.blocks.map((block, i) => {
            if (block.type === "heading")
              return (
                <h2
                  key={i}
                  className="font-heading mt-12 mb-4"
                  style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "28px", lineHeight: 1.3, textWrap: "balance" }}
                >
                  {block.text}
                </h2>
              );
            if (block.type === "list")
              return (
                <ul key={i} className="mb-6 pl-6" style={{ ...bodyText, listStyle: "disc" }}>
                  {block.items.map((item) => (
                    <li key={item} className="mb-2">{item}</li>
                  ))}
                </ul>
              );
            return (
              <p
                key={i}
                className="mb-6"
                style={i === 0 ? { ...bodyText, fontSize: "21px", color: "var(--color-dark)", textWrap: "pretty" } : { ...bodyText, textWrap: "pretty" }}
              >
                {rich(block.text)}
              </p>
            );
          })}

          <div className="mt-14 p-8" style={{ background: "#F4FFEA", borderRadius: "20px" }}>
            <h2 className="font-heading mb-3" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "24px" }}>
              Come say hello
            </h2>
            <p style={bodyText}>
              If you are on the island, we would love to meet you. See{" "}
              <Link href="/treatments" style={{ color: "var(--color-dark)", textDecoration: "underline" }}>our treatments</Link>{" "}
              or{" "}
              <Link href="/contact" style={{ color: "var(--color-dark)", textDecoration: "underline" }}>write to us</Link>.
            </p>
          </div>

          {article.credit && (
            <p className="mt-8" style={{ ...bodyText, fontSize: "13px" }}>
              Photo: <a href={article.credit.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>{article.credit.name}</a>,{" "}
              <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>CC BY 2.0</a>
            </p>
          )}
        </div>
      </article>

      <section className="py-20 px-6" style={{ background: "#F7FBF5" }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading mb-10 text-center" style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "32px" }}>
            More from the Journal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-14">
            {more.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
