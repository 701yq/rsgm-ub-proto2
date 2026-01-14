import type { FC } from "react";
import { Link } from "react-router-dom";
import { ARTICLES } from "../data/articles";

const ArticlesSection: FC = () => {
  return (
    <section id="artikel" className="py-10">
      <div className="container-w">
        <h2 className="section-title">Artikel Kesehatan</h2>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.slice(0, 6).map((a) => (
            <article key={a.id} className="card">
              <img
                src={a.image}
                alt={a.title}
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold">{a.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{a.excerpt}</p>
                <Link
                  to={a.url}
                  className="inline-block mt-3 text-sm text-rsgm-teal hover:underline"
                >
                  Baca selengkapnya →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArticlesSection;
