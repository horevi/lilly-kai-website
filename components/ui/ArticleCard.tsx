import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/articles";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/journal/${article.slug}`} className="block group">
      <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 3", borderRadius: "20px" }}>
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="section-label mt-5 mb-2" style={{ color: "#5F7D4D" }}>{article.category}</div>
      <h3
        className="font-heading mb-2"
        style={{ fontWeight: 400, color: "var(--color-dark)", fontSize: "22px", lineHeight: 1.3, textWrap: "balance" }}
      >
        {article.title}
      </h3>
      <p
        style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--color-text)", lineHeight: "1.7", textWrap: "pretty" }}
      >
        {article.description}
      </p>
    </Link>
  );
}
