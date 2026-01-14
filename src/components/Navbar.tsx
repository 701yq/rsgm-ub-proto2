// src/components/Navbar.tsx
import type { FC } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ChevronDown: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 20 20" fill="currentColor" className={className ?? "w-3.5 h-3.5"}>
    <path
      fillRule="evenodd"
      d="M5.23 7.21a.75.75 0 011.06.02L10 10.17l3.71-2.94a.75.75 0 111.04 1.08l-4.24 3.36a.75.75 0 01-.94 0L5.25 8.31a.75.75 0 01-.02-1.1z"
      clipRule="evenodd"
    />
  </svg>
);

const IconPhone: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? "w-4 h-4"}>
    <path d="M2 4.5A2.5 2.5 0 014.5 2h2A2.5 2.5 0 019 4.5V6a1 1 0 01-1 1H6.59a.5.5 0 00-.48.65 18 18 0 0011.24 11.24.5.5 0 00.65-.48V16a1 1 0 011-1h1.5A2.5 2.5 0 0123 17.5v2A2.5 2.5 0 0120.5 22h-1A19.5 19.5 0 012 4.5v0z" />
  </svg>
);

const IconMail: FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className ?? "w-4 h-4"}>
    <path d="M2 6.5A2.5 2.5 0 014.5 4h15A2.5 2.5 0 0122 6.5v11A2.5 2.5 0 0119.5 20h-15A2.5 2.5 0 012 17.5v-11zm2.9-.5l7.6 5.3L20.1 6H4.9zM20 8.4l-7.1 4.9a1.5 1.5 0 01-1.7 0L4 8.4V18h16V8.4z" />
  </svg>
);

const Navbar: FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const logo = "/logo%20rsgm%20ub.png";

  function goHome(e?: React.MouseEvent) {
    if (e) e.preventDefault();
    if (location.pathname === "/") {
      navigate(0);
    } else {
      navigate("/");
    }
  }

  return (
    <header className="sticky top-0 z-40">
      {/* TOP INFO BAR — kompak & anti-wrap */}
      <div className="bg-rsgm-blue text-white text-[13px] leading-none">
        <div className="container-w flex items-center justify-between min-h-9 py-1">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <IconPhone className="w-4 h-4 opacity-90" />
              +62 822–2167–4202
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <IconMail className="w-4 h-4 opacity-90" />
              fkg@ub.ac.id
            </span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 hover:underline cursor-pointer whitespace-nowrap"
              onClick={() => document.dispatchEvent(new CustomEvent("open-suggestion"))}
              aria-label="Kirim saran"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z" />
              </svg>
              Saran
            </button>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              ID <ChevronDown />
            </span>
          </div>
        </div>
      </div>

      {/* MAIN NAV */}
      <div className="bg-rsgm-light border-b border-black/10">
        <div className="container-w flex h-14 items-center justify-between">
          <a
            href="/"
            onClick={goHome}
            className="flex items-center gap-3 cursor-pointer"
            aria-label="Kembali ke Beranda"
          >
            <img
              src={logo}
              alt="RSGM Universitas Brawijaya"
              className="h-9 md:h-11 w-auto object-contain"
            />
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-800">
            <a
              href="/"
              onClick={goHome}
              className="hover:text-rsgm-blue font-medium cursor-pointer whitespace-nowrap"
            >
              Beranda
            </a>

            <a
              className="hover:text-rsgm-blue inline-flex items-center gap-1 font-medium whitespace-nowrap"
              href="#informasi"
              onClick={(e) => e.preventDefault()}
            >
              Informasi <ChevronDown />
            </a>

            <a
              className="hover:text-rsgm-blue inline-flex items-center gap-1 font-medium whitespace-nowrap"
              href="#layanan"
              onClick={(e) => e.preventDefault()}
            >
              Layanan <ChevronDown />
            </a>

            <a
              className="hover:text-rsgm-blue inline-flex items-center gap-1 font-medium whitespace-nowrap"
              href="#artikel"
              onClick={(e) => e.preventDefault()}
            >
              Artikel Kesehatan Gigi <ChevronDown />
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
