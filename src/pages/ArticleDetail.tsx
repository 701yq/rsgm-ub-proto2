// src/pages/ArticleDetail.tsx
import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { ARTICLES } from "../data/articles";
import Breadcrumbs from "../components/Breadcrumbs";

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();

  const article = useMemo(
    () => ARTICLES.find((a) => a.slug === slug),
    [slug]
  );

  if (!article) {
    return (
      <div className="container-w py-10">
        <Breadcrumbs items={[{ label: "Beranda", to: "/" }, { label: "Artikel Kesehatan" }]} />
        <p className="text-slate-600 mt-4">Artikel tidak ditemukan.</p>
      </div>
    );
  }

  return (
    <div className="container-w py-10">
      <Breadcrumbs items={[{ label: "Beranda", to: "/" }, { label: "Artikel Kesehatan" }]} />

      <h1 className="text-3xl font-semibold text-slate-900 mt-2">{article.title}</h1>

      <img
        src={article.image}
        alt={article.title}
        className="w-full max-h-[420px] object-cover rounded-xl2 mt-6"
      />

      <div className="mt-6">
        {(article.content ?? []).map((p, i) => (
          <p key={i} className="text-slate-700 leading-relaxed mb-4">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}
