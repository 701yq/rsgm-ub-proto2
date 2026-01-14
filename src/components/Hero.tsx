// src/components/Hero.tsx
import type { FC } from "react";

const bg = "/rsgm-ub.webp";

const Hero: FC = () => {
  const goToLayanan = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const el = document.getElementById("layanan");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="beranda" className="relative overflow-hidden">
      <img
        src={bg}
        alt="Gedung RSGM Universitas Brawijaya"
        className="w-full h-[520px] md:h-[560px] object-cover object-[center_40%]"
        loading="eager"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="container-w px-4 text-center">
          <h1 className="text-white font-semibold text-3xl sm:text-4xl md:text-5xl leading-tight drop-shadow-md">
            Rumah Sakit Gigi & Mulut <br className="hidden sm:block" />
            Universitas Brawijaya
          </h1>

          <p className="mt-3 text-white/90 max-w-3xl mx-auto text-sm sm:text-base drop-shadow-sm">
            Dapatkan layanan kesehatan gigi yang profesional dan ramah. Jelajahi layanan
            kami dan buat janji dengan dokter pilihan Anda.
          </p>

          <div className="mt-6">
            <button
              onClick={goToLayanan}
              className="inline-block rounded-xl bg-white text-rsgm-teal font-medium px-6 py-3 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-rsgm-teal/60"
            >
              Lihat Layanan
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
