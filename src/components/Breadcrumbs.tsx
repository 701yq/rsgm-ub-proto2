// src/components/Breadcrumbs.tsx
import { Link } from "react-router-dom";

type Crumb = { label: string; to?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((it, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1">
              {isLast || !it.to ? (
                // Halaman aktif: teks berwarna (teal) dan bukan link
                <span className="text-rsgm-teal font-medium">{it.label}</span>
              ) : (
                // Link sebelumnya: netral, hover jadi teal
                <Link to={it.to} className="text-slate-500 hover:text-rsgm-teal">
                  {it.label}
                </Link>
              )}
              {!isLast && <span className="text-slate-400 px-1">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
