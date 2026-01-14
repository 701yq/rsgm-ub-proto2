// src/components/HeroSearch.tsx
import { useMemo, useState } from "react";
import { DOCTORS } from "../data/doctors";
import { KEYWORD_SPECIALITY_HINT } from "../data/keywords";
import DoctorCard from "./DoctorCard";

const bg = "/rsgm%20ub.webp"; // gambar di /public (spasi di-encode)

function HeroSearch() {
  const [q, setQ] = useState("");
  const [focused, setFocused] = useState(false);

  // hasil filter dokter berdasarkan keyword
  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    const tokens = query.split(/\s+/);

    return DOCTORS.filter((d) => {
      const hay = (d.name + " " + d.degree + " " + d.tags.join(" ")).toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [q]);

  // HINT spesialis — longgarkan pencocokan:
  // - match jika query mengandung key ATAU key mengandung query (substring)
  // - juga tetap mendukung frasa lengkap
  const hintSpeciality = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return undefined;

    for (const [rawKey, val] of Object.entries(KEYWORD_SPECIALITY_HINT)) {
      const key = rawKey.toLowerCase();
      if (query.includes(key) || key.includes(query)) {
        return val;
      }
      // fallback token-based (semua kata di key ada di query)
      const keyTokens = key.split(/\s+/);
      if (keyTokens.every((t) => query.includes(t))) {
        return val;
      }
    }
    return undefined;
  }, [q]);

  return (
    <>
      {/* HERO: hanya gambar + overlay */}
      <section id="beranda" className="relative">
        <img
          src={bg}
          alt="Gedung RSGM UB"
          className="
            w-full
            h-[460px] md:h-[500px]
            object-cover
            object-[center_40%]
          "
        />
        <div className="absolute inset-0 bg-black/25" />
      </section>

      {/* CARD PUTIH di luar hero → overlap ringan, selalu di atas gambar */}
      <div className="container-w">
        <div className="relative z-10 mx-auto max-w-4xl card p-5 md:p-7 -mt-10 md:-mt-10">
          <h1 className="h1 mb-1 text-center">
            Cari Dokter Gigi RSGM Universitas Brawijaya
          </h1>
          <p className="text-sm text-slate-600 text-center">
            Temukan dokter yang sesuai dengan kebutuhan medis Anda dan buat janji dengan dokter gigi
            spesialis atau umum di RSGM UB
          </p>

          {/* Search input */}
          <div className="mt-4 flex flex-col md:flex-row gap-2 justify-center">
            <input
              aria-label="Search"
              placeholder="Ketik gejala/kebutuhan, mis. 'kawat gigi', 'gusi berdarah', 'gigi bungsu'…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              className="w-full md:w-[720px] rounded-lg border border-slate-200 bg-white/90 px-4 py-3 outline-none focus:ring-2 focus:ring-rsgm-teal"
            />
            <button className="rounded-lg bg-rsgm-teal px-6 py-3 text-white font-medium hover:bg-rsgm-tealDark">
              Cari
            </button>
          </div>

          {/* Hasil di bawah input, ikut flow dokumen */}
          {(focused || q) && (
            <div className="mt-4">
              {hintSpeciality && (
                <div className="text-xs text-slate-600 mb-2 text-center">
                  Rekomendasi spesialis:{" "}
                  <span className="font-semibold">{hintSpeciality}</span>
                </div>
              )}

              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {filtered.map((d) => (
                    <DoctorCard key={d.id} doctor={d} />
                  ))}
                </div>
              ) : q ? (
                <div className="text-sm text-slate-500 text-center">
                  Tidak ada dokter yang cocok.
                </div>
              ) : null}
            </div>
          )}
        </div>
      </div>

      {/* spacer kecil */}
      <div className="h-8" />
    </>
  );
}

export default HeroSearch;
